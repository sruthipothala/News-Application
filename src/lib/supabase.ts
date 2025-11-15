import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  content: string;
  author: string;
  category: string;
  image_url: string | null;
  source: string;
  published_at: string;
  created_at: string;
  views: number;
}
