import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { QuranPage } from './pages/QuranPage';
import { TopicPage } from './pages/TopicPage';
import { AyahDetailPage } from './pages/AyahDetailPage';
import { HadithPage } from './pages/HadithPage';
import { DuasPage } from './pages/DuasPage';
import { IslamicQuotesPage } from './pages/IslamicQuotesPage';
import { MotivationPage } from './pages/MotivationPage';
import { DailyReminderPage } from './pages/DailyReminderPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { StoriesPage } from './pages/StoriesPage';
import { StoryDetailPage } from './pages/StoryDetailPage';
import { SavedPage } from './pages/SavedPage';
import { AdminPage } from './pages/AdminPage';
import { StaticPages } from './pages/StaticPages';
import { TOPIC_CATEGORIES } from './data/islamicData';

function MainApp() {
  const { ayahs, articles, stories } = useApp();
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Sync clean pathname routing with legacy hash fallback
  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '').trim();
      if (hash) {
        setCurrentRoute(hash);
        return;
      }
      const path = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();
      if (path && path !== 'index.html') {
        setCurrentRoute(path);
        return;
      }
      setCurrentRoute('home');
    };

    handleLocationChange();
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Dynamically update document title and meta description per route for SEO & AdSense crawlability
  useEffect(() => {
    let title = 'Learn Islam Daily | A Daily Reminder for the Heart';
    let description =
      'Explore 65+ verified Qur\'an ayahs with multi-translations and Tafsir, 55+ authentic Hadith, Masnoon Duas, 15 Islamic stories, and 30 educational blog articles.';

    if (currentRoute === 'quran' || currentRoute === 'topics') {
      title = "Qur'an Ayahs by Topic & Multiple Translations | Learn Islam Daily";
      description = 'Browse verified Qur\'anic verses by topic with Sahih International, Yusuf Ali, Pickthall English translations, Urdu translations, and classical Tafsir.';
    } else if (currentRoute.startsWith('topic-')) {
      const slug = currentRoute.replace('topic-', '');
      const topic = TOPIC_CATEGORIES.find(t => t.slug === slug);
      if (topic) {
        title = `${topic.name} — Qur'an Ayahs & Reflections | Learn Islam Daily`;
        description = topic.description;
      }
    } else if (currentRoute.startsWith('ayah-')) {
      const parts = currentRoute.split('-');
      const sNum = parseInt(parts[1] || '94', 10);
      const aNum = parseInt(parts[2] || '5', 10);
      const ayah = ayahs.find(a => a.surahNumber === sNum && a.ayahNumber === aNum);
      if (ayah) {
        title = `Surah ${ayah.surah} (${ayah.surahNumber}:${ayah.ayahNumber}) — Translations & Tafsir | Learn Islam Daily`;
        description = `${ayah.englishTranslation} — Read English & Urdu translations, revelation context, and Tafsir on Learn Islam Daily.`;
      }
    } else if (currentRoute === 'hadith') {
      title = 'Authentic Hadith Collection (Bukhari, Muslim, Tirmidhi) | Learn Islam Daily';
      description = 'Explore verified Sahih & Hasan Prophetic Hadiths in Arabic, English, and Urdu with practical spiritual reflections.';
    } else if (currentRoute === 'duas') {
      title = 'Authentic Daily & Prophetic Duas (Hisn al-Muslim) | Learn Islam Daily';
      description = 'Read authentic Qur\'anic and Masnoon supplications in Arabic with transliteration, English, and Urdu translations.';
    } else if (currentRoute === 'stories') {
      title = 'Islamic Stories of Prophets, Sahabah & Qur\'an Parables | Learn Islam Daily';
      description = 'In-depth, authentic Islamic stories from the Qur\'an, Prophets, and Companions with Urdu summaries and practical moral lessons.';
    } else if (currentRoute.startsWith('story-')) {
      const slug = currentRoute.replace('story-', '');
      const story = stories.find(s => s.slug === slug);
      if (story) {
        title = `${story.title} | Learn Islam Daily`;
        description = story.summary;
      }
    } else if (currentRoute === 'articles') {
      title = 'Islamic Educational Blog & Articles | Learn Islam Daily';
      description = 'Original educational Islamic articles on Tawakkul, Khushu in prayer, family ethics, gratitude, and overcoming anxiety.';
    } else if (currentRoute.startsWith('article-')) {
      const slug = currentRoute.replace('article-', '');
      const article = articles.find(a => a.slug === slug);
      if (article) {
        title = `${article.title} | Learn Islam Daily`;
        description = article.summary;
      }
    } else if (currentRoute === 'quotes' || currentRoute === 'islamic-quotes') {
      title = 'Wisdom & Quotes of the Sahabah and Scholars | Learn Islam Daily';
    } else if (currentRoute === 'motivation') {
      title = 'Islamic Motivational Reminders for Patience & Hope | Learn Islam Daily';
    } else if (currentRoute === 'daily-reminder') {
      title = "Today's Islamic Daily Reminder | Learn Islam Daily";
    } else if (currentRoute === 'about') {
      title = 'About Us & Editorial Verification Standards | Learn Islam Daily';
    } else if (currentRoute === 'privacy') {
      title = 'Privacy Policy | Learn Islam Daily';
    } else if (currentRoute === 'contact') {
      title = 'Contact & Editorial Feedback | Learn Islam Daily';
    } else if (currentRoute === 'terms') {
      title = 'Terms & Conditions | Learn Islam Daily';
    } else if (currentRoute === 'disclaimer') {
      title = 'Religious & Editorial Disclaimer | Learn Islam Daily';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [currentRoute, ayahs, articles, stories]);

  const navigate = (route: string) => {
    const cleanRoute = route.replace(/^\/+/, '').trim();
    const targetUrl = !cleanRoute || cleanRoute === 'home' ? '/' : `/${cleanRoute}`;
    if (window.location.pathname !== targetUrl || window.location.hash) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentRoute(cleanRoute || 'home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAyah = (surahNumber: number, ayahNumber: number) => {
    navigate(`ayah-${surahNumber}-${ayahNumber}`);
  };

  const handleOpenTopic = (slug: string) => {
    navigate(`topic-${slug}`);
  };

  const handleOpenArticle = (slug: string) => {
    navigate(`article-${slug}`);
  };

  const handleOpenStory = (slug: string) => {
    navigate(`story-${slug}`);
  };

  // Route parser
  let content = null;

  if (currentRoute === 'home' || currentRoute === '') {
    content = (
      <HomePage
        onNavigate={navigate}
        onOpenAyah={handleOpenAyah}
        onOpenTopic={handleOpenTopic}
      />
    );
  } else if (currentRoute === 'quran' || currentRoute === 'topics') {
    content = (
      <QuranPage
        onOpenTopic={handleOpenTopic}
        onOpenAyah={handleOpenAyah}
      />
    );
  } else if (currentRoute.startsWith('topic-')) {
    const slug = currentRoute.replace('topic-', '');
    content = (
      <TopicPage
        slug={slug}
        onBack={() => navigate('quran')}
        onOpenAyah={handleOpenAyah}
      />
    );
  } else if (currentRoute.startsWith('ayah-')) {
    const parts = currentRoute.split('-');
    const surahNum = parseInt(parts[1] || '94', 10);
    const ayahNum = parseInt(parts[2] || '5', 10);
    content = (
      <AyahDetailPage
        surahNumber={surahNum}
        ayahNumber={ayahNum}
        onBack={() => navigate('quran')}
        onOpenAyah={handleOpenAyah}
      />
    );
  } else if (currentRoute === 'hadith') {
    content = <HadithPage />;
  } else if (currentRoute === 'duas') {
    content = <DuasPage />;
  } else if (currentRoute === 'quotes' || currentRoute === 'islamic-quotes') {
    content = <IslamicQuotesPage />;
  } else if (currentRoute === 'motivation') {
    content = <MotivationPage />;
  } else if (currentRoute === 'daily-reminder') {
    content = <DailyReminderPage />;
  } else if (currentRoute === 'stories') {
    content = <StoriesPage onOpenStory={handleOpenStory} />;
  } else if (currentRoute.startsWith('story-')) {
    const slug = currentRoute.replace('story-', '');
    content = (
      <StoryDetailPage
        slug={slug}
        onBack={() => navigate('stories')}
        onOpenStory={handleOpenStory}
      />
    );
  } else if (currentRoute === 'articles') {
    content = <ArticlesPage onOpenArticle={handleOpenArticle} />;
  } else if (currentRoute.startsWith('article-')) {
    const slug = currentRoute.replace('article-', '');
    content = (
      <ArticleDetailPage
        slug={slug}
        onBack={() => navigate('articles')}
        onOpenArticle={handleOpenArticle}
      />
    );
  } else if (currentRoute === 'saved') {
    content = (
      <SavedPage
        onNavigate={navigate}
        onOpenAyah={handleOpenAyah}
        onOpenArticle={handleOpenArticle}
      />
    );
  } else if (currentRoute === 'admin') {
    content = <AdminPage />;
  } else if (
    currentRoute === 'about' ||
    currentRoute === 'contact' ||
    currentRoute === 'privacy' ||
    currentRoute === 'terms' ||
    currentRoute === 'disclaimer'
  ) {
    content = <StaticPages page={currentRoute as 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer'} />;
  } else {
    // Fallback to Home
    content = (
      <HomePage
        onNavigate={navigate}
        onOpenAyah={handleOpenAyah}
        onOpenTopic={handleOpenTopic}
      />
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-islamic-pattern text-stone-800">
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigate}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      <main className="flex-1">
        {content}
      </main>

      <Footer onNavigate={navigate} />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectResult={(route) => navigate(route)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
