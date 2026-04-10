import type { ContentStatus, Style, Track } from "./types";

export const TRACKS: { value: Track; label: string; emoji: string }[] = [
  { value: "lifestyle", label: "生活方式", emoji: "🏠" },
  { value: "food", label: "美食", emoji: "🍜" },
  { value: "travel", label: "旅行", emoji: "✈️" },
  { value: "beauty", label: "美妆", emoji: "💄" },
  { value: "tech", label: "科技", emoji: "💻" },
];

export const STYLES: { value: Style; label: string }[] = [
  { value: "educational", label: "干货教程" },
  { value: "storytelling", label: "故事叙述" },
  { value: "listicle", label: "清单盘点" },
  { value: "review", label: "测评推荐" },
];

export const STATUS_CONFIG: Record<ContentStatus, { label: string; variant: string }> = {
  draft: { label: "草稿", variant: "secondary" },
  ready: { label: "就绪", variant: "default" },
  published: { label: "已发布", variant: "outline" },
};
