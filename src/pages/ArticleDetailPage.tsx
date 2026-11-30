import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  Clock,
  Calendar,
  BookOpen,
  ShieldAlert,
  Sparkles,
  Bookmark,
  Copy,
  Check,
  User
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ArticleDetailPageProps {
  slug: string;
  onBack: () => void;
  onOpenArticle: (slug: string) => void;
}

const renderInlineMarkdown = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-stone-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-stone-700">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({ slug, onBack, onOpenArticle }) => {
  const { articles, addToHistory, isBookmarked, toggleBookmark, language } = useApp();
  const [copied, setCopied] = useState(false);

  const article = articles.find(a => a.slug === slug) || articles[0];

  useEffect(() => {
    if (article) {
      addToHistory(article.id, 'article', article.title);
    }
  }, [article]);

  const relatedArticles = articles.filter(a => a.id !== article.id).slice(0, 2);

  const handleCopy = async () => {
    const text = `${article.title}\n\n${article.summary}\n\nRead full educational article at Learn Islam Daily`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:text-emerald-700 transition"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Articles</span>
      </button>

      {/* Article Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span className="font-semibold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {article.category}
          </span>
          <span>•</span>
          <div className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{article.readTime}</span>
          </div>
          <span>•</span>
          <div className="flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Published {article.createdAt}</span>
          </div>
          {article.author && (
            <>
              <span>•</span>
              <div className="flex items-center space-x-1 text-stone-600 font-medium">
                <User className="w-3.5 h-3.5 text-emerald-700" />
                <span>{article.author}</span>
              </div>
            </>
          )}
        </div>

        <h1 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 leading-snug">
          {article.title}
        </h1>

        {article.titleUrdu && (
          <h2 className="font-urdu text-lg sm:text-xl font-bold text-emerald-950 text-right leading-loose" dir="rtl">
            {article.titleUrdu}
          </h2>
        )}

        <p className="text-stone-600 text-sm sm:text-base leading-relaxed italic border-l-4 border-emerald-600 pl-4 py-1">
          {article.summary}
        </p>

        {language === 'ur' && article.excerptUrdu && (
          <p className="font-urdu text-stone-700 text-base leading-loose text-right bg-stone-50 p-4 rounded-2xl border border-stone-200" dir="rtl">
            {article.excerptUrdu}
          </p>
        )}

        <div className="flex items-center justify-end space-x-2 pt-3 border-t border-stone-100 text-xs">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Summary'}</span>
          </button>

          <button
            onClick={() =>
              toggleBookmark({
                contentId: article.id,
                contentType: 'article',
                title: article.title,
                reference: article.category
              })
            }
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border transition ${
              isBookmarked(article.id)
                ? 'bg-amber-100 text-amber-800 border-amber-300 font-semibold'
                : 'border-stone-200 text-stone-700 hover:bg-stone-50'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isBookmarked(article.id) ? 'Saved' : 'Save Article'}</span>
          </button>
        </div>
      </div>

      {/* Advisory Note */}
      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-950 flex items-start space-x-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block">Religious Guidance Notice</span>
          <p className="mt-0.5 leading-relaxed text-stone-700">
            This article is prepared solely for spiritual enrichment and moral reflection. It does not replace individualized rulings (fatwa) by recognized authorities of Islamic jurisprudence.
          </p>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm max-w-none text-stone-800 leading-relaxed space-y-6">
        {article.content.trim().split('\n\n').map((paragraph, index) => {
          const trimmed = paragraph.trim();
          if (trimmed.startsWith('### ')) {
            return (
              <h2 key={index} className="text-xl sm:text-2xl font-cinzel font-bold text-stone-900 pt-4 border-t border-stone-100 first:border-t-0 first:pt-0">
                {trimmed.replace('### ', '')}
              </h2>
            );
          }
          if (trimmed.startsWith('> ')) {
            return (
              <blockquote key={index} className="p-4 rounded-xl bg-emerald-50/60 border-l-4 border-emerald-600 text-emerald-950 italic text-sm sm:text-base my-4">
                {renderInlineMarkdown(trimmed.replace(/^>\s*/gm, ''))}
              </blockquote>
            );
          }
          if (trimmed.startsWith('1. ') || trimmed.startsWith('- ')) {
            return (
              <div key={index} className="text-sm sm:text-base pl-2 space-y-2">
                {trimmed.split('\n').map((item, itemIdx) => (
                  <p key={itemIdx} className="leading-relaxed">
                    {renderInlineMarkdown(item)}
                  </p>
                ))}
              </div>
            );
          }
          return (
            <p key={index} className="text-sm sm:text-base leading-relaxed text-stone-700">
              {renderInlineMarkdown(trimmed)}
            </p>
          );
        })}
      </div>

      {/* Key Takeaways & Verified References */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {article.keyTakeaways && article.keyTakeaways.length > 0 && (
          <div className="bg-amber-50/70 rounded-2xl p-6 border border-amber-200/80 space-y-3">
            <h3 className="font-cinzel text-base font-bold text-amber-950 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Key Practical Takeaways</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
              {article.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="font-bold text-amber-700 mt-0.5">•</span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {article.references && article.references.length > 0 && (
          <div className="bg-stone-50 rounded-2xl p-6 border border-stone-200 space-y-3">
            <h3 className="font-cinzel text-base font-bold text-stone-900 flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-emerald-800" />
              <span>Islamic Source References</span>
            </h3>
            <ul className="list-disc list-inside text-xs sm:text-sm text-stone-600 space-y-1.5">
              {article.references.map((ref, idx) => (
                <li key={idx}>{ref}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="space-y-4 pt-6">
          <h3 className="font-cinzel text-xl font-bold text-stone-900">
            More Educational Articles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedArticles.map(rel => (
              <div
                key={rel.id}
                onClick={() => onOpenArticle(rel.slug)}
                className="p-5 rounded-2xl bg-white border border-stone-200 hover:border-emerald-600/50 hover:shadow-xs transition cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded">
                    {rel.category}
                  </span>
                  <h4 className="font-bold text-stone-900 text-base mt-2 hover:text-emerald-800 transition">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                    {rel.summary}
                  </p>
                </div>
                <span className="text-xs font-semibold text-emerald-800 mt-3 block">
                  Read Article →
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};
