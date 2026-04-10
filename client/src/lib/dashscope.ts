const DASHSCOPE_API_URL = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';

export async function callDashScope(prompt: string, systemPrompt?: string, temperature = 0.7): Promise<string> {
  const apiKey = process.env.DASHSCOPE_API_KEY;
  if (!apiKey) {
    throw new Error('DASHSCOPE_API_KEY is not configured');
  }

  const messages: { role: string; content: string }[] = [];
  if (systemPrompt) {
    messages.push({ role: 'system', content: systemPrompt });
  }
  messages.push({ role: 'user', content: prompt });

  const res = await fetch(DASHSCOPE_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'qwen-plus',
      messages,
      temperature,
      max_tokens: 8192,
      enable_search: true,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`DashScope API error: ${res.status} - ${err}`);
  }

  const data = await res.json();
  const finish = data.choices?.[0]?.finish_reason;
  if (finish === 'length') {
    console.warn('[DashScope] Response truncated due to max_tokens');
  }
  return data.choices?.[0]?.message?.content || '';
}

/**
 * Call DashScope vision model (qwen-vl-max) to analyze images.
 * Accepts image URLs and a text prompt.
 */
export async function callDashScopeVision(imageUrls: string[], prompt: string): Promise<string> {
  const apiKey = process.env.DASHSCOPE_API_KEY;
  if (!apiKey) {
    throw new Error('DASHSCOPE_API_KEY is not configured');
  }

  const content: { type: string; text?: string; image_url?: { url: string } }[] = [];
  for (const url of imageUrls) {
    content.push({ type: 'image_url', image_url: { url } });
  }
  content.push({ type: 'text', text: prompt });

  const res = await fetch(DASHSCOPE_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'qwen-vl-max',
      messages: [{ role: 'user', content }],
      temperature: 0.3,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`DashScope Vision API error: ${res.status} - ${err}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

/**
 * Try to fix common JSON issues from LLM output
 */
function repairJSON(text: string): string {
  let s = text;
  // Replace Chinese quotes
  s = s.replace(/["\u201c\u201d]/g, '"').replace(/['\u2018\u2019]/g, "'");
  // Remove single-line comments (// ...)
  s = s.replace(/^\s*\/\/.*$/gm, '');
  // Remove trailing commas before } or ]
  s = s.replace(/,\s*([\]}])/g, '$1');
  return s;
}

/**
 * Try to close truncated JSON by adding missing brackets
 */
function closeTruncatedJSON(text: string): string {
  let s = text.trim();
  // If it ends mid-string, close the string
  // Count unescaped quotes
  let inString = false;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && inString) { i++; continue; }
    if (s[i] === '"') inString = !inString;
  }
  if (inString) s += '"';

  // Count open brackets/braces and close them
  let braces = 0;
  let brackets = 0;
  inString = false;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && inString) { i++; continue; }
    if (s[i] === '"') { inString = !inString; continue; }
    if (inString) continue;
    if (s[i] === '{') braces++;
    else if (s[i] === '}') braces--;
    else if (s[i] === '[') brackets++;
    else if (s[i] === ']') brackets--;
  }

  // Remove trailing comma if any
  s = s.replace(/,\s*$/, '');

  for (let i = 0; i < brackets; i++) s += ']';
  for (let i = 0; i < braces; i++) s += '}';

  return s;
}

export function extractJSON(text: string): Record<string, unknown> {
  // Extract raw JSON string
  let jsonStr: string | null = null;

  // Try markdown code block first
  const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeBlockMatch) {
    jsonStr = codeBlockMatch[1].trim();
  }

  // Try raw JSON object
  if (!jsonStr) {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonStr = jsonMatch[0];
    }
  }

  if (!jsonStr) {
    throw new Error('No valid JSON found in response');
  }

  const attempts: [string, string][] = [
    ['direct', jsonStr],
    ['repaired', repairJSON(jsonStr)],
    ['closed', closeTruncatedJSON(repairJSON(jsonStr))],
  ];

  for (const [label, str] of attempts) {
    try {
      return JSON.parse(str);
    } catch {
      console.log(`[extractJSON] ${label} parse failed, trying next...`);
    }
  }

  throw new Error(`AI 返回内容格式异常，请重试`);
}
