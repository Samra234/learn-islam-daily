import React, { useState } from 'react';
import { BookOpen, ShieldCheck, Mail, Heart, CheckCircle2 } from 'lucide-react';

interface StaticPageProps {
  page: 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer';
}

export const StaticPages: React.FC<StaticPageProps> = ({ page }) => {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  if (page === 'about') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase font-bold tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            About Our Mission
          </span>
          <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-stone-900">
            Learn Islam Daily
          </h1>
          <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto">
            "A Daily Reminder for the Heart" — An authentic, peaceful educational sanctuary for Muslims worldwide.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-6 text-stone-700 text-sm sm:text-base leading-relaxed">
          <h2 className="font-cinzel text-xl font-bold text-stone-900">Our Sacred Purpose</h2>
          <p>
            In an era of relentless algorithmic distraction, information overload, and social-media noise, Muslims often yearn for a simple, tranquil sanctuary to reflect upon the Words of Allah and the noble Sunnah of the Prophet Muhammad ﷺ.
          </p>
          <p>
            <strong>Learn Islam Daily</strong> was established to provide a reliable, clean, and mobile-friendly resource where readers can find Qur'an ayahs organized by emotional and practical life topics — such as Trust in Allah (Tawakkul), Patience (Sabr), Anxiety, Gratitude, and Divine Mercy.
          </p>

          <h3 className="font-cinzel text-lg font-bold text-stone-900 pt-4 border-t border-stone-100">
            Our Five Educational Content Pillars
          </h3>
          <ul className="list-disc list-inside space-y-2 text-stone-600 text-xs sm:text-sm pl-2">
            <li>
              <strong>Verified Qur'anic Ayahs & Multi-Translations:</strong> Never altered or fabricated. Every verse includes exact Surah and Ayah citations, comparative English translations (Sahih International, Abdullah Yusuf Ali, Marmaduke Pickthall), classic Urdu translations (Maulana Fateh Muhammad Jalandhri, Taqi Usmani, Maulana Maududi), revelation context, and Classical Tafsir summaries.
            </li>
            <li>
              <strong>Authentic Prophetic Hadiths:</strong> Cited from canonical compilations (Sahih al-Bukhari, Sahih Muslim, Jami' at-Tirmidhi, Sunan Abi Dawud, Sunan an-Nasa'i) with hadith numbers, scholar gradings, Urdu translations, and practical guidance.
            </li>
            <li>
              <strong>Islamic Stories & Prophetic Biographies:</strong> Long-form, thoughtfully structured accounts of the Prophets, the Noble Companions (Sahabah), Qur'anic parables, and authentic Hadith narratives with moral lessons in both English and Urdu.
            </li>
            <li>
              <strong>Educational Articles & Masnoon Duas:</strong> Original, in-depth essays connecting classical Islamic ethics to daily mental peace, worship, family care, and character refinement alongside verified supplications from Hisn al-Muslim.
            </li>
            <li>
              <strong>Distinct Classification:</strong> We maintain clear scholarly boundaries separating pure scripture (Qur'an), verified narrations (Hadith), classical exegesis (Tafsir), and contemporary moral reflection (Tadabbur).
            </li>
          </ul>
        </div>
      </div>
    );
  }

  if (page === 'contact') {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase font-bold tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Get in Touch
          </span>
          <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-stone-900">
            Contact & Editorial Feedback
          </h1>
          <p className="text-stone-600 text-sm max-w-md mx-auto">
            Have a question, suggestion, or noticed a typographical correction? We welcome your heartfelt correspondence.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm">
          {contactSubmitted ? (
            <div className="text-center py-10 space-y-3 animate-in fade-in">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="font-cinzel text-xl font-bold text-stone-900">Message Received</h2>
              <p className="text-stone-600 text-xs sm:text-sm max-w-md mx-auto">
                JazakAllahu Khayran for contacting Learn Islam Daily. Our editorial team will review your note shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-hidden focus:border-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-hidden focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Subject *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Typo correction in Surah Ash-Sharh"
                  value={contactForm.subject}
                  onChange={e => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-hidden focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={contactForm.message}
                  onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-hidden focus:border-emerald-700"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm transition active:scale-95"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  if (page === 'privacy') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <h1 className="font-cinzel text-3xl font-bold text-stone-900">Privacy Policy</h1>
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-4 text-stone-700 text-xs sm:text-sm leading-relaxed">
          <p><strong>Last Updated: November 2026</strong></p>
          <p>
            At <strong>Learn Islam Daily</strong> (accessible from <span className="font-medium">https://learnislamdaily.netlify.app</span>), one of our main priorities is the privacy of our visitors. This Privacy Policy document outlines the types of information that may be collected or recorded by Learn Islam Daily and how we use it.
          </p>

          <h2 className="font-bold text-stone-900 text-base pt-2">No Account Registration Required</h2>
          <p>
            Learn Islam Daily is completely open to read and study without creating user accounts, passwords, or logins. We do not collect or store personal user account profiles, and we never sell, rent, or trade visitor information to third parties.
          </p>

          <h2 className="font-bold text-stone-900 text-base pt-2">Browser Local Storage (Bookmarks & Language Preferences)</h2>
          <p>
            Your saved bookmarks (Qur'an Ayahs, Hadiths, Duas, Stories, and Articles), language preference (English or Urdu), and local reading history are stored strictly inside your own web browser's private <code>localStorage</code>. This information remains on your device and can be cleared anytime via your browser settings.
          </p>

          <h2 className="font-bold text-stone-900 text-base pt-2">Google AdSense & Third-Party Advertising Cookies</h2>
          <p>
            We use Google AdSense to help keep Learn Islam Daily free and accessible worldwide. Google, as a third-party vendor, uses cookies (including the DoubleClick DART cookie) to serve ads based on a visitor's prior visits to our website or other websites on the internet.
          </p>
          <p>
            Users may opt out of personalized advertising by visiting{' '}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-800 underline font-medium"
            >
              Google Ads Settings
            </a>{' '}
            or learn more about how Google manages data in its advertising products by reviewing Google's Privacy &amp; Terms. Third-party ad servers or ad networks may also use technologies like cookies or web beacons to measure advertising effectiveness; Learn Islam Daily has no direct control over cookies placed by third-party advertisers.
          </p>

          <h2 className="font-bold text-stone-900 text-base pt-2">Contact Information Inquiries</h2>
          <p>
            If you voluntarily submit editorial feedback through our Contact page, any name or email entered is used solely to review and respond to your inquiry. If you have questions about this Privacy Policy, please reach out via our Contact page.
          </p>
        </div>
      </div>
    );
  }

  if (page === 'terms') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <h1 className="font-cinzel text-3xl font-bold text-stone-900">Terms and Conditions</h1>
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-4 text-stone-700 text-xs sm:text-sm leading-relaxed">
          <p><strong>Last Updated: September 2026</strong></p>
          <p>
            By accessing and reading content on Learn Islam Daily, you agree to abide by these terms of use.
          </p>
          <h2 className="font-bold text-stone-900 text-base pt-2">Educational Purpose</h2>
          <p>
            All content on Learn Islam Daily is offered strictly for personal, non-commercial spiritual enrichment and Islamic education. You are welcome and encouraged to share our social cards and verses for beneficial da'wah and non-commercial educational purposes with proper attribution.
          </p>
        </div>
      </div>
    );
  }

  // Disclaimer
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="font-cinzel text-3xl font-bold text-stone-900">Religious & Editorial Disclaimer</h1>
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-4 text-stone-700 text-xs sm:text-sm leading-relaxed">
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 font-medium">
          Important: Learn Islam Daily is an educational reflection platform, not a council of Islamic jurisprudence or a source of legal fatwa.
        </div>
        <h2 className="font-bold text-stone-900 text-base pt-2">Scholarly Consultation</h2>
        <p>
          While every care is taken to verify Qur'anic Arabic script, verified translations, and authenticated hadiths against primary sources, the articles, summaries, and motivational thoughts published on this site do not constitute binding theological or legal rulings.
        </p>
        <p>
          For complicated personal marital disputes, inheritance calculations, legal quandaries, or complex jurisprudential rulings, users are urged to consult reliable, qualified scholars and Islamic institutions in their local communities.
        </p>
      </div>
    </div>
  );
};
