import type { Content, ContentListResponse, AIGenerateResponse, CopyData, ResearchReport, UserProfile, CoverTemplate } from './types';

export const DEMO_USER: UserProfile = {
  id: 'demo-user-001',
  email: 'demo@shulianggongfang.com',
  display_name: 'Demo 用户',
  avatar_url: null,
  default_track: 'lifestyle',
  default_style: 'educational',
};

const now = new Date().toISOString();

export const DEMO_CONTENTS: Content[] = [
  {
    id: 'c001',
    user_id: 'demo-user-001',
    title: '🏠 租房改造｜500块搞定出租屋大变身！附清单',
    body: '🏠 姐妹们！谁说出租屋不能住出家的感觉？\n\n我花了500块，把10㎡的小房间改造成了ins风小窝，房东看了都想涨租金哈哈哈\n\n📋 改造清单：\n1. LED灯带 - 38元（氛围感直接拉满）\n2. 桌布+餐垫 - 25元（拍照神器）\n3. 收纳盒×5 - 60元（告别凌乱）\n4. 绿植×3 - 45元（增添生机）\n5. 挂画×2 - 30元（墙面不再空）\n\n💡 改造小tips：\n- 灯光是氛围的灵魂，一定要暖光\n- 统一色系很重要，我选的奶咖色\n- 收纳是关键，东西少了空间自然大\n\n改造前后对比图在后面👆\n你们的出租屋都是怎么改造的？评论区分享一下呀～',
    tags: ['租房改造', '出租屋装修', '平价好物', '房间改造', '小空间收纳'],
    track: 'lifestyle',
    style: 'listicle',
    topic: '出租屋改造',
    ai_generated: true,
    ai_titles: ['🏠 租房改造｜500块搞定出租屋大变身！附清单', '💰 500元出租屋逆袭！从毛坯到INS风只需5步', '🏡 出租屋也能住出幸福感｜超详细改造攻略'],
    ai_cover_suggestion: '改造前后对比图，左右分屏，暖色调',
    cover_image_url: null,
    cover_template_id: null,
    cover_canvas_json: null,
    status: 'published',
    planned_publish_date: '2026-02-10',
    published_at: '2026-02-10T20:00:00Z',
    created_at: '2026-02-09T10:00:00Z',
    updated_at: '2026-02-10T20:00:00Z',
  },
  {
    id: 'c002',
    user_id: 'demo-user-001',
    title: '🍜 一人食｜10分钟搞定的懒人拌面，绝绝子！',
    body: '🍜 一个人吃饭也要好好吃！\n\n今天分享我的独居懒人拌面，从煮面到开吃只要10分钟，味道不输外卖～\n\n📝 食材（1人份）：\n- 面条 100g（挂面/手擀面都行）\n- 小葱 2根\n- 蒜 3瓣\n- 辣椒面 1勺\n\n🥣 灵魂酱汁：\n2勺生抽 + 1勺醋 + 1勺蚝油 + 半勺糖 + 1勺辣椒面\n\n👩‍🍳 步骤：\n1. 煮面（水开下面，煮至微硬捞出）\n2. 拌酱汁（所有调料搅匀）\n3. 热油泼蒜末和葱花\n4. 全部拌匀，开吃！\n\n⚡ 小贴士：面一定不要煮太软，过一下凉水口感更好\n\n你们还有什么懒人菜谱？评论区交作业！📝',
    tags: ['一人食', '懒人拌面', '独居美食', '快手菜', '厨房新手'],
    track: 'food',
    style: 'educational',
    topic: '一人食懒人餐',
    ai_generated: true,
    ai_titles: ['🍜 一人食｜10分钟搞定的懒人拌面，绝绝子！', '🔥 独居必学！这碗拌面让我戒掉了外卖', '🍝 懒人拌面公式｜调料比例全公开，闭眼做都好吃'],
    ai_cover_suggestion: '拌面特写，俯拍角度，暖黄色调',
    cover_image_url: null,
    cover_template_id: null,
    cover_canvas_json: null,
    status: 'ready',
    planned_publish_date: '2026-02-15',
    published_at: null,
    created_at: '2026-02-12T14:00:00Z',
    updated_at: '2026-02-13T09:00:00Z',
  },
  {
    id: 'c003',
    user_id: 'demo-user-001',
    title: '💻 效率翻倍！我每天都在用的5个免费工具',
    body: '作为一个打工人，这5个免费工具真的救了我的命...\n\n（草稿，待补充详细内容）',
    tags: ['效率工具', '打工人必备'],
    track: 'tech',
    style: 'listicle',
    topic: '效率工具推荐',
    ai_generated: false,
    ai_titles: [],
    ai_cover_suggestion: null,
    cover_image_url: null,
    cover_template_id: null,
    cover_canvas_json: null,
    status: 'draft',
    planned_publish_date: null,
    published_at: null,
    created_at: '2026-02-13T16:00:00Z',
    updated_at: '2026-02-13T16:00:00Z',
  },
  {
    id: 'c004',
    user_id: 'demo-user-001',
    title: '✈️ 周末2天1夜｜人均800玩转杭州小众路线',
    body: '✈️ 上周末临时决定去杭州，没想到发现了好多小众宝藏地！\n\n🗓 行程安排：\n\nDay 1：\n🕐 10:00 九溪烟树（人少景美，拍照绝了）\n🕑 12:00 龙井村吃农家菜\n🕓 14:00 中国美术学院象山校区（建筑控必去）\n🕔 17:00 南宋御街逛吃\n🕖 19:00 西湖夜景\n\nDay 2：\n🕘 09:00 良渚古城遗址公园\n🕛 12:00 良渚文化村午餐\n🕑 14:00 返程\n\n💰 费用明细：\n交通：高铁往返 300\n住宿：民宿 280/晚\n餐饮：约 200\n门票：良渚 60\n合计：约 840/人\n\n📸 每个地方都超出片，详细攻略看图2-9\n\n你们还想看哪个城市的攻略？评论告诉我！',
    tags: ['杭州旅行', '周末游', '小众路线', '穷游攻略', '杭州美食'],
    track: 'travel',
    style: 'storytelling',
    topic: '杭州周末游',
    ai_generated: true,
    ai_titles: ['✈️ 周末2天1夜｜人均800玩转杭州小众路线', '🏞 杭州不只有西湖！本地人私藏的小众打卡地', '💰 人均800！杭州2日游超全攻略，拍照巨出片'],
    ai_cover_suggestion: '杭州九溪烟树风景照，加白色文字标题',
    cover_image_url: null,
    cover_template_id: null,
    cover_canvas_json: null,
    status: 'draft',
    planned_publish_date: '2026-02-20',
    published_at: null,
    created_at: '2026-02-14T08:00:00Z',
    updated_at: '2026-02-14T08:00:00Z',
  },
];

export const DEMO_AI_RESULT: AIGenerateResponse = {
  titles: [
    '💄 学生党平价护肤｜月花200就能养出好皮肤！',
    '🧴 别再乱买了！学生党护肤这几样就够了',
    '✨ 从烂脸到奶油肌｜学生党的平价护肤逆袭之路',
  ],
  body: '💄 姐妹们！谁说学生党就不能拥有好皮肤？\n\n作为一个曾经烂脸的大学生，我用了半年时间，月花不到200块就养出了同学都羡慕的奶油肌～\n\n今天就把我的平价护肤清单全部公开！\n\n🧴 基础护肤三件套：\n\n1️⃣ 洗面奶：珂润洁面泡沫 - 78元/瓶\n氨基酸配方，温和不紧绷，敏感肌也能用\n一瓶能用3个月，性价比超高\n\n2️⃣ 水乳：悦木之源菌菇水+乳 - 套装约160元\n维稳修复一把好手，换季也不怕\n官方活动的时候囤最划算\n\n3️⃣ 防晒：小金瓶防晒霜 - 55元\n防晒才是抗老的第一步！\n不搓泥不泛白，学生上课戴口罩也不闷\n\n⚡ 护肤小tips：\n- 精简护肤 > 叠加很多层\n- 防晒一定要涂够量！一元硬币大小\n- 早睡比任何贵妇面霜都管用\n- 枕头套每周换一次\n\n📊 月花费统计：\n洗面奶 26/月 + 水乳 53/月 + 防晒 27/月 ≈ 106元/月\n\n真的不贵吧！好皮肤不一定要花很多钱～\n\n你们有什么平价好用的护肤品？评论区一起分享！👇',
  tags: ['学生党护肤', '平价护肤', '护肤好物', '油皮护肤', '大学生'],
  cover_suggestion: '简洁干净的护肤品平铺照，浅粉色背景，加大号标题文字"月花200的护肤清单"',
};

export const DEMO_TRENDING: ResearchReport = {
  id: 'r001',
  report_type: 'trending',
  query_input: '露营',
  track: 'lifestyle',
  result_data: {
    keyword: '露营',
    heat_level: 'hot',
    heat_score: 88,
    trend_direction: 'rising',
    summary: '"露营"关键词在小红书上持续走高，春季户外季节推动搜索热度显著上升，预计3-5月将达到年度峰值。（数据基于AI估算）',
    related_topics: [
      { topic: '精致露营', heat_score: 85, description: '装备升级、氛围营造类内容最受欢迎' },
      { topic: '露营穿搭', heat_score: 78, description: '户外风穿搭与露营场景结合' },
      { topic: '露营美食', heat_score: 82, description: '户外烹饪、野餐食谱热度高' },
      { topic: '亲子露营', heat_score: 72, description: '家庭向内容稳步增长' },
    ],
    hot_tags: ['露营', '精致露营', '露营装备', '户外生活', '周末露营', '露营穿搭', '野餐'],
    content_suggestions: [
      '新手露营装备清单（按预算分级：500/1000/3000）',
      '城市周边1小时车程露营地推荐',
      '露营拍照pose + 滤镜调色教程',
    ],
    weekly_trend: [
      { period: '三周前', score: 65 },
      { period: '两周前', score: 72 },
      { period: '上周', score: 80 },
      { period: '本周', score: 88 },
    ],
  },
  search_sources: null,
  created_at: '2026-02-14T10:00:00Z',
};

export const DEMO_COMPETITOR: ResearchReport = {
  id: 'r002',
  report_type: 'competitor',
  query_input: '帕梅拉',
  track: 'lifestyle',
  result_data: {
    account_name: '帕梅拉',
    follower_range: '500w+',
    note_count_range: '300+',
    positioning: '健身博主，专注居家健身和健康生活方式分享',
    content_style: '专业但亲和，视频教程为主，封面统一高辨识度',
    strengths: ['超强个人IP', '内容高度标准化', '全球化视野'],
    content_categories: [
      { category: '健身教程', percentage: 50, description: '各部位训练视频' },
      { category: '健康食谱', percentage: 20, description: '低卡餐和健身餐' },
      { category: '生活方式', percentage: 20, description: '日常vlog和穿搭' },
      { category: '产品合作', percentage: 10, description: '运动品牌联名' },
    ],
    posting_pattern: {
      frequency: '每周3-5篇',
      best_time: '早7-8点，晚7-9点',
      description: '工作日早晨发健身教程（用户晨练前看），晚间发生活类内容',
    },
    top_notes_features: [
      '标题直接写训练效果和时长："10分钟瘦腿操"',
      '封面是动作示范截图 + 大字标题，辨识度极高',
      '视频时长控制在8-15分钟，适合跟练',
    ],
    actionable_insights: [
      '可以做"帕梅拉课表"相关的测评/对比内容蹭热度',
      '封面统一模板是涨粉关键，建立视觉记忆',
      '发布时间选在目标用户的运动时间段前30分钟',
    ],
  },
  search_sources: null,
  created_at: '2026-02-13T15:00:00Z',
};

export const DEMO_VIRAL: ResearchReport = {
  id: 'r003',
  report_type: 'viral',
  query_input: '通勤穿搭',
  track: 'beauty',
  result_data: {
    query: '通勤穿搭',
    summary: '通勤穿搭类爆款笔记的核心特征：真实上班场景 + 具体价格标注 + 一周多套look，互动率高的笔记往往突出"不费力的时髦感"。',
    viral_notes: [
      {
        title: '💼 上班第5年｜终于找到了不累又好看的通勤穿搭公式',
        estimated_likes: '2w+',
        key_elements: ['真实感', '公式化', '多图'],
        why_viral: '标题引发共鸣（上班族痛点），内容提供可复制的穿搭公式，降低用户决策成本',
      },
      {
        title: '👔 一周通勤穿搭｜同事以为我每天都买新衣服',
        estimated_likes: '1.5w+',
        key_elements: ['一周合集', '反差感', '实拍'],
        why_viral: '一周合集类内容信息密度高，"同事以为"制造社交话题感',
      },
      {
        title: '🛍 Zara通勤穿搭｜月薪5000也能穿出高级感',
        estimated_likes: '8000+',
        key_elements: ['品牌具体', '价格亲民', '对比感'],
        why_viral: '指定品牌降低搜索成本，"月薪5000+高级感"形成反差吸引点击',
      },
    ],
    title_patterns: [
      '模式一：身份标签 + 穿搭场景（"上班族/打工人 + 通勤穿搭"）',
      '模式二：时间周期 + 合集（"一周/5天/30天通勤穿搭"）',
      '模式三：品牌/价格 + 效果反差（"优衣库穿出Max Mara感"）',
    ],
    content_structure: {
      opening: '用真实上班场景引入，如"又到了每天早上不知道穿什么的季节"',
      middle: '每套look配: 全身照 + 单品清单(品牌+价格) + 搭配要点，3-7套为佳',
      ending: '问句互动"你们上班一般穿什么风格？"或投票"哪套最好看？"',
    },
    cover_features: [
      '全身镜自拍或他拍，办公室/地铁等真实场景',
      '多图拼接（4-6宫格）展示不同look',
      '左上角加文字标签如"通勤穿搭""一周look"',
    ],
    replication_tips: [
      '拍摄地点选真实通勤场景（办公室、地铁、写字楼），比棚拍更有代入感',
      '每套穿搭标注品牌和价格，用户可直接抄作业',
      '控制在5-7套look，太少信息不够，太多容易划走',
    ],
  },
  search_sources: null,
  created_at: '2026-02-12T11:00:00Z',
};

// --- Mock API functions ---

let mockContents = [...DEMO_CONTENTS];
let nextId = 100;

export const mockContentApi = {
  list: async (params?: { page?: number; status?: string; track?: string; search?: string }): Promise<ContentListResponse> => {
    let filtered = [...mockContents];
    if (params?.status && params.status !== 'all') filtered = filtered.filter(c => c.status === params.status);
    if (params?.track && params.track !== 'all') filtered = filtered.filter(c => c.track === params.track);
    if (params?.search) filtered = filtered.filter(c => c.title.includes(params.search!));
    return { items: filtered, total: filtered.length, page: params?.page || 1, page_size: 20 };
  },
  get: async (id: string): Promise<Content> => {
    const c = mockContents.find(c => c.id === id);
    if (!c) throw new Error('Content not found');
    return c;
  },
  create: async (data: any): Promise<Content> => {
    const c: Content = {
      id: `c${String(++nextId).padStart(3, '0')}`,
      user_id: 'demo-user-001',
      title: data.title || '无标题',
      body: data.body || null,
      tags: data.tags || [],
      track: data.track || 'lifestyle',
      style: data.style || null,
      topic: data.topic || null,
      ai_generated: data.ai_generated || false,
      ai_titles: data.ai_titles || [],
      ai_cover_suggestion: data.ai_cover_suggestion || null,
      cover_image_url: null,
      cover_template_id: null,
      cover_canvas_json: null,
      status: 'draft',
      planned_publish_date: data.planned_publish_date || null,
      published_at: null,
      created_at: now,
      updated_at: now,
    };
    mockContents.unshift(c);
    return c;
  },
  update: async (id: string, data: any): Promise<Content> => {
    const idx = mockContents.findIndex(c => c.id === id);
    if (idx === -1) throw new Error('Content not found');
    mockContents[idx] = { ...mockContents[idx], ...data, updated_at: new Date().toISOString() };
    return mockContents[idx];
  },
  delete: async (id: string): Promise<void> => {
    mockContents = mockContents.filter(c => c.id !== id);
  },
  updateStatus: async (id: string, status: string): Promise<Content> => {
    const idx = mockContents.findIndex(c => c.id === id);
    if (idx === -1) throw new Error('Content not found');
    mockContents[idx] = {
      ...mockContents[idx],
      status: status as any,
      published_at: status === 'published' ? new Date().toISOString() : mockContents[idx].published_at,
      updated_at: new Date().toISOString(),
    };
    return mockContents[idx];
  },
  getCopyData: async (id: string): Promise<CopyData> => {
    const c = mockContents.find(c => c.id === id);
    if (!c) throw new Error('Content not found');
    const tags_formatted = c.tags.map(t => `#${t}`).join(' ');
    return {
      title: c.title,
      body: c.body || '',
      tags: c.tags,
      tags_formatted,
      full_text: tags_formatted ? `${c.body || ''}\n\n${tags_formatted}` : (c.body || ''),
    };
  },
};

export const mockAiApi = {
  generate: async (): Promise<AIGenerateResponse> => {
    await new Promise(r => setTimeout(r, 1500));
    return DEMO_AI_RESULT;
  },
  regenerateTitles: async (): Promise<{ titles: string[] }> => {
    await new Promise(r => setTimeout(r, 1000));
    return {
      titles: [
        '🧴 大学生护肤不踩雷｜这几样便宜又好用！',
        '💰 月花100的护肤清单｜学生党的省钱秘籍',
        '✨ 宿舍护肤指南｜室友都来问我用了什么',
      ],
    };
  },
  regenerateBody: async (): Promise<{ body: string; tags: string[] }> => {
    await new Promise(r => setTimeout(r, 1200));
    return {
      body: '（重新生成的正文）\n\n🧴 作为学生党，护肤真的不需要花太多钱！\n\n经过一年的试错，我终于找到了最适合学生党的护肤组合...\n\n（此为Demo模拟内容）',
      tags: ['学生护肤', '平价好物', '护肤清单', '大学生活', '省钱攻略'],
    };
  },
};

export const mockCalendarApi = {
  getMonth: async (year: number, month: number): Promise<Content[]> => {
    return mockContents.filter(c => {
      if (c.planned_publish_date) {
        const d = new Date(c.planned_publish_date);
        return d.getFullYear() === year && d.getMonth() + 1 === month;
      }
      if (c.published_at) {
        const d = new Date(c.published_at);
        return d.getFullYear() === year && d.getMonth() + 1 === month;
      }
      return false;
    });
  },
};

function makeTrendingResult(keyword: string) {
  const score = 60 + Math.floor(Math.random() * 35);
  return {
    id: `r-t-${Date.now()}`,
    report_type: 'trending' as const,
    query_input: keyword,
    track: null,
    result_data: {
      keyword,
      heat_level: score > 80 ? 'hot' : score > 60 ? 'warm' : 'normal',
      heat_score: score,
      trend_direction: 'rising',
      summary: `"${keyword}"关键词在小红书上近期热度持续上升，相关笔记互动量显著增长，适合及时布局内容。（数据基于AI估算）`,
      related_topics: [
        { topic: `${keyword}入门`, heat_score: score - 5, description: `新手向${keyword}科普内容热度高` },
        { topic: `${keyword}推荐`, heat_score: score - 8, description: `好物推荐类内容互动率高` },
        { topic: `${keyword}避坑`, heat_score: score - 12, description: `避坑/测评类内容收藏率高` },
        { topic: `${keyword}趋势`, heat_score: score - 15, description: `趋势预测类内容传播性强` },
      ],
      hot_tags: [keyword, `${keyword}推荐`, `${keyword}分享`, `${keyword}入门`, `${keyword}干货`, `${keyword}攻略`, `${keyword}合集`],
      content_suggestions: [
        `${keyword}新手入门指南（按难度分级：入门/进阶/高阶）`,
        `${keyword}热门好物推荐 TOP10，附使用体验`,
        `${keyword}常见误区盘点，帮粉丝少走弯路`,
      ],
      weekly_trend: [
        { period: '三周前', score: score - 23 },
        { period: '两周前', score: score - 15 },
        { period: '上周', score: score - 8 },
        { period: '本周', score },
      ],
    },
    search_sources: null,
    created_at: new Date().toISOString(),
  };
}

function makeCompetitorResult(accountName: string) {
  return {
    id: `r-c-${Date.now()}`,
    report_type: 'competitor' as const,
    query_input: accountName,
    track: null,
    result_data: {
      account_name: accountName,
      follower_range: `${Math.floor(10 + Math.random() * 490)}w+`,
      note_count_range: `${Math.floor(50 + Math.random() * 450)}+`,
      positioning: `${accountName}是小红书头部博主，内容风格独特，粉丝粘性高`,
      content_style: '真实接地气，图文并茂，善于制造话题和互动',
      strengths: ['内容辨识度高', '更新频率稳定', '粉丝互动活跃'],
      content_categories: [
        { category: '核心内容', percentage: 45, description: '账号主打内容方向' },
        { category: '好物推荐', percentage: 25, description: '产品种草和测评' },
        { category: '日常分享', percentage: 20, description: 'vlog和生活碎片' },
        { category: '品牌合作', percentage: 10, description: '商业推广内容' },
      ],
      posting_pattern: {
        frequency: '每周3-5篇',
        best_time: '早7-8点，晚7-9点',
        description: `${accountName}主要在用户活跃时段发布，工作日侧重干货，周末侧重生活`,
      },
      top_notes_features: [
        '标题直击用户痛点，善用数字和对比',
        '封面风格统一，视觉辨识度高',
        '正文结构清晰，善用emoji分段',
      ],
      actionable_insights: [
        `可参考${accountName}的封面模板，建立自己的视觉风格`,
        '发布时间对齐目标用户的活跃时段',
        '学习其互动话术，在结尾引导评论和收藏',
      ],
    },
    search_sources: null,
    created_at: new Date().toISOString(),
  };
}

function makeViralResult(query: string) {
  return {
    id: `r-v-${Date.now()}`,
    report_type: 'viral' as const,
    query_input: query,
    track: null,
    result_data: {
      query,
      summary: `"${query}"类爆款笔记的核心特征：真实场景+实用价值+互动引导，点赞过万的笔记通常标题直击痛点，正文信息密度高。`,
      viral_notes: [
        {
          title: `💡 ${query}｜后悔没早点知道的实用技巧！`,
          estimated_likes: '2w+',
          key_elements: ['痛点共鸣', '实用价值', '多图'],
          why_viral: '标题制造"错过感"，内容提供可直接复用的技巧，降低用户学习成本',
        },
        {
          title: `🔥 一篇讲透${query}｜收藏等于学会`,
          estimated_likes: '1.5w+',
          key_elements: ['合集形式', '高信息密度', '引导收藏'],
          why_viral: '"一篇讲透"暗示全面性，"收藏等于学会"直接引导收藏行为',
        },
        {
          title: `⚡ ${query}避坑指南｜这些错误90%的人都在犯`,
          estimated_likes: '8000+',
          key_elements: ['避坑', '数据感', '对比'],
          why_viral: '避坑类内容天然高收藏，"90%"制造紧迫感',
        },
      ],
      title_patterns: [
        `模式一：痛点场景 + 解决方案（"${query}总踩坑？这篇帮你避开所有雷"）`,
        `模式二：数字清单 + 效果承诺（"${query}必看的5个技巧，第3个太绝了"）`,
        `模式三：身份标签 + 经验分享（"做了3年${query}，总结出这些经验"）`,
      ],
      content_structure: {
        opening: `用常见痛点引入，如"是不是每次${query}都不知道从哪下手？"`,
        middle: `分点列举，每点配图+具体案例，控制3-7个要点，信息密度要高`,
        ending: `问句互动"你们在${query}方面还遇到过什么问题？"或投票"哪个最实用？"`,
      },
      cover_features: [
        '大字标题突出关键词，白色/浅色背景',
        '3-6宫格展示要点或效果对比',
        '左上角加品类标签增加搜索曝光',
      ],
      replication_tips: [
        '标题包含核心关键词，提高搜索曝光',
        '正文第一句就要抓住注意力，不要铺垫太长',
        '结尾设置互动问题，引导评论提升权重',
      ],
    },
    search_sources: null,
    created_at: new Date().toISOString(),
  };
}

export const mockResearchApi = {
  trending: async (data?: { query: string; track?: string }): Promise<ResearchReport> => {
    await new Promise(r => setTimeout(r, 2000));
    return makeTrendingResult(data?.query || '露营') as ResearchReport;
  },
  competitor: async (data?: { account_name: string; track?: string }): Promise<ResearchReport> => {
    await new Promise(r => setTimeout(r, 2000));
    return makeCompetitorResult(data?.account_name || '帕梅拉') as ResearchReport;
  },
  viral: async (data?: { query: string; track?: string }): Promise<ResearchReport> => {
    await new Promise(r => setTimeout(r, 2000));
    return makeViralResult(data?.query || '通勤穿搭') as ResearchReport;
  },
  listReports: async (): Promise<{ items: ResearchReport[]; total: number }> => {
    return { items: [DEMO_TRENDING, DEMO_COMPETITOR, DEMO_VIRAL], total: 3 };
  },
};

export const mockCoverApi = {
  listTemplates: async (): Promise<{ items: CoverTemplate[] }> => ({ items: [] }),
  getTemplate: async (): Promise<CoverTemplate> => { throw new Error('No templates in demo'); },
};
