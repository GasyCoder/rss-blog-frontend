export type Article = {
  id: number;
  title: string;
  slug: string;
  source: string | null;
  published_at: string | null;

  // selon ton backend actuel :
  excerpt?: string | null;
  summary?: string | null;

  // URLs (si tu les renvoies)
  local_url?: string;
  source_url?: string;
  original_url?: string;
};
