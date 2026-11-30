import React, { useState } from 'react';
import { BookOpen, Clock, ChevronRight, Search, Sparkles, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface StoriesPageProps {
  onOpenStory: (slug: string) => void;
}

export const StoriesPage: React.FC<StoriesPageProps> = ({ onOpenStory }) => {
  const { stories, language } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'all',
    'Stories of the Prophets',
    'Companions (Sahabah)',
    "Qur'anic Parables",
    'Authentic Hadith Stories'
  ];

  const filtered = stories.filter(story => {
    const matchesCategory = selectedCategory === 'all' || story.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      story.title.toLowerCase().includes(q) ||
      story.titleUrdu.includes(searchQuery) ||
      story.summary.toLowerCase().includes(q) ||
      story.summaryUrdu.includes(searchQuery) ||
      story.figure.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-bold tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          {language === 'ur' ? 'قصص الانبیاء و صحابہ' : 'Authentic Islamic Narratives'}
        </span>
        <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900">
          {language === 'ur' ? 'انبیاء، صحابہ اور قرآنی واقعات' : 'Islamic Stories & Moral Lessons'}
        </h1>
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
          {language === 'ur'
            ? 'قرآن کریم اور صحیح احادیث سے ماخوذ انبیاء کرام، صحابہ رضی اللہ عنہم اور عبرت آموز اسلامی واقعات مع اردو خلاصہ اور اخلاقی اسباق۔'
            : 'Read richly detailed, authentically sourced accounts from the Noble Qur\'an, the lives of the Prophets, the Noble Companions (Sahabah), and Sahih Hadith narrations—complete with Urdu summaries and practical moral lessons.'}
        </p>

        {/* Search Input */}
        <div className="pt-2 flex justify-center">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'ur'
                  ? 'واقعہ، نبی یا صحابی تلاش کریں...'
                  : 'Search stories (e.g. Yusuf, Bilal, Cave, Umar)...'
              }
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-300 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-emerald-600 shadow-xs"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
              selectedCategory === cat
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
            }`}
          >
            {cat === 'all' ? 'All Stories' : cat}
          </button>
        ))}
      </div>

      {/* Stories Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 space-y-3">
          <BookOpen className="w-10 h-10 text-stone-300 mx-auto" />
          <p className="text-stone-600 text-sm font-medium">
            No stories matched your search criteria. Try clearing your filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map(story => (
            <div
              key={story.id}
              onClick={() => onOpenStory(story.slug)}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 hover:border-emerald-600/50 hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 mb-3">
                  <span className="font-semibold text-emerald-900 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {story.category}
                  </span>
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center space-x-1 text-stone-500">
                      <UserCheck className="w-3.5 h-3.5 text-amber-600" />
                      <span>{story.figure}</span>
                    </span>
                    <span className="flex items-center space-x-1 text-stone-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{story.readTime}</span>
                    </span>
                  </div>
                </div>

                <h2
                  className={`font-bold text-stone-900 text-xl group-hover:text-emerald-900 transition leading-snug ${
                    language === 'ur' ? 'font-urdu text-right text-2xl leading-loose' : ''
                  }`}
                  dir={language === 'ur' ? 'rtl' : 'ltr'}
                >
                  {language === 'ur' ? story.titleUrdu : story.title}
                </h2>

                <p
                  className={`text-stone-600 text-xs sm:text-sm mt-3 leading-relaxed line-clamp-3 ${
                    language === 'ur' ? 'font-urdu text-right text-base leading-loose' : ''
                  }`}
                  dir={language === 'ur' ? 'rtl' : 'ltr'}
                >
                  {language === 'ur' ? story.summaryUrdu : story.summary}
                </p>

                {language === 'en' && (
                  <p className="font-urdu text-xs text-stone-500 mt-3 text-right line-clamp-1" dir="rtl">
                    {story.titleUrdu}
                  </p>
                )}
              </div>

              <div className="pt-5 mt-5 border-t border-stone-100 flex items-center justify-between text-xs">
                <span className="inline-flex items-center space-x-1 text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/70 font-medium">
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  <span>{story.moralLessons.length} Moral Lessons</span>
                </span>

                <span className="font-semibold text-emerald-800 group-hover:text-emerald-700 flex items-center space-x-1">
                  <span>{language === 'ur' ? 'مکمل واقعہ پڑھیں' : 'Read Full Story'}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
