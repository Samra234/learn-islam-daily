export interface StoryItem {
  id: string;
  slug: string;
  title: string;
  titleUrdu: string;
  category: 'Stories of the Prophets' | 'Companions (Sahabah)' | "Qur'anic Parables" | 'Authentic Hadith Stories';
  figure: string;
  readTime: string;
  publishedAt: string;
  summary: string;
  summaryUrdu: string;
  content: string;
  urduLesson: string;
  moralLessons: string[];
  sources: string[];
  published: boolean;
  featured?: boolean;
}

export const VERIFIED_15_STORIES: StoryItem[] = [
  {
    id: 'story-prophet-yusuf-patience',
    slug: 'prophet-yusuf-from-the-well-to-the-throne',
    title: 'Prophet Yusuf (AS): From the Dark Well to the Throne of Egypt',
    titleUrdu: 'حضرت یوسف علیہ السلام: اندھیرے کنویں سے مصر کے تخت تک صبر و عفت کا سفر',
    category: 'Stories of the Prophets',
    figure: 'Prophet Yusuf (AS)',
    readTime: '9 min read',
    publishedAt: '2026-10-18',
    summary: 'How betrayal by one’s own brothers, slavery, false imprisonment, and years of waiting became the exact stepping stones Allah used to elevate Prophet Yusuf (AS) and save an entire region from famine.',
    summaryUrdu: 'بھائیوں کے حسد، غلامی، جھوٹے الزام اور سالہا سال کی قید کے باوجود حضرت یوسف علیہ السلام نے صبر، پاکدامنی اور توکل کا دامن نہ چھوڑا، جس کے نتیجے میں اللہ نے انہیں عزت اور اقتدار عطا فرمایا۔',
    content: `
### The Dream of Youth and the Trial of Envy
Surah Yusuf is uniquely described by Allah as *"Ahsan al-Qasas"* — the most beautiful of stories. It begins not in a palace, but with a young boy sharing a profound vision with his father, Prophet Ya'qub (AS): eleven stars, the sun, and the moon prostrating before him. Sensing the danger of sibling jealousy, Ya'qub (AS) gently advised his beloved son to keep the dream private.

Yet envy had already taken root in the hearts of Yusuf’s older brothers. Convinced that their father favored Yusuf and his younger brother Binyamin, they plotted to remove him from sight. Under the pretense of taking him out to play, they cast young Yusuf into the cold, terrifying darkness of a deep well, returning home with a blood-stained shirt and a fabricated story about a wolf.

### Sabrun Jameel: The Dignity of Beautiful Patience
Prophet Ya'qub (AS) saw through their deception immediately, yet he did not descend into rage or curse his sons. Instead, he uttered words that echo across centuries for every grieving parent and heartbroken believer:
> **"So patience is most fitting (Sabrun Jameel). And Allah is the One sought for help against that which you describe."** *(Surah Yusuf 12:18)*

Meanwhile, inside the dark well, Allah inspired calm into the heart of Yusuf (AS). A passing caravan drew him up—not to return him home, but to sell him in the slave markets of Egypt for a trivial handful of coins.

### Integrity Behind Closed Doors
Purchased by Al-Aziz, a high official of Egypt, Yusuf (AS) grew into a man of extraordinary wisdom and physical grace. When the official's wife attempted to seduce him behind locked doors, Yusuf faced a test that breaks ordinary resolve: youth, isolation, status, and intense temptation. Instead of surrendering to desire, he fled toward the door, crying out: **"Ma'adhAllah! (I seek refuge in Allah!)"** *(Surah Yusuf 12:23)*.

Preferring the dungeon over spiritual corruption, Yusuf (AS) declared: **"My Lord, prison is more beloved to me than that to which they invite me"** *(12:33)*. Even when forgotten in prison for several additional years after interpreting the dreams of two inmates, Yusuf never grew bitter. He used his prison cell as a sanctuary of dawah, teaching fellow prisoners about pure monotheism.

### The Miracle of Divine Timing and Mercy
Years later, when the King of Egypt witnessed a troubling dream of seven lean cows devouring seven fat ones, none of the royal advisors could decode it. Suddenly, the former prisoner remembered Yusuf. Summoned before the throne, Yusuf did not even step out of prison until his innocence was publicly cleared and verified—protecting his honor before taking public office.

Appointed custodian of Egypt’s storehouses, Prophet Yusuf guided the kingdom through seven years of harvest and seven years of devastating famine. When his own starving brothers eventually stood before him in desperation, not recognizing the grand minister as the brother they had thrown into a well decades earlier, Yusuf held absolute power to execute revenge. Instead, once he revealed his identity, his response captured the pinnacle of prophetic nobility:
> **"No blame will there be upon you today. May Allah forgive you; and He is the most merciful of the merciful."** *(Surah Yusuf 12:92)*

### Why This Story Matters Today
Every chapter of Yusuf’s life looked like a tragedy while it was unfolding. Yet had he not been thrown into the well, he would never have reached Egypt; had he not entered prison, he would never have met the King's cupbearer; and had he not waited in silence, he would never have been prepared to rescue his family and an entire nation. Never judge Allah's plan mid-story.
    `,
    urduLesson: 'حضرت یوسف علیہ السلام کا قصہ ہمیں سکھاتا ہے کہ بظاہر آنے والی مصیبتیں، اپنوں کی بے وفائی اور طویل انتظار دراصل اللہ کی ایک عظیم تدبیر کا حصہ ہوتے ہیں۔ تنہائی میں گناہ سے بچنا، صبرِ جمیل اختیار کرنا اور طاقت ملنے کے بعد معاف کر دینا ہی حقیقی ایمان کی علامت ہے۔',
    moralLessons: [
      'Every setback—the well, slavery, and prison—was a hidden link in Allah’s chain of elevation.',
      'True Taqwa is tested when doors are locked and no human eye is watching (Ma\'adhAllah).',
      'Sabrun Jameel (beautiful patience) means grieving without complaining against Allah or losing dignity.',
      'True greatness is shown by forgiving those who wronged you when you finally hold power over them.'
    ],
    sources: [
      'Surah Yusuf (Chapter 12, Verses 1–101)',
      'Tafsir Ibn Kathir — Commentary on Surah Yusuf'
    ],
    published: true,
    featured: true
  },
  {
    id: 'story-ashab-al-kahf',
    slug: 'companions-of-the-cave-ashab-al-kahf',
    title: 'The Companions of the Cave (Ashab al-Kahf): Youth Who Protected Their Faith',
    titleUrdu: 'اصحابِ کہف کا واقعہ: ایمان کی حفاظت کے لیے غار میں پناہ لینے والے نوجوان',
    category: "Qur'anic Parables",
    figure: 'Ashab al-Kahf',
    readTime: '8 min read',
    publishedAt: '2026-10-20',
    summary: 'When an entire society forced young believers to bow to idols, a small group of courageous youths walked away from privilege and comfort to preserve pure Tawheed—and Allah safeguarded them for three centuries.',
    summaryUrdu: 'جب ایک ظالم بادشاہ اور معاشرے نے نوجوانوں کو شرک پر مجبور کیا تو چند باہمت نوجوانوں نے اپنا گھر اور آسائشیں چھوڑ کر توحید کی خاطر ایک غار میں پناہ لی، اور اللہ نے تین سو سال سے زائد عرصے تک ان کی حفاظت فرمائی۔',
    content: `
### Courage Against the Crowd
In Surah Al-Kahf—a chapter Muslims are encouraged to recite every Friday as a spiritual shield—Allah narrates the unforgettable account of a small group of young men (*fityah*) living under an oppressive ruler who enforced idol worship across the land.

Unlike passive bystanders who went along with society out of fear or social pressure, these youths stood firm upon pure monotheism. Notice that the Qur'an highlights their age: they were young people surrounded by wealth, status, and worldly comfort, yet they refused to trade their eternal soul for temporary acceptance:
> **"Indeed, they were youths who believed in their Lord, and We increased them in guidance."** *(Surah Al-Kahf 18:13)*

### Leaving Everything for Allah's Sake
Realizing they could no longer practice Islam openly without risking execution or forced apostasy, they made the painful decision to leave behind their homes, families, and city. They had no grand fortress, no army, and no clear survival plan—only a rocky mountain cave and a heartfelt du'a:
> **"Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance."** *(Surah Al-Kahf 18:10)*

### A Three-Century Miracle Inside the Cave
When you take a sincere step toward Allah in vulnerability, Allah handles the impossible details. Inside the darkness of that mountain cave, accompanied only by their loyal guard dog stretching its paws at the threshold, Allah cast a profound, healing sleep upon them.

For **309 lunar years**, Allah turned their bodies gently from right to left so the earth would not decay their skin, guided the rising sun to slant past the cave opening without scorching them, and shielded their sanctuary with an awe-inspiring aura so no intruder dared disturb them.

### Awakening Into a Changed World
When Allah awakened them, they thought they had slept for a single day or part of a day. Hungry, they sent one companion carefully into the city with old silver coins to buy pure food. To his astonishment, the entire civilization had transformed: the tyrannical king was long dead, and the townsfolk now worshipped Allah alone!

Their brief awakening served as a living miracle proving Allah’s absolute power over death, resurrection, and time itself—before Allah peacefully took their souls so they could enter eternal rest.

### Lessons for Modern Youth and Believers
In an age where peer pressure, digital trends, and cultural norms frequently push believers to compromise their prayers, modesty, or faith, Ashab al-Kahf remind us that **one sincere step away from falsehood is enough for Allah to open miracles you could never engineer on your own**.
    `,
    urduLesson: 'اصحابِ کہف کا واقعہ ہر دور کے نوجوانوں کے لیے مشعلِ راہ ہے کہ جب پورا معاشرہ گمراہی میں ڈوبا ہو تب بھی حق پر ڈٹے رہنے والوں کو اللہ تنہا نہیں چھوڑتا۔ اللہ کی رضا کے لیے دنیاوی آسائشیں چھوڑنے والوں کے لیے غیب سے حفاظت کے اسباب پیدا ہو جاتے ہیں۔',
    moralLessons: [
      'True friendship is anchored in shared faith and encouraging one another toward Allah.',
      'Youth is the prime season to stand firm for truth rather than blindly following popular culture.',
      'When you make a sincere du\'a like Surah Al-Kahf 18:10, Allah arranges protection beyond human comprehension.',
      'Even an entire century of oppression passes away, while steadfast faith leaves an eternal legacy.'
    ],
    sources: [
      'Surah Al-Kahf (Chapter 18, Verses 9–26)',
      'Tafsir Al-Sa\'di & Tafsir Ibn Kathir on Surah Al-Kahf'
    ],
    published: true,
    featured: true
  },
  {
    id: 'story-musa-and-khidr',
    slug: 'prophet-musa-and-al-khidr-hidden-wisdom',
    title: 'Prophet Musa (AS) and Al-Khidr: Seeing the Hidden Mercy Behind Painful Events',
    titleUrdu: 'حضرت موسیٰ علیہ السلام اور حضرت خضر کا سفر: بظاہر ناگوار واقعات کے پیچھے چھپی حکمت',
    category: 'Stories of the Prophets',
    figure: 'Prophet Musa (AS) & Al-Khidr',
    readTime: '8 min read',
    publishedAt: '2026-10-22',
    summary: 'Three perplexing events—a damaged boat, a tragic loss, and an unrewarded wall—reveal how Allah’s unseen wisdom protects believers from catastrophes they never even knew existed.',
    summaryUrdu: 'تین بظاہر حیران کن واقعات—کشتی میں سوراخ، ایک بچے کی جان اور بغیر اجرت دیوار کی مرمت—ہمیں سکھاتے ہیں کہ اللہ کے فیصلوں میں وہ حکمتیں پوشیدہ ہوتی ہیں جن تک انسانی نظر نہیں پہنچ سکتی۔',
    content: `
### Humility in Seeking Knowledge
After Prophet Musa (AS) delivered an eloquent sermon to the Children of Israel, someone asked who was the most knowledgeable person on earth. When Musa replied that he knew of no one more knowledgeable than himself, Allah gently corrected him and revealed that at the meeting point of the two seas resided a righteous servant, **Al-Khidr**, possessing unique insights Allah had taught him.

Despite being one of the greatest Messengers in history, Prophet Musa (AS) immediately packed provisions and traveled tirelessly to learn from him—setting an eternal standard of humility for every student of knowledge.

### Three Perplexing Incidents
Al-Khidr agreed to let Musa accompany him on one condition: *"Ask me nothing until I explain it to you myself."* Yet three successive incidents tested Musa's sense of justice to the breaking point:

1. **Damaging the Poor Fishermen's Boat:** After kind boatmen carried them across the water free of charge, Al-Khidr pried loose a plank, damaging the boat. Musa cried out in shock—why harm the livelihood of poor men who had shown them hospitality?
2. **The Loss of a Young Boy:** Further along the road, Al-Khidr took the life of a boy. Overwhelmed by grief and outrage, Musa challenged him firmly.
3. **Rebuilding a Wall for Stingy Townspeople:** Exhausted and hungry, they entered a town whose inhabitants refused to offer them even basic hospitality. Yet Al-Khidr spent his energy repairing a collapsing wall in that very town without asking for a single coin.

### Unveiling the Unseen Wisdom
Before they parted ways, Al-Khidr lifted the veil on the hidden reality (*Al-Ghayb*) behind each event:
- **The Damaged Boat:** Just ahead lay a ruthless king seizing every intact, seaworthy vessel by force. Making a minor defect in the boat saved the poor fishermen’s sole source of income!
- **The Boy:** The boy was destined to grow into severe rebellion and tyranny that would crush the faith of his deeply pious parents. Allah intended to replace him with a child purer in mercy and devotion.
- **The Rebuilt Wall:** Beneath that crumbling wall lay a buried treasure belonging to two helpless orphan boys in the town whose late father had been a righteous man. Had the wall collapsed immediately, greedy townsfolk would have stolen the orphans' inheritance before they grew up.

### Comfort for Our Own Unanswered "Why?"
Human beings see only the back of the tapestry—tangled threads, sharp knots, and sudden losses. Allah sees the complete portrait from above. When a cherished opportunity breaks like that boat, or an expected reward is delayed like that wall, remember Al-Khidr’s lesson: **what feels like a loss today is often Allah shielding you from a tyrant just around the corner**.
    `,
    urduLesson: 'حضرت موسیٰ علیہ السلام اور حضرت خضر کا واقعہ دلوں کو بے پناہ تسلی دیتا ہے کہ جب زندگی میں کوئی نقصان ہو یا کوئی امید ٹوٹ جائے، تو اس کے پیچھے اللہ کی رحمت پوشیدہ ہوتی ہے جو ہمیں کسی بڑے خطرے سے بچا رہی ہوتی ہے۔',
    moralLessons: [
      'No matter how knowledgeable we become, humility before Allah and teachers remains essential.',
      'What appears as damage or loss on the surface is frequently Divine protection from a greater disaster.',
      'A parent’s righteousness can cause Allah to protect their orphaned children decades after their passing.',
      'Wait patiently for clarity before judging Allah’s decree in times of confusion.'
    ],
    sources: [
      'Surah Al-Kahf (Chapter 18, Verses 60–82)',
      'Sahih al-Bukhari 74 & 122 (Narration of Ubayy ibn Ka\'b)'
    ],
    published: true,
    featured: true
  },
  {
    id: 'story-prophet-yunus-whale',
    slug: 'prophet-yunus-in-the-depths-of-darkness',
    title: 'Prophet Yunus (AS): Turning Rock Bottom Into the Turning Point of Mercy',
    titleUrdu: 'حضرت یونس علیہ السلام: مچھلی کے پیٹ کی تاریکیوں میں قبولیتِ دعا کا معجزہ',
    category: 'Stories of the Prophets',
    figure: 'Prophet Yunus (AS)',
    readTime: '7 min read',
    publishedAt: '2026-10-24',
    summary: 'In three layers of pitch-black darkness inside the belly of a whale, a sincere confession of human frailty transformed utter hopelessness into one of the most powerful du\'as ever revealed.',
    summaryUrdu: 'سمندر کی گہرائی، رات کے اندھیرے اور مچھلی کے پیٹ جیسی ناممکن صورتحال میں حضرت یونس علیہ السلام کی عاجزانہ توبہ اور تسبیح نے مایوسی کو نجات اور رحمت میں بدل دیا۔',
    content: `
### Leaving Before Divine Permission
Prophet Yunus (AS) preached patiently to the people of Nineveh, calling them away from idolatry toward the worship of Allah alone. After years of stubborn rejection, feeling frustrated and exhausted by their resistance, Yunus departed the town in anger before receiving explicit Divine command to leave, assuming Allah would not restrict him for doing so.

Ironically, soon after he departed, the people of Nineveh witnessed signs of impending punishment, humbled themselves, wept in sincere repentance, and Allah lifted the punishment from over a hundred thousand souls.

### Three Layers of Darkness
Boarding a heavily loaded ship across the sea, Yunus soon faced a ferocious storm threatening to sink everyone aboard. Following the maritime custom of drawing lots to lighten the vessel, the lot fell repeatedly upon Yunus. Recognizing that this was a test from his Lord, Yunus threw himself into the raging waves—where a colossal whale swallowed him alive without crushing a single bone.

Inside the belly of the whale, plunged beneath the ocean waves in the dead of night, Yunus (AS) found himself trapped in **three impenetrable layers of darkness**: the darkness of night, the darkness of the deep sea, and the darkness inside the whale.

### The Du'a That Penetrated the Deep
No human radar, rescue ship, or earthly authority could hear or locate him. Yet Yunus did not sink into self-pity or blame others. Looking inward with breathtaking honesty, he acknowledged his own error and glorified Allah's perfection:
> **"La ilaha illa Anta, subhanaka, inni kuntu minaz-zalimin."**
> *"There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers."* *(Surah Al-Anbiya 21:87)*

The angels recognized the voice of a devout servant who used to glorify Allah in times of ease. Allah responded immediately—commanding the whale to cast Yunus gently onto a barren shore, growing a protective gourd plant (*yaqtin*) over him to shade his fragile skin and nourish him back to health, before returning him to lead his repentant nation.

### A Universal Promise for Every Distressed Believer
Allah closes the story of Yunus with a timeless guarantee extending far beyond one prophet:
> **"So We responded to him and saved him from the distress. And thus do We save the believers."** *(Surah Al-Anbiya 21:88)*

Whenever debt, grief, anxiety, or guilt traps you in your own "belly of the whale", remember that **one sincere moment of calling out with humility reaches the Throne of Allah faster than light**.
    `,
    urduLesson: 'حضرت یونس علیہ السلام کا واقعہ اس بات کی روشن دلیل ہے کہ کوئی بھی پریشانی اتنی گہری نہیں ہو سکتی جہاں اللہ کی رحمت نہ پہنچ سکے۔ اپنی غلطی کا اعتراف اور اللہ کی پاکی بیان کرنا ہر مشکل سے نکلنے کی کنجی ہے۔',
    moralLessons: [
      'Remembering Allah in seasons of comfort ensures your voice is known in the heavens during crises.',
      'True repentance begins by taking personal responsibility rather than blaming circumstances.',
      'No darkness—emotional, financial, or physical—is beyond Allah’s hearing and rescue.',
      'The Prophet ﷺ confirmed that no Muslim makes the Dua of Yunus in distress except that Allah answers it.'
    ],
    sources: [
      'Surah Al-Anbiya (21:87–88), Surah As-Saffat (37:139–148), Surah Al-Qalam (68:48–50)',
      "Jami' at-Tirmidhi 3505 (Graded Sahih)"
    ],
    published: true
  },
  {
    id: 'story-umar-night-patrol',
    slug: 'umar-ibn-al-khattab-and-the-hungry-mother',
    title: 'Umar ibn al-Khattab (RA): The Caliph Who Carried Flour Through the Night',
    titleUrdu: 'حضرت عمر فاروق رضی اللہ عنہ اور بھوکے بچوں کی ماں کا واقعہ',
    category: 'Companions (Sahabah)',
    figure: 'Umar ibn al-Khattab (RA)',
    readTime: '7 min read',
    publishedAt: '2026-10-25',
    summary: 'How the ruler of a vast empire personally patrolled the streets of Madinah at midnight, discovered a destitute mother boiling pebbles to soothe her crying children, and carried food on his own back.',
    summaryUrdu: 'امیر المومنین حضرت عمر فاروق رضی اللہ عنہ کا رات کی تاریکی میں رعایا کی خبرگیری کرنا، اور ایک بیوہ ماں کے بچوں کی بھوک دیکھ کر خود آٹے کی بوری کاندھے پر اٹھا کر لانا اسلامی عدل و ہمدردی کی بے مثال داستان ہے۔',
    content: `
### Weight of Leadership Before Allah
When Umar ibn al-Khattab (RA) served as the Commander of the Faithful, Islamic lands stretched across vast territories from Persia to Egypt. Yet instead of isolating himself inside guarded marble halls, Umar trembled at the spiritual accountability of leadership, famously saying: *"If a mule were to stumble on the banks of the Euphrates in Iraq, I fear Allah will question Umar on the Day of Judgment why he did not pave the road for it."*

To ensure no silent suffering went unnoticed, Umar frequently walked the unlit alleys of Madinah and its outskirts at night alongside his assistant, Aslam.

### Stones Boiling in Water
On one bitter night outside Madinah, Umar noticed the faint glow of a campfire in the distance. Approaching the tent, he heard the heartbreaking sobs of small children gathered around a boiling pot while their mother stirred it tirelessly.

Approaching respectfully with *As-Salamu Alaikum*, Umar asked why the children were crying. The weary mother, not recognizing the Caliph in the dark, replied bitterly: *"They are crying from hunger. I have placed water and stones inside this pot so they think food is cooking until exhaustion puts them to sleep. Allah will judge between Umar and us on the Day of Resurrection!"*

Umar wept silently. Turning immediately, he hurried back to the public treasury (*Bayt al-Mal*), loaded a heavy sack of flour and a jar of cooking fat, and prepared to hoist the sack onto his own shoulders.

### Who Will Carry My Sins?
When Aslam insisted, *"O Commander of the Faithful, let me carry that burden for you!"*, Umar turned with fierce earnestness and asked a question that still shatters arrogant leadership:
> **"Will you carry my sins for me on the Day of Judgment, Aslam? Because I am the one who will be questioned about them!"**

Walking back through the night under the heavy sack, Umar did not stop at merely dropping off groceries. He knelt down by the campfire, blew on the embers until smoke entered his thick beard, cooked a warm meal with his own hands, and watched joyfully until the little children ate their fill, laughed, and fell into peaceful sleep.

### Justice Woven With Humility
Turning back only after ensuring the family's security, Umar placed them on the regular public stipend the very next morning. True Islamic leadership is never measured by titles or applause—it is measured by **sleepless compassion for those the world overlooks**.
    `,
    urduLesson: 'حضرت عمر رضی اللہ عنہ کا یہ واقعہ حکمرانوں اور عام انسانوں دونوں کے لیے سبق ہے کہ خدمتِ خلق صرف زبانی ہمدردی کا نام نہیں، بلکہ خود آگے بڑھ کر ضرورت مندوں کا بوجھ بانٹنا اور اللہ کے حضور جوابدہی کا احساس دل میں زندہ رکھنا اصل تقویٰ ہے۔',
    moralLessons: [
      'True responsibility means proactively checking on the vulnerable rather than waiting to be asked.',
      'No social rank or title excuses a believer from humble, hands-on acts of service.',
      'Every position of authority—from parenting to public leadership—is an Amanah (trust) questioned by Allah.',
      'A quiet act of mercy in the dark holds immense weight on the Scales of the Hereafter.'
    ],
    sources: [
      'Tarikh al-Tabari & Al-Bidayah wan-Nihayah by Ibn Kathir',
      'Hilyat al-Awliya by Abu Nu\'aym'
    ],
    published: true,
    featured: true
  },
  {
    id: 'story-three-men-in-cave',
    slug: 'the-three-men-trapped-in-the-cave',
    title: 'The Three Men Trapped in a Cave: Saved by Sincere Hidden Deeds',
    titleUrdu: 'غار میں پھنسے تین آدمیوں کا قصہ: خالص نیک اعمال کے وسیلے سے دعا کی قبولیت',
    category: 'Authentic Hadith Stories',
    figure: 'Three Travelers (Sahih al-Bukhari)',
    readTime: '8 min read',
    publishedAt: '2026-10-26',
    summary: 'In an authentic story narrated by the Prophet ﷺ, three travelers trapped behind a massive boulder escaped certain death only by calling upon Allah through three purely sincere deeds done exclusively for His sake.',
    summaryUrdu: 'بخاری و مسلم کی مستند حدیث کے مطابق غار کے دہانے پر بھاری چٹان گرنے کے بعد تین مسافروں نے اپنے وہ خالص نیک اعمال پیش کر کے دعا کی جو صرف اللہ کی رضا کے لیے کیے گئے تھے، اور چٹان ہٹتی چلی گئی۔',
    content: `
### Trapped Without Any Earthly Escape
Prophet Muhammad ﷺ narrated an extraordinary true event from previous nations to teach his Companions how **sincerity (*Ikhlas*)** unlocks impossible doors.

Three travelers walking through rugged terrain took shelter inside a mountain cave to escape a sudden torrential downpour. Suddenly, a massive boulder broke loose from the cliff above and rolled squarely across the cave entrance, sealing them inside in pitch darkness. Not even the combined strength of all three men could budge the stone an inch.

Realizing that no human rescue party knew where they were, they looked at one another and arrived at a profound conclusion: **"Nothing can save you from this boulder except calling upon Allah by the sincerest righteous deeds you have ever performed solely for His sake."**

### Three Secret Deeds Offered to Allah
1. **Devotion to Elderly Parents:** The first man raised his hands and recalled how he never fed his wife or hungry children before serving milk to his elderly parents each evening. Returning late one night to find his parents asleep, he stood silently holding the bowl beside their bed until dawn—refusing to wake them from rest yet refusing to feed his own crying children first out of deep filial honor. *"O Allah, if I did that purely seeking Your Face, relieve us a little from this rock!"* The boulder shifted slightly—though not yet enough to exit.
2. **Fear of Allah Over Forbidden Desire:** The second man confessed that years earlier he had fallen deeply infatuated with his cousin, who refused him until severe poverty forced her to ask him for financial relief. Offering her 120 gold dinars on the condition of intimacy, just as he drew close, she trembled and whispered: *"Fear Allah, and do not break the seal unlawfully!"* Struck by dread of Allah, he stepped back instantly—walking away from both his desire and the 120 gold coins without touching her. *"O Allah, if I restrained myself purely for Your sake, open a way out!"* The boulder rolled further—still too narrow to squeeze through.
3. **Complete Honesty Toward a Laborer:** The third man remembered hiring workers and paying everyone except one laborer who left in haste without taking his wage. Instead of pocketing that unclaimed rice wage, the employer invested it diligently—growing crops, buying cattle, and multiplying the wealth for years. When the impoverished worker finally returned years later expecting nothing, the employer pointed to an entire valley of cattle and shepherds and said: *"All of that belongs to you!"* *"O Allah, if I guarded his wealth purely seeking Your pleasure, remove the rest of this rock!"*

### Complete Deliverance
At the third man's du'a, the massive boulder rolled cleanly aside, and all three men walked out freely beneath the open sky.

### Your Spiritual Emergency Reserve
Keep secret, unposted, purely sincere deeds tucked inside your life—whether honoring your parents quietly, fleeing temptation when nobody would ever find out, or returning someone's financial trust down to the penny. When earthly solutions run out, **sincerity becomes your rescue**.
    `,
    urduLesson: 'یہ نبوی قصہ سکھاتا ہے کہ والدین کی خدمت، تنہائی میں گناہ سے بچنا اور مزدور و امانت کا حق ادا کرنا ایسے خالص اعمال ہیں جو مصیبت کے وقت بند راستے کھول دیتے ہیں۔ اپنے لیے کچھ نیکیاں دنیا کی نظروں سے چھپا کر رکھیں۔',
    moralLessons: [
      'Honoring parents above personal convenience is among the most powerful means of answered Du\'a.',
      'Walking away from a forbidden sin when it is completely within reach earns immense divine protection.',
      'Financial integrity and returning people’s rights brings Barakah and saves a person in crisis.',
      'Build a secret reserve of good deeds done solely for Allah’s Face, not social validation.'
    ],
    sources: [
      'Sahih al-Bukhari 2272 & 3465',
      'Sahih Muslim 2743 (Narrated by Abdullah ibn Umar RA)'
    ],
    published: true,
    featured: true
  },
  {
    id: 'story-salman-al-farsi',
    slug: 'salman-al-farsi-relentless-search-for-truth',
    title: 'Salman al-Farsi (RA): A Lifetime Journey Across Nations in Search of Truth',
    titleUrdu: 'حضرت سلمان فارسی رضی اللہ عنہ: حق کی تلاش میں برسوں کا طویل اور صبر آزما سفر',
    category: 'Companions (Sahabah)',
    figure: 'Salman al-Farsi (RA)',
    readTime: '8 min read',
    publishedAt: '2026-10-27',
    summary: 'Born into Persian nobility, Salman al-Farsi gave up wealth, endured betrayal, and survived slavery across decades because he refused to settle for anything less than authentic guidance.',
    summaryUrdu: 'فارس کے ایک خوشحال خاندان میں پیدا ہونے والے سلمان فارسی نے حق کی تلاش میں گھر بار چھوڑا، غلامی کی سختیاں جھیلیں، اور بالآخر مدینہ منورہ میں رسول اللہ ﷺ کے دستِ مبارک پر اسلام کی دولت پائی۔',
    content: `
### Leaving Comfort for Certainty
Born in the prosperous village of Jayyan near Isfahan in Persia, Salman grew up as the cherished son of a wealthy Zoroastrian magistrate. His father sheltered him closely, appointing him keeper of the sacred fire temple. Yet Salman’s analytical heart remained restless; watching the fire die whenever neglected made him realize that something needing human fuel could never be the Supreme Creator.

Passing a modest Christian church one day, hearing sincere prayers offered to one God stirred his soul deeply. When he asked his father about this faith, his father panicked, chained his own son by the ankles, and locked him inside the house.

### Travelling From Teacher to Teacher
Seizing an opportunity when a caravan passed toward Syria, Salman broke free from his chains and fled his homeland forever, forfeiting wealth, status, and inheritance. For years he studied under devoted ascetic monks across Syria, Mosul, Nisibis, and Amorium. Whenever one dying scholar passed away, Salman asked who remained upon pure scripture, moving relentlessly onward.

His final Christian mentor lay on his deathbed and gave Salman a life-altering prophecy:
> *"My son, I do not know anyone left upon our true path. However, the time has come for a Final Prophet to emerge in the land of date palms between two volcanic plains. He will accept gifts, will never eat charity, and bears the Seal of Prophethood between his shoulders."*

### Betrayal Into Slavery—and Arrival in Madinah
Paying a passing Arab caravan with his remaining possessions to take him to Arabia, Salman was treacherously betrayed, bound, and sold as an enslaved laborer in **Madinah (Yathrib)**—precisely the city of date palms his dying teacher had described!

Years passed in backbreaking labor under harsh date-palm orchards until news echoed through Madinah that a Prophet had arrived from Makkah. Climbing down eagerly from a palm tree, Salman gathered food and quietly approached the Messenger of Allah ﷺ to verify all three signs:

1. Offering food as *Sadaqah* (charity): The Prophet ﷺ instructed his companions to eat, while refraining himself. *(Sign one confirmed!)*
2. Offering food the next day as a *Hadiyyah* (gift): The Prophet ﷺ ate warmly alongside his companions. *(Sign two confirmed!)*
3. Walking behind the Prophet ﷺ during a funeral procession at Al-Baqi': Understanding what Salman sought, the Prophet ﷺ gently let his cloak slip off his shoulder, revealing the Seal of Prophethood.

Overcome by decades of longing finally fulfilled, Salman threw himself forward weeping and kissing the Prophet’s shoulders before embracing Islam.

### "Salman Is One of Us, the Household"
When the Prophet ﷺ helped purchase Salman's freedom, planting hundreds of date palms with his own blessed hands, Salman went on to propose the historic trench (*Khandaq*) strategy that saved Madinah. Because of his unmatched devotion, the Prophet ﷺ honored this Persian seeker above tribal borders: **"Salman is from us, the People of the Household (Ahl al-Bayt)"**.
    `,
    urduLesson: 'حضرت سلمان فارسی کا سفر ہمیں یقین دلاتا ہے کہ جو انسان سچے دل سے ہدایت کی تلاش میں نکلتا ہے، اللہ تعالیٰ غلامی اور آزمائشوں کے راستوں سے گزار کر بھی اسے حق کے ساحل تک ضرور پہنچا دیتا ہے۔',
    moralLessons: [
      'Never stop questioning hollow traditions; seek authentic guidance with honesty and courage.',
      'Difficult detours—even painful betrayals—can carry you directly to your intended destiny.',
      'Islam honors sincerity and piety above race, language, or ancestry.',
      'Genuine thirst for truth makes every sacrifice worthwhile once certainty arrives.'
    ],
    sources: [
      'Musnad Ahmad 23737 (Authentic Narrative of Salman al-Farsi)',
      'Siyar A\'lam al-Nubala by Imam Al-Dhahabi'
    ],
    published: true
  },
  {
    id: 'story-bilal-ibn-rabah',
    slug: 'bilal-ibn-rabah-ahadun-ahad',
    title: 'Bilal ibn Rabah (RA): The Voice That Shook Makkah With "Ahadun, Ahad"',
    titleUrdu: 'حضرت بلال حبشی رضی اللہ عنہ: تپتی ریت پر "احد، احد" کی صدا اور اذانِ اول کا اعزاز',
    category: 'Companions (Sahabah)',
    figure: 'Bilal ibn Rabah (RA)',
    readTime: '7 min read',
    publishedAt: '2026-10-28',
    summary: 'Tortured beneath scorching desert boulders by his cruel master, an enslaved Abyssinian believer transformed one word—Ahad (The One)—into an immortal declaration of spiritual freedom.',
    summaryUrdu: 'مکہ کی جلتی ریت اور سینے پر رکھے بھاری پتھروں کے باوجود حضرت بلال رضی اللہ عنہ کی زبان پر "احد، احد" جاری رہا، جس کے صلے میں اللہ نے انہیں اسلام کے پہلے مؤذن کا ابدی شرف بخشا۔',
    content: `
### Faith Without Earthly Protectors
Among the earliest believers in Makkah, those who belonged to powerful Qurayshi clans enjoyed a measure of tribal protection. Enslaved converts like Bilal ibn Rabah (RA) possessed zero worldly protection, zero wealth, and zero clan backing.

When Bilal’s master, Umayyah ibn Khalaf—one of Islam’s fiercest enemies—discovered his conversion, he resolved to crush Bilal's spirit publicly as a warning to others.

### Scorching Sands and Heavy Stones
At noon, when the Arabian desert sand burned like hot coals, Umayyah ordered Bilal stripped and dragged onto the open plain. A massive rock so heavy it required multiple men to lift was lowered onto Bilal's chest while whips rained down upon him. Umayyah hissed in his ear: *"You will remain like this until you die or reject Muhammad and worship Al-Lat and Al-Uzza!"*

Gasping for air under crushing weight and blistering heat, Bilal could scarcely speak two syllables. Yet from his parched lips rose a defiant, unbroken whisper that echoed higher than the mountains of Makkah:
> **"Ahadun, Ahad... (He is One, He is One)."**

### Ransomed and Elevated to Eternal Honor
Witnessing this brutal scene, Abu Bakr al-Siddiq (RA) approached Umayyah and bought Bilal's freedom on the spot—paying a steep price without hesitation and granting Bilal immediate liberty for the sake of Allah.

Years later, after the migration to Madinah, when the first **Adhan (Call to Prayer)** was instituted, the Prophet Muhammad ﷺ chose Bilal—the former tortured slave who had endured everything for the word *Tawheed*—to ascend and proclaim *"Allahu Akbar"* across Madinah!

And on the historic **Conquest of Makkah**, when idols were cleared from the sacred House, the Prophet ﷺ commanded **Bilal ibn Rabah** to climb atop the roof of the Holy Ka'bah itself—standing directly above the very valley where he had once been dragged in chains—to raise the triumphant call of prayer to the heavens.

### True Honor Belongs Only to Allah
Umar ibn al-Khattab (RA) later paid Bilal the highest tribute imaginable: **"Abu Bakr is our master, and he emancipated our master—meaning Bilal."** Never feel small because of background, wealth, or status; Allah measures greatness purely by resilience in faith.
    `,
    urduLesson: 'حضرت بلال رضی اللہ عنہ کی زندگی ہمیں سکھاتی ہے کہ انسان کی عزت حسب نسب یا دولت سے نہیں بلکہ ایمان کی استقامت سے ہوتی ہے۔ کل تک مکہ کی گلیوں میں ستایا جانے والا غلام، ایمان کی برکت سے خانہ کعبہ کی چھت پر اذان دینے والا بنا۔',
    moralLessons: [
      'A heart anchored in Tawheed cannot be conquered by physical intimidation.',
      'Every hardship endured for Allah’s sake becomes the foundation of unmatched future honor.',
      'Islam dismantled racial and class arrogance by elevating Bilal above tribal aristocrats.',
      'Use your wealth like Abu Bakr (RA) to liberate and uplift struggling believers.'
    ],
    sources: [
      'Sahih al-Bukhari 3755 & Sunan Ibn Majah 151',
      'Al-Sirah al-Nabawiyyah by Ibn Hisham'
    ],
    published: true
  },
  {
    id: 'story-dog-and-forgiven-woman',
    slug: 'mercy-to-a-thirsty-animal-authentic-hadith-story',
    title: 'A Cup of Water in the Desert: How Mercy Toward a Thirsty Animal Earned Jannah',
    titleUrdu: 'پیاسے جانور کو پانی پلانے کا واقعہ: ایک چھوٹی سی نیکی جس نے مغفرت کا پروانہ دلایا',
    category: 'Authentic Hadith Stories',
    figure: 'Narrated by Abu Hurairah (RA)',
    readTime: '6 min read',
    publishedAt: '2026-10-29',
    summary: 'In two complementary authentic narrations from Sahih al-Bukhari and Sahih Muslim, the Prophet ﷺ reveals how simple compassion toward a panting dog earned total Divine forgiveness.',
    summaryUrdu: 'صحیح بخاری اور مسلم کی متفق علیہ حدیث کے مطابق ایک گناہگار عورت نے شدید گرمی میں ایک پیاسے کتے کو کنویں سے اپنے جوتے میں پانی پلایا، تو اللہ نے اس رحمدلی کی قدر کرتے ہوئے اس کے تمام گناہ معاف فرما دیے۔',
    content: `
### When Mercy Moves the Heavens
Too often, people assume that earning Allah’s forgiveness requires superhuman displays of wealth or monumental public projects. In two celebrated narrations recorded in **Sahih al-Bukhari and Sahih Muslim**, the Prophet Muhammad ﷺ shattered that misconception with a moving story from earlier generations.

On a fiercely hot day, a sinful woman—someone whom society had completely written off as hopeless—walked past an old desert well. Beside the stone rim circled a stray dog, its tongue hanging dry in agony, licking the damp mud from sheer dehydration, on the verge of death.

### An Effort Made With Zero Audience
No scholar was watching to praise her. No camera existed to record a viral act of kindness. She possessed no bucket and no rope. Moving quickly out of pure, uncalculating tenderness, she climbed down into the narrow well shaft, removed her leather shoe (*khuff*), filled it with cool water, held it carefully between her teeth as she climbed back up, and poured it gently for the dying animal to drink.

The Prophet ﷺ then declared what transpired in the unseen realm:
> **"So Allah appreciated her deed and forgave all of her sins."** *(Sahih al-Bukhari 3321, Sahih Muslim 2245)*

Shocked by the breadth of Divine compassion, the Companions asked: *"O Messenger of Allah, is there even a reward for us in caring for animals?"*

The Prophet ﷺ replied unequivocally:
> **"In every living, moist-hearted creature there is a reward."** *(Sahih al-Bukhari 2466)*

### A Warning Against Cruelty in Parallel
In the exact same chapter of authentic Hadith, the Prophet ﷺ also warned of the opposite: a outwardly religious woman who locked a harmless cat indoors without food or freedom until it starved—earning Divine wrath despite her apparent outward status.

### Compassion as the Pulse of Faith
This unforgettable Hadith story leaves us with two liberating truths:
1. **Never despair of Allah’s forgiveness:** No past lifestyle disqualifies a person who turns sincerely toward mercy.
2. **Every creature matters:** Feed stray birds, place water bowls out in summer heat, treat pets and livestock gently, and never overlook a seemingly "small" act of empathy.
    `,
    urduLesson: 'اس مستند حدیث سے ہمیں یہ عظیم سبق ملتا ہے کہ اللہ تعالیٰ مخلوق پر رحم کرنے کو بے حد پسند فرماتا ہے۔ کسی کی ظاہری حالت دیکھ کر اسے حقیر مت جانیں، اور جانوروں و کمزور مخلوقات پر رحم کرنے کو اپنی عادت بنائیں۔',
    moralLessons: [
      'Allah values pure sincerity in small deeds more than grand gestures done for applause.',
      'Never judge or write off another person’s eternal destiny based on their past.',
      'Islamic ethics extend compassion to every living animal and part of creation.',
      'Cruelty toward helpless creatures can nullify outward religious appearances.'
    ],
    sources: [
      'Sahih al-Bukhari 2466, 3321, 3467',
      'Sahih Muslim 2244, 2245'
    ],
    published: true
  },
  {
    id: 'story-people-of-the-garden',
    slug: 'owners-of-the-garden-surah-al-qalam',
    title: 'The Owners of the Garden (Surah Al-Qalam): Why Stinginess Destroys Barakah',
    titleUrdu: 'باغ والوں کا عبرت ناک قصہ (سورۃ القلم): بخل اور غرور کس طرح برکت چھین لیتا ہے',
    category: "Qur'anic Parables",
    figure: 'People of the Garden (Yemen)',
    readTime: '7 min read',
    publishedAt: '2026-10-30',
    summary: 'Inheriting a lush, fruitful orchard from their generous father, arrogant sons schemed to harvest everything at dawn so the poor could not receive a single fruit—waking up to ashes.',
    summaryUrdu: 'ایک نیک باپ کے انتقال کے بعد اس کے بیٹوں نے باپ کے اس طریقے کو ترک کرنے کا فیصلہ کیا جس کے تحت وہ غریبوں کو پھل بانٹتے تھے۔ غرور اور بخل کی وجہ سے راتوں رات پورا باغ جل کر راکھ ہو گیا۔',
    content: `
### A Generous Father’s Legacy
In Surah Al-Qalam (Chapter 68), Allah recounts the vivid parable of a flourishing orchard near Sana'a in Yemen. Its original owner was a devout, grateful man who recognized that every blossom and ripe harvest belonged to Allah. Each harvest season, he welcomed widows, orphans, and needy neighbors into the orchard to gather fallen fruit and shared generously from his abundance—and in return, Allah poured astonishing *Barakah* into his land year after year.

### Scheming Behind Closed Doors
After the righteous father passed away, his sons inherited the magnificent garden. Instead of gratitude, greed crept into their hearts. Sitting together, they complained that sharing with the poor reduced their personal profits. Together, they swore a secret oath:
> **"...to pluck its fruit in the early morning, and they made no exception [saying In sha' Allah]."** *(Surah Al-Qalam 68:17–18)*

Their plan was cold and calculated: wake up before sunrise while needy families were still asleep, harvest every single basket behind locked gates, and prevent a single impoverished person from entering.

### Harvested by the Command of Allah First
Notice how the Qur'an highlights two fatal errors in their scheme: forgetting *In sha' Allah* (complete self-reliance devoid of humility) and slamming the door on the poor.

That very night, while the brothers slept soundly dreaming of wealth, a swift affliction from Allah swept across the orchard, reducing lush green rows into scorched, blackened ash (*ka-s-sareem*).

Rising excitedly before dawn, whispering *"Do not let a single poor person enter today!"*, they arrived at the gate—and froze in shock. At first they thought they had lost their way in the dark! Moments later, realizing the terrible truth, the wisest brother reminded them:
> **"Did I not tell you, 'Why do you not exalt Allah?'"** *(Surah Al-Qalam 68:28)*

### Repentance Amid the Ruins
To their credit, instead of blaming Allah or hardening in arrogance, the brothers turned to one another in sincere remorse, confessed their wrongdoing (*"Inna kunna taghin"* — indeed, we were transgressors), and prayed humbly: *"Perhaps our Lord will substitute for us one better than it. Indeed, we are toward our Lord desirous"* *(68:32)*.

### Protecting the Barakah of Your Income
Whenever your salary rises, business grows, or harvest arrives, **never treat charity as a burden that shrinks your wealth**. The portion you share with the needy is the spiritual insurance policy protecting everything you keep.
    `,
    urduLesson: 'باغ والوں کا قصہ ہمیں متنبہ کرتا ہے کہ رزق کی فراوانی پر غرور کرنا اور غریبوں کا حق مارنا نعمتوں کے چھن جانے کا سبب بنتا ہے۔ اگر کبھی غلطی ہو بھی جائے تو اللہ کے سامنے اعترافِ قصور اور توبہ ہی دوبارہ رحمت کا دروازہ کھولتی ہے۔',
    moralLessons: [
      'Always say "In sha\' Allah" and acknowledge that every plan succeeds solely by Allah’s permission.',
      'Sharing with the needy protects and multiplies wealth; hoarding strips away Barakah.',
      'Never let greed dismantle the charitable habits left by righteous parents.',
      'When humbled by sudden loss, immediate self-reflection and Tawbah open the path to something better.'
    ],
    sources: [
      'Surah Al-Qalam (Chapter 68, Verses 17–33)',
      'Tafsir Ibn Kathir on Surah Al-Qalam'
    ],
    published: true
  },
  {
    id: 'story-abu-bakr-cave-thawr',
    slug: 'abu-bakr-as-siddiq-in-cave-thawr',
    title: 'Abu Bakr as-Siddiq (RA) in Cave Thawr: "Do Not Grieve; Allah Is With Us"',
    titleUrdu: 'غارِ ثور میں حضرت ابوبکر صدیق رضی اللہ عنہ کی وفاداری اور الٰہی تسلی',
    category: 'Companions (Sahabah)',
    figure: 'Abu Bakr as-Siddiq (RA)',
    readTime: '7 min read',
    publishedAt: '2026-10-31',
    summary: 'Surrounded inside a narrow desert cave with armed assassins standing literally inches above their heads, the Prophet ﷺ taught humanity the deepest definition of fearless Tawakkul.',
    summaryUrdu: 'ہجرت کی رات غارِ ثور کے دہانے پر دشمنوں کے قدموں کے بیچ حضرت ابوبکر صدیق کی محبت اور نبی کریم ﷺ کا تاریخی جملہ: "غم نہ کرو، بیشک اللہ ہمارے ساتھ ہے"۔',
    content: `
### The Night of the Hijrah
After thirteen years of relentless persecution in Makkah, the Quraysh chieftains finalized a chilling assassination plot: one young warrior from every tribe would strike Prophet Muhammad ﷺ simultaneously so no single family could avenge his blood.

Instructed by Allah to migrate toward Madinah, the Prophet ﷺ chose his lifelong, truest companion—**Abu Bakr as-Siddiq (RA)**—who wept tears of pure joy simply upon being granted the honor of accompanying him.

### Inside Cave Thawr
Instead of heading north toward Madinah immediately, the two companions walked south to the rugged, steep mountain of **Thawr**, slipping into a narrow dark crevice at the summit. Before allowing the Prophet ﷺ to enter, Abu Bakr entered first in the dark, clearing away rocks and plugging every small hole with torn strips of his own garment to protect the Messenger ﷺ from scorpions or vipers.

For three days, Quraysh bounty hunters scoured the desert offering a hundred camels to anyone who captured them. Tracking footprints expertly, the armed search party climbed all the way to the very lip of Cave Thawr.

### Footsteps Inches Away
Peering upward from the darkness inside, Abu Bakr saw the sandals and ankles of the armed assassins standing right outside the cave mouth. Terrified—not for his own life, for he knew his death meant nothing compared to the safety of the Final Messenger—Abu Bakr whispered tremblingly:
> *"O Messenger of Allah! If any one of them merely looks down at his own feet, he will surely see us!"*

In that razor-thin moment between life and death, the Prophet Muhammad ﷺ uttered words immortalized forever inside the Noble Qur'an:
> **"La tahzan, innAllaha ma'ana."**
> *"Do not grieve; indeed, Allah is with us."*
> — *"What do you think of two whose third is Allah?"* *(Surah At-Tawbah 9:40 & Sahih al-Bukhari 3653)*

### Sakeenah Descends
Instantly, Allah sent down profound serenity (*Sakeenah*) upon Abu Bakr’s heart. Blinded by divine protection, the pursuers turned around without glancing downward and descended the mountain empty-handed.

### When Anxiety Whispers, Remember Who Is Third
Whenever you feel outnumbered by problems, financial crises, or silent fears, close your eyes and recall Cave Thawr. **If Allah is with you, no force on earth can overpower you.**
    `,
    urduLesson: 'غارِ ثور کا واقعہ سچی دوستی، جاں نثاری اور توکل علی اللہ کا عظیم درس ہے۔ جب دنیا کے تمام سہارے ختم نظر آئیں اور دشمن سر پر کھڑے ہوں، تب بھی مومن کا دل اس یقین پر مطمئن رہتا ہے کہ اللہ اس کے ساتھ ہے۔',
    moralLessons: [
      'True companionship means prioritizing your loved one’s safety and faith above your own comfort.',
      'Take every sensible precaution (taking a hidden south route), then leave the outcome completely to Allah.',
      'Whenever fear overwhelms you, whisper the Qur\'anic reassurance: "La tahzan, innAllaha ma\'ana."',
      'Divine tranquility (Sakeenah) turns terrifying circumstances into moments of calm faith.'
    ],
    sources: [
      'Surah At-Tawbah (9:40)',
      'Sahih al-Bukhari 3653 & 3905, Sahih Muslim 2381'
    ],
    published: true,
    featured: true
  },
  {
    id: 'story-khadijah-first-revelation',
    slug: 'khadijah-bint-khuwaylid-sanctuary-of-strength',
    title: 'Khadijah (RA) and the First Revelation: How Loving Support Steady Hearts',
    titleUrdu: 'حضرت خدیجہ رضی اللہ عنہا اور وحیِ اول: مشکل وقت میں حوصلہ افزائی اور وفا کا عظیم نمونہ',
    category: 'Companions (Sahabah)',
    figure: 'Khadijah bint Khuwaylid (RA)',
    readTime: '7 min read',
    publishedAt: '2026-11-01',
    summary: 'Trembling after the overwhelming encounter with Angel Jibril in Cave Hira, the Prophet ﷺ turned straight to his wife Khadijah (RA)—whose immediate reassurance became a masterclass in marriage and faith.',
    summaryUrdu: 'غارِ حرا میں پہلی وحی کے نزول کے بعد جب نبی کریم ﷺ لرزتے ہوئے گھر تشریف لائے تو ام المومنین حضرت خدیجہ نے آپ کے اخلاق اور خدمتِ خلق کی گواہی دے کر جس طرح حوصلہ بڑھایا، وہ ہر دور کے میاں بیوی کے لیے مثالی نمونہ ہے۔',
    content: `
### Trembling Return From Mount Hira
Before prophethood began, Muhammad ﷺ frequently withdrew into quiet solitude inside Cave Hira atop Jabal al-Noor, reflecting deeply upon the Creator and mourning the moral decay of Makkan society. During the blessed month of Ramadan, Angel Jibril (AS) appeared, embraced him powerfully, and commanded: **"Iqra! (Read!)"** — revealing the opening five verses of Surah Al-Alaq.

Overwhelmed by the sheer majesty of Divine revelation, the Prophet ﷺ descended the steep rocky mountain with his heart pounding fiercely. Where did he run in the greatest moment of vulnerability in human history? Straight to his home, straight to **Khadijah bint Khuwaylid (RA)**, crying out: **"Cover me! Cover me! (Zammiluni, zammiluni!)"**

### Words That Anchored History
Khadijah (RA) did not panic, question his sanity, or lecture him. Wrapping him gently in warm blankets until the trembling subsided, she listened intently as he feared for his life. Her instant reply stands as one of the greatest pieces of psychological and spiritual wisdom in Islamic heritage:
> **"Never! By Allah, Allah will never disgrace you! Indeed, you uphold ties of kinship, you bear the burdens of the weak, you help the destitute, you honor your guests, and you assist those struck by true calamity!"** *(Sahih al-Bukhari 3)*

Notice her deep insight: she anchored her reassurance in **who Allah is** and **how her husband treated creation**. Goodness toward people invites the protection of the Most Merciful.

### Steadfast Partner Through Siege and Grief
Being the very first human being on earth to embrace Islam, Khadijah (RA) dedicated her entire commercial fortune, high standing, and personal comfort to support the Prophet's mission—even enduring three brutal years of starvation during the Quraysh boycott in *Shi'b Abi Talib* in her sixties.

Years after her passing, Angel Jibril brought a rare, incomparable greeting directly from Allah Himself: **"Give Khadijah glad tidings of a palace in Paradise made of hollowed pearl, wherein there is neither clamor nor fatigue"** *(Sahih al-Bukhari 3820)*—a quiet home honoring the peaceful sanctuary she built for the Messenger ﷺ on earth.
    `,
    urduLesson: 'حضرت خدیجہ رضی اللہ عنہا کی سیرت ہمیں سکھاتی ہے کہ ایک مومن شریکِ حیات مصیبت کے وقت شکایت کرنے کے بجائے ڈھال بن جاتا ہے۔ حسنِ اخلاق، صلہ رحمی اور کمزوروں کی مدد انسان کو اللہ کی حفاظت میں لے آتی ہے۔',
    moralLessons: [
      'A loving, supportive spouse is one of the greatest earthly mercies Allah bestows.',
      'True character—kindness to family, guests, and the poor—testifies for a person during crises.',
      'Be the calm, reassuring voice in your home rather than an amplifier of panic.',
      'Quiet sacrifice in hard seasons builds eternal palaces in Jannah.'
    ],
    sources: [
      'Sahih al-Bukhari 3 & 3820',
      'Sahih Muslim 160 & 2432'
    ],
    published: true
  },
  {
    id: 'story-maryam-al-imran',
    slug: 'maryam-mother-of-isa-devotion-and-trust',
    title: 'Lady Maryam (AS): Provision Under the Dry Palm Tree and Unmatched Devotion',
    titleUrdu: 'حضرت مریم علیہا السلام کا قصہ: سوکھے کھجور کے درخت تلے غیبی رزق اور توکل کا درس',
    category: 'Stories of the Prophets',
    figure: 'Maryam bint Imran (AS)',
    readTime: '7 min read',
    publishedAt: '2026-11-02',
    summary: 'Chosen above the women of all worlds, Maryam (AS) witnessed miraculous out-of-season provision inside the sanctuary—and later learned in intense childbirth pain that effort combined with trust brings Allah’s help.',
    summaryUrdu: 'تمام جہانوں کی عورتوں پر فضیلت پانے والی حضرت مریم کی عبادت گاہ میں بے موسم پھلوں کا اترنا اور پھر شدید تکلیف کے عالم میں کھجور کا تنا ہلانے کا حکم اس بات کا درس ہے کہ اللہ پر توکل کے ساتھ اپنی بساط بھر کوشش ضروری ہے۔',
    content: `
### Dedicated Before Birth
Before Maryam (AS) was even born, her pious mother—the wife of Imran—made a pure vow to dedicate her unborn child exclusively to the service of Masjid al-Aqsa. Though expecting a son, Allah accepted her daughter Maryam with extraordinary grace, placing her under the loving guardianship of Prophet Zakariyya (AS).

Raised inside a quiet prayer chamber (*Mihrab*), Maryam devoted her youth to sincere worship and purity. Whenever Zakariyya entered her sanctuary to check on her, he discovered fresh summer fruits resting beside her in the dead of winter, and winter fruits in the height of summer! Astounded, he asked: *"O Maryam, from where comes this to you?"* Her serene reply revealed a heart wholly anchored in Ar-Razzaq:
> **"It is from Allah. Indeed, Allah provides for whom He wills without account."** *(Surah Ali 'Imran 3:37)*

### Alone Under the Palm Tree
Years later, chosen for the miraculous virgin birth of Prophet Isa (AS), Maryam stepped away from public life into a remote valley as labor pains gripped her violently. Physically exhausted, emotionally terrified of false accusations from her people, and completely alone under a barren, dead date-palm trunk, she cried out in raw human vulnerability: *"Oh, I wish I had died before this and was in oblivion, forgotten!"* *(Surah Maryam 19:23)*.

Notice Allah's tender, deeply practical response to a heartbroken servant:
1. First, He provided a cool spring of fresh water gushing gently at her feet to soothe her thirst.
2. Second, He instructed her to **shake the massive palm trunk toward herself** so ripe, fresh dates would cascade down for nourishment!

### Why Shake a Massive Palm Tree in Labor?
A healthy warrior could barely shake a thick palm trunk, let alone a woman exhausted in childbirth! Why did Allah—who had already sent out-of-season fruit into her chamber without any tree—ask her to move her weak hand?

Because **faith never asks us to sit passively**. Allah sends the miracle when the servant makes the minimal effort within their capacity. Shake the trunk with whatever tiny strength remains in your exhausted hands, and Allah will shower fresh sustenance down upon you.
    `,
    urduLesson: 'حضرت مریم علیہا السلام کے واقعے سے دو روشن اصول ملتے ہیں: اول یہ کہ اللہ کی عبادت و تقویٰ سے غیب سے رزق کے دروازے کھل جاتے ہیں، دوم یہ کہ شدید بے بسی میں بھی اپنی بساط بھر حرکت (اسباب) اختیار کرنا اللہ کی مدد کو کھینچ لاتا ہے۔',
    moralLessons: [
      'A sincere, worshipful life draws unexpected Rizq (provision) from unseen directions.',
      'Even Prophets and chosen saints experience moments of overwhelming human fatigue—never feel ashamed to call out to Allah.',
      'Take whatever small, humble action you can ("shake the trunk"), and trust Allah to provide the impossible result.',
      'Truth and purity are ultimately vindicated by Allah, regardless of slander.'
    ],
    sources: [
      "Surah Ali 'Imran (3:35–47) & Surah Maryam (19:16–34)",
      'Tafsir Ibn Kathir on Surah Maryam'
    ],
    published: true
  },
  {
    id: 'story-prophet-ibrahim-fire',
    slug: 'prophet-ibrahim-coolness-and-peace-in-the-fire',
    title: 'Prophet Ibrahim (AS) and the Blazing Fire: "HasbunAllahu wa Ni\'mal Wakeel"',
    titleUrdu: 'حضرت ابراہیم علیہ السلام اور نمرود کی آگ: حسبنا اللہ ونعم الوکیل کا زندہ معجزہ',
    category: 'Stories of the Prophets',
    figure: 'Prophet Ibrahim (AS)',
    readTime: '7 min read',
    publishedAt: '2026-11-03',
    summary: 'Hurled from a catapult into a raging furnace built to incinerate him, Prophet Ibrahim’s calm utterance transformed scorching flames into a garden of coolness and peace.',
    summaryUrdu: 'جب نمرود نے حضرت ابراہیم علیہ السلام کو منجنیق کے ذریعے دہکتی ہوئی آگ میں پھینکا، تو آپ کی زبان پر جاری کلمۂ توکل کی برکت سے اللہ نے آگ کو ٹھنڈک اور سلامتی کا باغ بنا دیا۔',
    content: `
### Questioning False Gods With Wisdom
From early childhood, Prophet Ibrahim (AS) refused to surrender his intellect to wood and stone idols carved by human hands. After challenging his father and his entire society with calm, piercing logic—asking how mute statues incapable of protecting themselves could ever answer prayers—he was dragged before the tyrannical king Nimrod.

Defeated publicly in open debate when Ibrahim reminded him that Allah brings the sun from the east and challenged him to bring it from the west, Nimrod resorted to the final weapon of tyrants: brute force.

### The Furnace Built for Weeks
Determined to make an unforgettable spectacle, the townspeople spent weeks gathering dry firewood in a vast pit until flames towered so high that birds flying overhead dropped from the heat. So fierce was the blaze that no one could walk close enough to throw Ibrahim in—so they constructed a wooden catapult.

### One Sentence While Suspended in Mid-Air
As Prophet Ibrahim (AS) sat bound upon the catapult, about to be launched straight into certain death, **Angel Jibril (AS)** reportedly approached him in mid-air and asked: *"O Ibrahim, do you have any need?"*

Observe the breathtaking purity of Ibrahim's Tawheed: **"As for from you, no. As for from Allah, yes!"**

And just as the ropes released and he soared toward the roaring inferno, Ibrahim uttered five words that have comforted every terrified believer since:
> **"HasbunAllahu wa ni'mal Wakeel."**
> *"Sufficient for us is Allah, and He is the best Disposer of affairs."* *(Sahih al-Bukhari 4563)*

### Fire Obeys Its Creator
The laws of physics do not rule the universe; Allah rules the laws of physics. Before Ibrahim even touched the flames, the command rang out from above the seven heavens:
> **"O fire, be coolness and safety upon Ibrahim."** *(Surah Al-Anbiya 21:69)*

Classical scholars noted that had Allah only said *"Be coolness"*, the intense cold might have harmed him—so He joined *"coolness"* with *"safety (salaman)"*! Watching in stunned disbelief as the ropes burned cleanly off his wrists while not a single hair on Ibrahim's head was singed, the tyrant’s power crumbled before the majesty of Al-Wakeel.
    `,
    urduLesson: 'حضرت ابراہیم علیہ السلام کا واقعہ اس بات کا اعلان ہے کہ کائنات کے تمام اسباب اور آگ جیسی جلا دینے والی طاقتیں بھی اللہ کے حکم کی پابند ہیں۔ مشکل ترین لمحے میں صرف اللہ کو کافی سمجھنا ہر خوف کو امن میں بدل دیتا ہے۔',
    moralLessons: [
      'Say "HasbunAllahu wa ni\'mal Wakeel" whenever you face overwhelming threats or unjust opposition.',
      'Fire, water, and hardship have zero power to harm you unless Allah permits it.',
      'Stand politely yet firmly for truth even if you stand completely alone against a crowd.',
      'Notice Allah’s exact precision in mercy: "coolness AND safety"—never partial relief, always complete protection.'
    ],
    sources: [
      'Surah Al-Anbiya (21:51–70)',
      'Sahih al-Bukhari 4563 (Narrated by Ibn Abbas RA)'
    ],
    published: true
  },
  {
    id: 'story-umm-sulaym-patience',
    slug: 'umm-sulaym-and-abu-talhah-dignity-in-grief',
    title: 'Umm Sulaym (RA) & Abu Talhah: The Finest Example of Patience in Bereavement',
    titleUrdu: 'حضرت ام سلیم رضی اللہ عنہا کا بے مثال صبر: بیٹے کی وفات پر ایمان افروز استقامت',
    category: 'Companions (Sahabah)',
    figure: 'Umm Sulaym & Abu Talhah (RA)',
    readTime: '6 min read',
    publishedAt: '2026-11-04',
    summary: 'How a mother handled the sudden passing of her beloved little son while her husband was away—delivering one of the wisest, gentlest lessons on trust and loss in Sahih Muslim.',
    summaryUrdu: 'اپنے ننھے بیٹے کے انتقال پر حضرت ام سلیم نے شوہر کے سفر سے واپسی پر جس حوصلے، حکمت اور اللہ کے امانت دار ہونے کی مثال دے کر انہیں صبر کی تلقین کی، اس پر خود نبی کریم ﷺ نے ان کے لیے برکت کی دعا فرمائی۔',
    content: `
### The Unthinkable Loss
In Madinah lived one of the most devout couples among the Ansar: **Abu Talhah (RA)** and **Umm Sulaym (RA)**. Their young son fell critically ill while Abu Talhah was away from home. Despite Umm Sulaym’s tender care and prayers, the child breathed his last in his mother’s arms.

Instead of screaming or shattering the neighborhood with wailing, Umm Sulaym bathed her little boy gently, shrouded him with her own hands, laid him peacefully inside a side room, and quietly instructed the household: *"Do not inform Abu Talhah about his son until I tell him myself."*

### A Parable of the Returned Trust
When Abu Talhah returned home exhausted at night, he naturally asked immediately: *"How is my boy doing?"* Wishing him to break his fast peacefully after a tiring day before facing crushing grief, she replied truthfully with soothing double meaning: *"He is calmer now than he has ever been."* Thinking the fever had broken, Abu Talhah ate dinner gratefully and rested.

Toward the end of the night, Umm Sulaym sat gently beside her husband and posed a timeless question:
> *"O Abu Talhah, tell me: if a family lends a precious treasure to their neighbors for a time, and then the owners come back to reclaim what belongs to them, do the borrowers have any right to refuse returning it?"*
>
> Abu Talhah answered immediately: *"Of course not! It belongs to the owners."*
>
> Softly, Umm Sulaym said: **"Then seek reward from Allah for your son [for Allah has reclaimed His trust]."**

### Blessed by the Prophet ﷺ
Overwhelmed, Abu Talhah went straight to the Prophet Muhammad ﷺ at Fajr to recount what had transpired. Deeply moved by the couple’s extraordinary dignity, the Prophet ﷺ raised his hands and prayed: **"May Allah bless the two of you in your night!"**

Soon after, Allah blessed them with another son, **Abdullah ibn Abi Talhah**, from whose lineage came nine righteous scholars of the Qur'an!

### Everything We Love Is a Temporary Trust
Our children, parents, health, and possessions are precious loans entrusted to us by Allah (*Amanah*). Loving them deeply while recognizing who owns them brings peace when the Owner gently calls them home.
    `,
    urduLesson: 'حضرت ام سلیم کا صبر ہمیں سکھاتا ہے کہ اولاد اور تمام نعمتیں اللہ کی امانت ہیں۔ امانت کے مالک کی طرف واپسی پر واویلا کرنے کے بجائے صبر اور "انا للہ وانا الیہ راجعون" پڑھنے والوں کو اللہ بہترین نعم البدل عطا فرماتا ہے۔',
    moralLessons: [
      'Loved ones and blessings are an Amanah (trust) loaned to us by Allah, not permanent possessions.',
      'Gentle wisdom and emotional composure protect family members during devastating moments.',
      'Patience during bereavement directly attracts Prophetic blessings and future replacements of goodness.',
      'True strength in grief is anchored in the promise of meeting loved ones again in Jannah.'
    ],
    sources: [
      'Sahih Muslim 2144 & Sahih al-Bukhari 1301',
      'Siyar A\'lam al-Nubala (Biography of Umm Sulaym)'
    ],
    published: true
  },
  {
    id: 'story-man-killed-hundred',
    slug: 'the-man-who-repented-after-ninety-nine-sins',
    title: 'Never Too Late to Return: The Story of the Man Who Killed 99 Souls',
    titleUrdu: 'سو قتل کرنے والے شخص کی توبہ: رحمتِ الٰہی کے دروازے کبھی بند نہیں ہوتے',
    category: 'Authentic Hadith Stories',
    figure: 'Narrated by Abu Sa\'id al-Khudri (RA)',
    readTime: '7 min read',
    publishedAt: '2026-11-05',
    summary: 'When a man guilty of ninety-nine murders desperately sought forgiveness, a harsh verdict drove him to despair—until a wise scholar showed him the limitless mercy of Allah and the secret of changing one’s environment.',
    summaryUrdu: 'ننانوے قتل کرنے کے بعد جب ایک شخص سچے دل سے توبہ کا طلبگار ہوا تو ایک عالم نے اسے مایوس کرنے کے بجائے ماحول بدلنے اور نیک لوگوں کی بستی میں ہجرت کرنے کا مشورہ دیا، اور اللہ نے اس کی سچی نیت پر اس کی مغفرت فرما دی۔',
    content: `
### Danger of Knowledge Without Mercy
The Prophet Muhammad ﷺ narrated a gripping story from earlier nations about a man burdened by the heaviest imaginable record of sin: **he had murdered ninety-nine people**.

Awakened suddenly by intense remorse and terror of meeting Allah, he began asking around for the most knowledgeable person on earth so he could discover if any door of repentance remained open. People directed him to a devout monk (*'abid*)—a man full of private worship, yet lacking scholarly understanding of Allah’s mercy.

When the repentant man confessed his ninety-nine crimes and pleaded, *"Is there any repentance for me?"*, the monk recoiled in horror and snapped: **"No!"** Crushed by hopeless despair—believing himself already doomed forever—the man killed the monk as well, completing one hundred.

### Wisdom That Opens Doors of Hope
Yet the restless spark of guilt still burned inside his chest. Refusing to give up, he sought out a true **scholar (*'alim*)** and asked the exact same question: *"I have killed one hundred souls. Is there any chance of Tawbah for me?"*

Notice the scholar’s immediate, illuminating answer:
> **"Yes! And who could ever stand between you and repentance? Leave this corrupt town and travel to such-and-such land, for in it live righteous people who worship Allah; worship Allah alongside them, and never return to your old land, for it is an evil place!"** *(Sahih al-Bukhari 3470, Sahih Muslim 2766)*

### Measured by the Direction of the Heart
Packing immediately, the man set off toward the righteous town. Halfway along the road, death overtook him!

Immediately, the Angels of Mercy and the Angels of Punishment arrived, debating who had the right to claim his soul. The Angels of Punishment argued: *"He never did a single good deed in his entire life!"* The Angels of Mercy replied: *"He came repentant, turning his heart straight toward Allah!"*

Allah sent an angel in human form to adjudicate: **"Measure the distance between the two towns; whichever town he is closer to, he belongs to it."** In his mercy, Allah commanded the good earth to shrink closer and the wicked town to stretch away, so he was found closer to the righteous town by a single handspan—and the Angels of Mercy carried him straight into forgiveness!

### Practical Blueprint for Turning Back
1. **Never let guilt convince you that Allah won’t forgive:** No sin is bigger than *Ar-Rahman*.
2. **Change your environment:** If certain places, apps, or friendships pull you back into sin, walk away toward healthier companions.
3. **Allah judges the direction you are walking:** Even if you stumble mid-journey, dying while facing toward Allah brings boundless mercy.
    `,
    urduLesson: 'یہ حدیث مایوس گناہگاروں کے لیے امید کی سب سے بڑی کرن ہے۔ توبہ کے لیے صرف ندامت کافی نہیں بلکہ برا ماحول اور بری صحبت چھوڑ کر نیک ماحول کی طرف قدم بڑھانا ضروری ہے۔ اللہ بندے کی سمت اور نیت دیکھ کر بخشش فرما دیتا ہے۔',
    moralLessons: [
      'No past sin—no matter how heavy or repetitive—is larger than Allah’s mercy if you repent sincerely.',
      'True Tawbah requires changing toxic environments and seeking upright, supportive companions.',
      'Be careful never to push struggling people away from Allah through harsh, merciless words.',
      'Even dying partway along the journey toward change is honored and rewarded by Allah.'
    ],
    sources: [
      'Sahih al-Bukhari 3470',
      'Sahih Muslim 2766 (Narrated by Abu Sa\'id al-Khudri RA)'
    ],
    published: true,
    featured: true
  },
  {
    id: 'story-luqman-wisdom-son',
    slug: 'wise-luqman-fatherly-counsel-to-his-son',
    title: 'Luqman the Wise: Eternal Blueprint for Raising Faithful, Confident Children',
    titleUrdu: 'حضرت لقمان حکیم کی اپنے بیٹے کو سنہری نصیحتیں: اولاد کی تربیت کا قرآنی منشور',
    category: "Qur'anic Parables",
    figure: 'Luqman al-Hakim',
    readTime: '7 min read',
    publishedAt: '2026-11-06',
    summary: 'In Surah Luqman, Allah immortalizes a loving father’s quiet conversation with his son—blending theology, gratitude, prayer, patience, humility, and etiquette in ten timeless pearls.',
    summaryUrdu: 'سورہ لقمان میں اللہ تعالیٰ نے ایک شفیق باپ کی اپنے بیٹے کو کی گئی نصیحتوں کو قیامت تک کے لیے محفوظ فرما دیا، جن میں توحید، والدین کے احترام، نماز، صبر اور عاجزی کا مکمل نظام موجود ہے۔',
    content: `
### Love Before Instruction
Surah Luqman (Chapter 31) records one of the most tender dialogues in the entire Qur'an: not a king commanding an army, but a father sitting warmly beside his young son. Notice how Luqman opens every key admonition with the affectionate Arabic phrase: **"Ya bunayya!"** (*"O my dear little son!"*). Warmth and connection open the heart before advice ever enters the ear.

### The Core Pillars of Luqman’s Counsel
1. **Pure Monotheism First:** *"O my son, do not associate anything with Allah. Indeed, association [with Him] is great injustice"* *(31:13)*. Anchoring a child’s identity in knowing their Creator gives them unshakable purpose.
2. **Gratitude to Allah and Parents:** Immediately following monotheism, the Qur'an emphasizes honoring parents—especially highlighting the mother who endured weakness upon weakness carrying and nursing her child *(31:14)*.
3. **Consciousness That Nothing Is Hidden:** *"O my son, indeed if a wrong should be the weight of a mustard seed and should be within a rock or in the heavens or in the earth, Allah will bring it forth"* *(31:16)*. Rather than raising children out of fear of people seeing them, teach them that *Al-Lateef* (The Subtle) and *Al-Khabeer* (The All-Aware) sees every seed.
4. **Daily Pillars of Action:** *"Establish prayer, enjoin what is right, forbid what is wrong, and be patient over what befalls you"* *(31:17)*. Notice that patience immediately follows standing up for goodness—because doing the right thing always attracts testing!
5. **Graceful Humility and Social Etiquette:** Luqman concludes not with abstract philosophy, but everyday manners:
   - Do not turn your cheek in arrogance away from people *(31:18)*.
   - Do not walk proudly/boastfully upon the earth.
   - Moderate your pace in walking and lower your voice when speaking *(31:19)*—for gentleness in tone reflects dignity of soul.

### A Curriculum for Every Home
Whether you are a parent raising children in a complex digital world, an older sibling mentoring family, or a young adult refining your own soul, Surah Luqman provides a complete character curriculum in less than seven verses.
    `,
    urduLesson: 'حضرت لقمان کی نصیحتیں والدین کو سکھاتی ہیں کہ بچوں کو ڈانٹ ڈپٹ کے بجائے محبت اور شفقت ("اے میرے پیارے بیٹے") سے عقیدہ، نماز، صبر اور گفتگو کا ادب سکھایا جائے۔',
    moralLessons: [
      'Lead advice with warmth and affection ("Ya bunayya") so guidance touches the heart.',
      'Teach God-consciousness (Muraqabah) so young people stay upright even when alone.',
      'Pair worship (Salah) with active social responsibility, courage, and patience.',
      'Good Islamic manners—humble posture and a gentle voice—are essential parts of faith.'
    ],
    sources: [
      'Surah Luqman (Chapter 31, Verses 12–19)',
      'Tafsir Ibn Kathir & Tafsir Al-Sa\'di'
    ],
    published: true
  },
  {
    id: 'story-hatib-and-umar-mercy',
    slug: 'prophet-muhammad-mercy-toward-hatib-ibn-abi-baltaah',
    title: 'Prophetic Mercy Over Cancel Culture: The Story of Hatib ibn Abi Balta\'ah (RA)',
    titleUrdu: 'غلطی پر درگزر اور حسنِ ظن کی نبوی مثال: حضرت حاطب بن ابی بلتعہ کا واقعہ',
    category: 'Companions (Sahabah)',
    figure: 'Prophet Muhammad ﷺ & Hatib (RA)',
    readTime: '6 min read',
    publishedAt: '2026-11-07',
    summary: 'When a veteran Companion committed a shocking lapse in judgment out of anxiety for his vulnerable family, Prophet Muhammad ﷺ judged him by his sincerity and lifetime of sacrifice rather than canceling him over one mistake.',
    summaryUrdu: 'فتح مکہ سے قبل جب ایک بدری صحابی سے خاندان کی حفاظت کی فکر میں ایک سنگین لغزش سرزد ہوئی، تو نبی کریم ﷺ نے ان کی نیت سنی، ان کی پچھلی خدمات کو یاد رکھا اور کامل درگزر فرمایا۔',
    content: `
### A Shocking Mistake Before the Conquest of Makkah
Days before the Prophet Muhammad ﷺ led ten thousand companions toward Makkah in complete secrecy to avoid bloodshed, one veteran companion—**Hatib ibn Abi Balta'ah (RA)**, a hero who had fought at the Battle of Badr—committed an alarming error. Unlike the Makkan Emigrants whose families had tribal relatives in the city, Hatib was an ally without blood relatives in Makkah to shield his wife and children.

Driven by intense fear for his family’s safety if fighting broke out, Hatib secretly sent a letter via a courier warning the leaders of Makkah of the impending march—hoping they might spare his unprotected relatives out of gratitude.

### Revealed and Investigated With Fairness
Informed by Angel Jibril, the Prophet ﷺ sent Ali (RA) and Zubayr (RA) to intercept the courier and retrieve the letter. Confronted publicly, Hatib did not lie or shift blame. Instead, he spoke with trembling honesty:
> *"O Messenger of Allah! Do not hasten to judge me! By Allah, I believe firmly in Allah and His Messenger; I never apostatized! I merely wanted to earn a favor with them so my unprotected family in Makkah might be safe."*

### Rejecting Harsh Condemnation
Furious at the security breach, Umar ibn al-Khattab (RA) drew his sword and demanded: *"O Messenger of Allah, allow me to strike the neck of this hypocrite!"*

Look at the towering prophetic wisdom of Muhammad ﷺ—a timeless lesson against hasty online "cancel culture" and merciless judgment:
> **"He has spoken the truth! Do not say anything about him except good. Did he not fight at the Battle of Badr? And how do you know—perhaps Allah looked down upon the people of Badr and said: 'Do whatever you wish, for I have already forgiven you!'"** *(Sahih al-Bukhari 3007, Sahih Muslim 2494)*

### Weigh People’s Lifetimes, Not Just One Slip
Hatib’s error was serious, yet the Prophet ﷺ examined **intent**, heard **his explanation**, honored **decades of faithful service**, and protected his dignity. Next time someone you love—or a fellow Muslim—stumbles in weakness, remember Hatib (RA) and lead with fairness and mercy.
    `,
    urduLesson: 'حضرت حاطب رضی اللہ عنہ کا واقعہ ہمیں سکھاتا ہے کہ کسی مومن کی ایک لغزش کی وجہ سے اس کی پوری زندگی کی نیکیوں اور خدمات کو فراموش نہیں کرنا چاہیے۔ بات سننا، نیت کا لحاظ رکھنا اور درگزر کرنا ہی سنتِ نبوی ﷺ ہے۔',
    moralLessons: [
      'Always listen to a person’s explanation before rushing to harsh conclusions or labeling them.',
      'Weigh a believer’s lifelong sincerity and service alongside their human mistakes.',
      'Distinguish clearly between intentional betrayal and an error driven by human anxiety or weakness.',
      'Forgiveness restores people to goodness; merciless condemnation drives hearts away.'
    ],
    sources: [
      'Surah Al-Mumtahanah (60:1)',
      'Sahih al-Bukhari 3007, 4274 & Sahih Muslim 2494'
    ],
    published: true
  }
];
