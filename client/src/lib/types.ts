export type Track = 'lifestyle' | 'food' | 'travel' | 'beauty' | 'tech';
export type Style = 'educational' | 'storytelling' | 'listicle' | 'review';
export type ContentStatus = 'draft' | 'ready' | 'published';

export interface Content {
  id: string;
  user_id: string;
  title: string;
  body: string | null;
  tags: string[];
  track: Track;
  style: Style | null;
  topic: string | null;
  ai_generated: boolean;
  ai_titles: string[];
  ai_cover_suggestion: string | null;
  cover_image_url: string | null;
  cover_template_id: string | null;
  cover_canvas_json: Record<string, unknown> | null;
  status: ContentStatus;
  planned_publish_date: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContentListResponse {
  items: Content[];
  total: number;
  page: number;
  page_size: number;
}

export interface AIGenerateRequest {
  topic: string;
  track: Track;
  style: Style;
  extra_requirements?: string;
  reference?: string; // viral note reference context for "生成同款"
}

export interface Slide {
  type: 'cover' | 'content' | 'ending';
  heading: string;
  subheading?: string;
  bullets?: string[];
}

export interface AIGenerateResponse {
  titles: string[];
  body: string;
  slides?: Slide[];
  tags: string[];
  cover_suggestion: string;
}

export interface CoverTemplate {
  id: string;
  name: string;
  category: string;
  thumbnail_url: string;
  background_url: string;
  default_canvas_json: Record<string, unknown>;
  sort_order: number;
}

export interface ResearchReport {
  id: string;
  report_type: 'trending' | 'competitor' | 'viral';
  query_input: string;
  track: string | null;
  result_data: Record<string, unknown>;
  search_sources: Record<string, unknown> | null;
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string | null;
  display_name: string | null;
  avatar_url: string | null;
  default_track: Track | null;
  default_style: Style | null;
}

export interface CopyData {
  title: string;
  body: string;
  tags: string[];
  tags_formatted: string;
  full_text: string;
}
