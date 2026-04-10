import asyncio
import json
import logging
import re

import dashscope
from dashscope import Generation

from app.config import settings
from app.core.exceptions import AIGenerationError
from app.prompts.content_generation import (
    BODY_ONLY_PROMPT,
    FULL_GENERATION_PROMPT,
    REFERENCE_PROMPT,
    STYLE_DESCRIPTIONS,
    TITLES_ONLY_PROMPT,
    TRACK_DESCRIPTIONS,
)

logger = logging.getLogger(__name__)

dashscope.api_key = settings.DASHSCOPE_API_KEY


def _extract_json(text: str) -> dict:
    """Extract JSON from LLM response, handling markdown code blocks."""
    # Try direct JSON parse first
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass

    # Try extracting from markdown code block
    match = re.search(r"```(?:json)?\s*\n?(.*?)\n?```", text, re.DOTALL)
    if match:
        try:
            return json.loads(match.group(1))
        except json.JSONDecodeError:
            pass

    # Try finding JSON object pattern
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if match:
        try:
            return json.loads(match.group(0))
        except json.JSONDecodeError:
            pass

    raise AIGenerationError(detail="Failed to parse AI response as JSON")


def _call_dashscope(prompt: str, model: str | None = None, max_retries: int = 2) -> dict:
    """Call DashScope API with retry logic."""
    model = model or settings.DASHSCOPE_GENERATION_MODEL
    last_error = None

    for attempt in range(max_retries + 1):
        try:
            response = Generation.call(
                model=model,
                messages=[{"role": "user", "content": prompt}],
                result_format="message",
            )
            if response.status_code == 200:
                content = response.output.choices[0].message.content
                return _extract_json(content)
            else:
                last_error = f"DashScope error: {response.code} - {response.message}"
                logger.warning(f"Attempt {attempt + 1} failed: {last_error}")
        except Exception as e:
            last_error = str(e)
            logger.warning(f"Attempt {attempt + 1} exception: {last_error}")

    raise AIGenerationError(detail=f"AI generation failed after {max_retries + 1} attempts: {last_error}")


def _call_dashscope_with_search(prompt: str) -> dict:
    """Call DashScope with enable_search for research tasks."""
    model = settings.DASHSCOPE_RESEARCH_MODEL
    try:
        response = Generation.call(
            model=model,
            messages=[{"role": "user", "content": prompt}],
            result_format="message",
            enable_search=True,
        )
        if response.status_code == 200:
            content = response.output.choices[0].message.content
            return _extract_json(content)
        else:
            raise AIGenerationError(detail=f"DashScope error: {response.code} - {response.message}")
    except AIGenerationError:
        raise
    except Exception as e:
        raise AIGenerationError(detail=f"Research AI call failed: {str(e)}")


async def generate_content(
    topic: str, track: str, style: str,
    extra_requirements: str | None = None, reference: str | None = None,
) -> dict:
    """Generate full content: titles + body + tags + cover suggestion."""
    track_desc = TRACK_DESCRIPTIONS.get(track, track)
    style_desc = STYLE_DESCRIPTIONS.get(style, style)
    extra = f"- 额外要求：{extra_requirements}" if extra_requirements else ""

    prompt = FULL_GENERATION_PROMPT.format(
        topic=topic,
        track=track,
        track_desc=track_desc,
        style=style,
        style_desc=style_desc,
        extra_requirements=extra,
    )
    if reference:
        prompt += REFERENCE_PROMPT.format(reference=reference)

    result = await asyncio.to_thread(_call_dashscope, prompt)

    # Validate required fields
    required = ["titles", "body", "tags", "cover_suggestion"]
    for field in required:
        if field not in result:
            raise AIGenerationError(detail=f"AI response missing field: {field}")

    return result


async def regenerate_titles(topic: str, track: str, style: str) -> dict:
    """Regenerate only titles."""
    track_desc = TRACK_DESCRIPTIONS.get(track, track)
    style_desc = STYLE_DESCRIPTIONS.get(style, style)

    prompt = TITLES_ONLY_PROMPT.format(
        topic=topic, track=track, track_desc=track_desc, style=style, style_desc=style_desc
    )
    return await asyncio.to_thread(_call_dashscope, prompt)


async def regenerate_body(title: str, topic: str, track: str, style: str) -> dict:
    """Regenerate body and tags based on a selected title."""
    track_desc = TRACK_DESCRIPTIONS.get(track, track)
    style_desc = STYLE_DESCRIPTIONS.get(style, style)

    prompt = BODY_ONLY_PROMPT.format(
        title=title, topic=topic, track=track, track_desc=track_desc, style=style, style_desc=style_desc
    )
    return await asyncio.to_thread(_call_dashscope, prompt)
