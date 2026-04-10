import { Track, Style, ContentStatus } from './types';

export const TRACKS: { value: Track; label: string; emoji: string }[] = [
  { value: 'lifestyle', label: '生活方式', emoji: '🏠' },
  { value: 'food', label: '美食', emoji: '🍜' },
  { value: 'travel', label: '旅行', emoji: '✈️' },
  { value: 'beauty', label: '美妆', emoji: '💄' },
  { value: 'tech', label: '科技', emoji: '💻' },
];

export const STYLES: { value: Style; label: string; description: string }[] = [
  { value: 'educational', label: '干货教程', description: '条理清晰，有实用价值' },
  { value: 'storytelling', label: '故事叙述', description: '有场景感，引发共鸣' },
  { value: 'listicle', label: '清单盘点', description: '条目分明，便于收藏' },
  { value: 'review', label: '测评推荐', description: '真实体验，优缺点分析' },
];

export const STATUS_CONFIG: Record<ContentStatus, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'bg-gray-100 text-gray-700' },
  ready: { label: '待发布', color: 'bg-blue-100 text-blue-700' },
  published: { label: '已发布', color: 'bg-green-100 text-green-700' },
};

export const TRACK_LABEL: Record<Track, string> = {
  lifestyle: '生活方式',
  food: '美食',
  travel: '旅行',
  beauty: '美妆',
  tech: '科技',
};
