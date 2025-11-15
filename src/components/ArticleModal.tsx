import { X, Calendar, User, Eye, BookOpen } from 'lucide-react';
import type { NewsArticle } from '../lib/supabase';

interface ArticleModalProps {
  article: NewsArticle;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div
          className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
          onClick={onClose}
        ></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">
          &#8203;
        </span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          <div className="absolute top-0 right-0 pt-4 pr-4 z-10">
            <button
              onClick={onClose}
              className="bg-white rounded-full p-2 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="bg-white">
            {article.image_url && (
              <div className="w-full h-96 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="px-8 py-6">
              <div className="mb-4">
                <span className="inline-block bg-blue-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                  {article.category}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
                {article.title}
              </h1>

              <div className="flex items-center space-x-6 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span className="font-medium">{article.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{article.source}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(article.published_at)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>{article.views} views</span>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-gray-700 mb-6 leading-relaxed font-medium">
                  {article.description}
                </p>

                <div className="text-gray-800 leading-relaxed whitespace-pre-line">
                  {article.content}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
