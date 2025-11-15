/*
  # News Articles Schema

  ## Overview
  Creates a comprehensive schema for storing news articles with all necessary metadata.

  ## New Tables
  - `news_articles`
    - `id` (uuid, primary key) - Unique identifier for each article
    - `title` (text) - Article headline/title
    - `description` (text) - Brief summary of the article
    - `content` (text) - Full article body content
    - `author` (text) - Author name
    - `category` (text) - Article category (e.g., Technology, Sports, Politics)
    - `image_url` (text) - URL to article's featured image
    - `source` (text) - News source/publication name
    - `published_at` (timestamptz) - When the article was published
    - `created_at` (timestamptz) - When the record was created in our database
    - `views` (integer) - Number of times article has been viewed

  ## Security
  - Enable Row Level Security (RLS) on `news_articles` table
  - Add policy to allow public read access (news is publicly accessible)
*/

CREATE TABLE IF NOT EXISTS news_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  content text NOT NULL,
  author text NOT NULL DEFAULT 'Anonymous',
  category text NOT NULL DEFAULT 'General',
  image_url text,
  source text NOT NULL DEFAULT 'News Source',
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  views integer DEFAULT 0
);

ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view news articles"
  ON news_articles
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can increment views"
  ON news_articles
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);