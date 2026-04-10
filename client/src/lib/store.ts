import fs from 'fs';
import path from 'path';
import type { Content, ResearchReport } from './types';

const DATA_DIR = path.join(process.cwd(), '.data');
const CONTENT_FILE = path.join(DATA_DIR, 'contents.json');
const REPORTS_FILE = path.join(DATA_DIR, 'reports.json');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// --- Content Store ---

const SEED_CONTENTS: Content[] = [
  {
    id: 'c001',
    user_id: 'demo-user-001',
    title: '\u{1F3E0} 租房改造｜500块搞定出租屋大变身！附清单',
    body: '\u{1F3E0} 姐妹们！谁说出租屋不能住出家的感觉？\n\n我花了500块，把10㎡的小房间改造成了ins风小窝，房东看了都想涨租金哈哈哈\n\n\u{1F4CB} 改造清单：\n1. LED灯带 - 38元（氛围感直接拉满）\n2. 桌布+餐垫 - 25元（拍照神器）\n3. 收纳盒×5 - 60元（告别凌乱）\n4. 绿植×3 - 45元（增添生机）\n5. 挂画×2 - 30元（墙面不再空）\n\n\u{1F4A1} 改造小tips：\n- 灯光是氛围的灵魂，一定要暖光\n- 统一色系很重要，我选的奶咖色\n- 收纳是关键，东西少了空间自然大\n\n你们的出租屋都是怎么改造的？评论区分享一下呀～',
    tags: ['租房改造', '出租屋装修', '平价好物', '房间改造', '小空间收纳'],
    track: 'lifestyle',
    style: 'listicle',
    topic: '出租屋改造',
    ai_generated: true,
    ai_titles: ['\u{1F3E0} 租房改造｜500块搞定出租屋大变身！附清单', '\u{1F4B0} 500元出租屋逆袭！从毛坯到INS风只需5步', '\u{1F3E1} 出租屋也能住出幸福感｜超详细改造攻略'],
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
    title: '\u{1F35C} 一人食｜10分钟搞定的懒人拌面，绝绝子！',
    body: '\u{1F35C} 一个人吃饭也要好好吃！\n\n今天分享我的独居懒人拌面，从煮面到开吃只要10分钟，味道不输外卖～\n\n\u{1F4DD} 食材（1人份）：\n- 面条 100g\n- 小葱 2根\n- 蒜 3瓣\n- 辣椒面 1勺\n\n\u{1F963} 灵魂酱汁：\n2勺生抽 + 1勺醋 + 1勺蚝油 + 半勺糖 + 1勺辣椒面\n\n\u{1F469}\u200D\u{1F373} 步骤：\n1. 煮面（水开下面，煮至微硬捞出）\n2. 拌酱汁（所有调料搅匀）\n3. 热油泼蒜末和葱花\n4. 全部拌匀，开吃！\n\n你们还有什么懒人菜谱？评论区交作业！\u{1F4DD}',
    tags: ['一人食', '懒人拌面', '独居美食', '快手菜', '厨房新手'],
    track: 'food',
    style: 'educational',
    topic: '一人食懒人餐',
    ai_generated: true,
    ai_titles: ['\u{1F35C} 一人食｜10分钟搞定的懒人拌面，绝绝子！', '\u{1F525} 独居必学！这碗拌面让我戒掉了外卖', '\u{1F35D} 懒人拌面公式｜调料比例全公开，闭眼做都好吃'],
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
    title: '\u{1F4BB} 效率翻倍！我每天都在用的5个免费工具',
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
    title: '\u2708\uFE0F 周末2天1夜｜人均800玩转杭州小众路线',
    body: '\u2708\uFE0F 上周末临时决定去杭州，没想到发现了好多小众宝藏地！\n\n\u{1F5D3} 行程安排：\nDay 1：\n\u{1F550} 10:00 九溪烟树\n\u{1F551} 12:00 龙井村吃农家菜\n\u{1F553} 14:00 中国美术学院象山校区\n\u{1F554} 17:00 南宋御街逛吃\n\u{1F556} 19:00 西湖夜景\n\nDay 2：\n\u{1F558} 09:00 良渚古城遗址公园\n\u{1F55B} 12:00 良渚文化村午餐\n\u{1F551} 14:00 返程\n\n\u{1F4B0} 费用：交通300+住宿280+餐饮200+门票60=约840/人\n\n你们还想看哪个城市的攻略？评论告诉我！',
    tags: ['杭州旅行', '周末游', '小众路线', '穷游攻略', '杭州美食'],
    track: 'travel',
    style: 'storytelling',
    topic: '杭州周末游',
    ai_generated: true,
    ai_titles: ['\u2708\uFE0F 周末2天1夜｜人均800玩转杭州小众路线', '\u{1F3DE} 杭州不只有西湖！本地人私藏的小众打卡地', '\u{1F4B0} 人均800！杭州2日游超全攻略'],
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

export function getContents(): Content[] {
  ensureDir();
  if (!fs.existsSync(CONTENT_FILE)) {
    fs.writeFileSync(CONTENT_FILE, JSON.stringify(SEED_CONTENTS, null, 2));
    return [...SEED_CONTENTS];
  }
  return JSON.parse(fs.readFileSync(CONTENT_FILE, 'utf-8'));
}

export function saveContents(contents: Content[]) {
  ensureDir();
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(contents, null, 2));
}

// --- Research Reports Store ---

export function getReports(): ResearchReport[] {
  ensureDir();
  if (!fs.existsSync(REPORTS_FILE)) {
    fs.writeFileSync(REPORTS_FILE, '[]');
    return [];
  }
  return JSON.parse(fs.readFileSync(REPORTS_FILE, 'utf-8'));
}

export function addReport(report: ResearchReport) {
  const reports = getReports();
  reports.unshift(report);
  // Keep last 50 reports
  const trimmed = reports.slice(0, 50);
  ensureDir();
  fs.writeFileSync(REPORTS_FILE, JSON.stringify(trimmed, null, 2));
}
