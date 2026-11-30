import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  Clock,
  Calendar,
  BookOpen,
  Sparkles,
  Bookmark,
  Copy,
  Check,
  Share2,
  UserCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ShareCardModal } from '../components/ShareCardModal';

interface StoryDetailPageProps {
  slug: string;
  onBack: () => void;
  onOpenStory: (slug: string) => void;
}

const renderInlineFormatting = (text: string) => {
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

export const StoryDetailPage: React.FC<StoryDetailPageProps> = ({ slug, onBack, onOpenStory }) => {
  const { stories, isBookmarked, toggleBookmark, addToHistory } = useApp();
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const story = stories.find(s => s.slug === slug) || stories[0];

  useEffect(() => {
    if (story) {
      addToHistory(story.id, 'story', story.title);
    }
  }, [story]);

  const relatedStories = stories.filter(s => s.id !== story.id).slice(0, 2);

  const handleCopySummary = async () => {
    const text = `${story.title}\n\n${story.summary}\n\nKey Lesson:\n${story.moralLessons.map(l => `• ${l}`).join('\n')}\n\nRead full story on Learn Islam Daily`;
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
        <span>Back to Islamic Stories</span>
      </button>

      {/* Story Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
          <span className="font-semibold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {story.category}
          </span>
          <span className="flex items-center space-x-1 bg-amber-50 text-amber-900 px-2.5 py-1 rounded-full border border-amber-200 font-medium">
            <UserCheck className="w-3.5 h-3.5 text-amber-700" />
            <span>{story.figure}</span>
          </span>
          <span>•</span>
          <div className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{story.readTime}</span>
          </div>
          <span>•</span>
          <div className="flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Published {story.publishedAt}</span>
          </div>
        </div>

        <h1 className="font-cinzel text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 leading-snug">
          {story.title}
        </h1>

        <h2 className="font-urdu text-xl sm:text-2xl font-bold text-emerald-950 text-right leading-loose" dir="rtl">
          {story.titleUrdu}
        </h2>

        <p className="text-stone-600 text-sm sm:text-base leading-relaxed italic border-l-4 border-emerald-600 pl-4 py-1">
          {story.summary}
        </p>

        {/* Actions Bar */}
        <div className="flex flex-wrap items-center justify-end gap-2 pt-4 border-t border-stone-100 text-xs">
          <button
            onClick={handleCopySummary}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 transition"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
          </button>

          <button
            onClick={() =>
              toggleBookmark({
                contentId: story.id,
                contentType: 'story',
                title: story.title,
                reference: story.sources[0] || story.category
              })
            }
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg border transition ${
              isBookmarked(story.id)
                ? 'bg-amber-100 text-amber-800 border-amber-300 font-semibold'
                : 'border-stone-200 text-stone-700 hover:bg-stone-50'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>{isBookmarked(story.id) ? 'Saved' : 'Save Story'}</span>
          </button>

          <button
            onClick={() => setShareOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white font-medium transition"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Lesson</span>
          </button>
        </div>
      </div>

      {/* Main Story Narrative */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm text-stone-800 leading-relaxed space-y-6">
        {story.content.trim().split('\n\n').map((block, index) => {
          const trimmed = block.trim();
          if (trimmed.startsWith('### ')) {
            return (
              <h2
                key={index}
                className="text-xl sm:text-2xl font-cinzel font-bold text-stone-900 pt-4 border-t border-stone-100 first:border-t-0 first:pt-0"
              >
                {trimmed.replace('### ', '')}
              </h2>
            );
          }
          if (trimmed.startsWith('> ')) {
            return (
              <blockquote
                key={index}
                className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 border-l-4 border-emerald-600 text-emerald-950 text-sm sm:text-base my-4"
              >
                {renderInlineFormatting(trimmed.replace(/^>\s*/gm, ''))}
              </blockquote>
            );
          }
          if (trimmed.startsWith('1. ') || trimmed.startsWith('- ')) {
            return (
              <div key={index} className="text-sm sm:text-base pl-2 space-y-2.5">
                {trimmed.split('\n').map((item, itemIdx) => (
                  <p key={itemIdx} className="leading-relaxed">
                    {renderInlineFormatting(item)}
                  </p>
                ))}
              </div>
            );
          }
          return (
            <p key={index} className="text-sm sm:text-base leading-relaxed text-stone-700">
              {renderInlineFormatting(trimmed)}
            </p>
          );
        })}
      </div>

      {/* Urdu Summary & Spiritual Lesson Box */}
      <div className="bg-stone-50 rounded-3xl p-6 sm:p-8 border border-stone-200 space-y-4" dir="rtl">
        <span className="text-xs font-bold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full font-urdu inline-block">
          اردو خلاصہ اور عبرت آموز سبق
        </span>
        <p className="font-urdu text-stone-800 text-base sm:text-lg leading-loose">
          {story.summaryUrdu}
        </p>
        <div className="p-4 rounded-2xl bg-white border border-stone-200">
          <p className="font-urdu text-emerald-950 text-base sm:text-lg leading-loose">
            {story.urduLesson}
          </p>
        </div>
      </div>

      {/* Moral Lessons & Sources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-amber-50/70 rounded-2xl p-6 border border-amber-200/80 space-y-3">
          <h3 className="font-cinzel text-base font-bold text-amber-950 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Key Moral & Spiritual Lessons</span>
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
            {story.moralLessons.map((lesson, idx) => (
              <li key={idx} className="flex items-start space-x-2">
                <span className="font-bold text-amber-700 mt-0.5">•</span>
                <span className="leading-relaxed">{lesson}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-stone-50 rounded-2xl p-6 border border-stone-200 space-y-3">
          <h3 className="font-cinzel text-base font-bold text-stone-900 flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-emerald-800" />
            <span>Authentic Sources & References</span>
          </h3>
          <ul className="list-disc list-inside text-xs sm:text-sm text-stone-600 space-y-1.5">
            {story.sources.map((src, idx) => (
              <li key={idx}>{src}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Related Stories */}
      {relatedStories.length > 0 && (
        <div className="space-y-4 pt-4">
          <h3 className="font-cinzel text-xl font-bold text-stone-900">
            More Inspiring Islamic Stories
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedStories.map(rel => (
              <div
                key={rel.id}
                onClick={() => onOpenStory(rel.slug)}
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
                  Read Story →
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <ShareCardModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        title={story.title}
        translation={story.moralLessons[0] || story.summary}
        reference={story.sources[0] || story.figure}
        type="Daily Reminder"
      />
    </article>
  );
};
