import { useState, useEffect } from 'react';
import { Newspaper } from 'lucide-react';
import { supabase, type NewsArticle } from './lib/supabase';
import { NewsCard } from './components/NewsCard';
import { ArticleModal } from './components/ArticleModal';
import { FilterBar } from './components/FilterBar';

function App() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetchArticles();
  }, []);

  useEffect(() => {
    filterArticles();
  }, [articles, searchTerm, selectedCategory]);

  const fetchArticles = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .order('published_at', { ascending: false });

      if (error) throw error;

      setArticles(data || []);

      const uniqueCategories = Array.from(
        new Set(data?.map((article) => article.category) || [])
      ).sort();
      setCategories(uniqueCategories);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load articles');
      console.error('Error fetching articles:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const filterArticles = () => {
    let filtered = [...articles];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(term) ||
          article.description.toLowerCase().includes(term) ||
          article.author.toLowerCase().includes(term)
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(
        (article) => article.category === selectedCategory
      );
    }

    setFilteredArticles(filtered);
  };

  const handleArticleClick = async (article: NewsArticle) => {
    setSelectedArticle(article);

    try {
      await supabase
        .from('news_articles')
        .update({ views: article.views + 1 })
        .eq('id', article.id);

      setArticles((prev) =>
        prev.map((a) =>
          a.id === article.id ? { ...a, views: a.views + 1 } : a
        )
      );
    } catch (err) {
      console.error('Error updating views:', err);
    }
  };

  const handleCloseModal = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <Newspaper className="w-10 h-10 text-blue-600" />
            <h1 className="text-5xl font-bold text-gray-900">News Hub</h1>
          </div>
          <p className="text-center text-gray-600 text-lg">
            Stay informed with the latest news and updates
          </p>
        </header>

        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
          onRefresh={fetchArticles}
          isLoading={isLoading}
        />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg mb-8">
            <p className="font-semibold">Error loading articles</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg">Loading articles...</p>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-white rounded-lg shadow-md p-12 max-w-md mx-auto">
              <Newspaper className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No articles found
              </h3>
              <p className="text-gray-500">
                {searchTerm || selectedCategory
                  ? 'Try adjusting your filters'
                  : 'Check back later for new content'}
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-4 text-gray-600">
              <span className="font-semibold">{filteredArticles.length}</span>{' '}
              {filteredArticles.length === 1 ? 'article' : 'articles'} found
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  onClick={() => handleArticleClick(article)}
                />
              ))}
            </div>
          </>
        )}

        {selectedArticle && (
          <ArticleModal
            article={selectedArticle}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
}

export default App;
