/* Demo content: fictional stories for layout testing. */
const STORIES = [
  {
    id: "world-1", cat: "world", image: "assets/01.svg", accent: "#0b3d91",
    title_en: "Coastal city floods as storm surge reaches shore",
    title_bn: "সমুদ্রস্তর বাড়লে উপকূলীয় শহরে বন্যা",
    summary_en: "Emergency crews shelter residents after several nights of heavy rain and high tides.",
    summary_bn: "কয়েক রাত ভারী বৃষ্টি ও উচ্চ জলস্তরের পর ইমার্জেন্সি দল বাসিন্দাদের সুরক্ষিত করে।",
    byline_en: "Staff reporter", byline_bn: "সদস্য রিপোর্টার",
    time: "12m ago",
    body_en: [
      "Strong winds and a storm surge pushed water into low-lying streets overnight, forcing the city to open two shelters. Officials said rainfall is expected to ease by midday, though the river is still rising.",
      "Residents were asked to avoid lower districts until the water recedes. Power crews are checking supply lines, and schools in the affected area have been closed for the day."
    ],
    body_bn: [
      "শক্ত হাওয়া ও সমুদ্রস্তর বৃদ্ধির ফলে রাতভর কম উঁচু রাস্তায় পানি ঢুকে দুটি শিবির খোলা হয়েছে। সরকারি কর্মকর্তারা বলেছেন, উঠানে বৃষ্টি গতদিনের শেষাংশে কমতে পারে, তবে নদী এখনো বাড়ছে।",
      "পানি শর্ত হাঁটা পর্যন্ত নিচের এলাকা এড়াতে বলা হয়েছে। বিদ্যুৎ দল কোষ্ট ব্যবস্থা যাচাই করছে, আর প্রভাবিত এলাকার স্কুলগুলো আজ বন্ধ থাকছে।"
    ]
  },
  {
    id: "world-2", cat: "world", image: "assets/02.svg", accent: "#1b4b57",
    title_en: "Border talks resume with fresh confidence in the room",
    title_bn: "সীমার চুক্তি আলোচনা নতুন উষ্ণতায় শুরু",
    summary_en: "Delegations met for the first time in three weeks, with both sides asking for a written agenda.",
    summary_bn: "তিন সপ্তাহ পর প্রথমবার প্রতিনিধিদল মিলেছে; উভয় পক্ষ লিখিত সূচির জন্য চাইছে।",
    byline_en: "Diplomatic correspondent", byline_bn: "ডিপ্লোমাটিক কর্মকর্তা",
    time: "28m ago",
    body_en: [
      "Negotiators agreed to a half-day of sessions before the weekend, focusing on customs and road links. A spokesperson cautioned that a full settlement is still several steps away.",
      "Observers described the tone as calmer than the last round, though no joint statement was signed."
    ],
    body_bn: [
      "আলোচকরা উঠানের আগে আধাদিনের সেশনে সম্মিলিত হয়েছেন, যেখানে কাস্টম ও রাস্তা-সংক্রান্ত বিষয়গুলো কাজে লাগবে। এক স্বাম্ভাব্য বলেছেন, পূর্ণ চুক্তি এখনো অনেক ধাপ দূরে।",
      "পর্যবেক্ষকদের মতে সাম্প্রতিক চক্রের চেয়ে গতিটি শান্ত, তবে কোনো যৌথ বিবৃতি সই হয়নি।"
    ]
  },
  {
    id: "world-3", cat: "world", image: "assets/03.svg", accent: "#6b2b10",
    title_en: "Highlands trail reopens after landslide clearance",
    title_bn: "ভূমির ধস পরিষ্কারের পর হাইল্যান্ডস ট্রেইল খোলা",
    summary_en: "Engineers removed the final unstable slope on the ridge route, which stays busy through the dry season.",
    summary_bn: "ইঞ্জিনিয়াররা পাহাড়ের রুটের সর্বশেষ অস্থির ঢেউ উঠিয়ে নিয়েছেন; শুষ্ক মৌসুমে পথে ভিড় বেশি।",
    byline_en: "Field reporter", byline_bn: "মাঠ রিপোর্টার",
    time: "1h ago",
    body_en: [
      "The section reopened at dawn after crews cleared debris and tested the slope. Local guides say morning traffic should be lighter once weekend visitors arrive.",
      "Officials asked walkers to stay on marked paths, where the ground is still damp from rain."
    ],
    body_bn: [
      "ডেব্রিস সরিয়ে ঢাল পরীক্ষা করার পর ভোরে বিভাগটি পুনরায় খোলা হয়েছে। স্থানীয় গাইডরা বলেন, উইকেন্ড ভিজিটর আসলে সকালে যাত্রা কম হবে।",
      "অফিসিয়ালরা চাইন, যাতে মাটি এখনো ভেজা থাকে, চিহ্নিত পথে থাকার নির্দেশ দিয়েছেন।"
    ]
  },
  {
    id: "business-1", cat: "business", image: "assets/04.svg", accent: "#0d1b2a",
    title_en: "Regional banks post cautious profits as credit costs climb",
    title_bn: "ক্রেডিং খরচ বাড়লে আঞ্চলিক ব্যাংকের মুনাফা সাবধানে",
    summary_en: "Lending demand stayed steady, but higher funding costs squeezed net margins for a second quarter.",
    summary_bn: "ঋণের চাহিদা স্থির থাকলেও ফান্ডিং খরচ বাড়লে দ্বিতীয় জিনিসে নিট মার্জিন কমে যায়।",
    byline_en: "Market desk", byline_bn: "মার্কেট ডেস্ক",
    time: "45m ago",
    body_en: [
      "Three regional banks reported modest earnings, with strong deposit bases offsetting slower loan growth. Analysts said the bigger question is how long deposit rates can stay high.",
      "Shares in the group ended slightly lower after the results, though trading remained active."
    ],
    body_bn: [
      "তিনটি আঞ্চলিক ব্যাংক মোটামুটি আয় জানিয়েছে; ভালো ডিপোজিট বেস ঋণ বৃদ্ধি কম থাকার ফাঁকা জায়গা ঢেকে দিয়েছে। বিশ্লেষকরা বলেছেন বড় প্রশ্ন হলো ডিপোজিটের হার কতক্ষণ উচ্চ থাকবে।",
      "নিটমাত্রার পর গ্রুপের শেয়ার কিছুটা কমে শেষ হয়েছে, তবে বাজারে লেনদেন বেশি ছিল।"
    ]
  },
  {
    id: "business-2", cat: "business", image: "assets/05.svg", accent: "#201a12",
    title_en: "Smart logistics startup raises funding to expand ports",
    title_bn: "স্মার্ট লজিস্টিক স্টার্টআপ বন্দর বড় করতে ফান্ডিং পায়",
    summary_en: "The company plans sensor-equipped containers and shared tracking across three port regions.",
    summary_bn: "কোম্পানি তিন বন্দর এলাকায় সেন্সর-সজ্জিত কনটেইনার ও সাধারণ ট্র্যাকিং চালু করতে চায়।",
    byline_en: "Business desk", byline_bn: "বিজনেস ডেস্ক",
    time: "1h ago",
    body_en: [
      "The round funds a new operations hub and a second warehouse near the central rail terminal. The founders say the goal is shorter delays for small shippers.",
      "Early customers reported fewer missed pickups, though the company has not released revenue figures."
    ],
    body_bn: [
      "এই রাউন্ডে নতুন অপারেশন হাব ও কেন্দ্রীয় রেল স্টেশনের কাছে দ্বিতীয় গোডাওয়ালা গড়ে তোলার জন্য অর্থ পাওয়া গেছে। প্রতিষ্ঠাতারা ছোট শিপারদের সময় কম হওয়ার কথা বলেছেন।",
      "শুরুতের কাস্টমাররা কম পিকআপ মিস করেছেন বলে জানিয়েছে, তবে কোম্পানি আয়ের খাতা প্রকাশ করেনি।"
    ]
  },
  {
    id: "business-3", cat: "business", image: "assets/06.svg", accent: "#1d1410",
    title_en: "Farmers test water-sharing model for dry fields",
    title_bn: "শুকনো জমিতে কৃষকরা পানি-ভাগ করার মডেল পরীক্ষা",
    summary_en: "A community scheme rotates water access every four days across twelve small plots.",
    summary_bn: "একটি সম্প্রদায়-ভিত্তিক পদ্ধতিতে চার দিন পর পর পানির অ্যাক্সেস বদলায়, বারো ছোট জমিতে।",
    byline_en: "Rural reporter", byline_bn: "গ্রামীণ রিপোর্টার",
    time: "2h ago",
    body_en: [
      "Families in three villages share a single pump schedule, with a simple app to log deliveries. Early results suggest less water is lost to runoff.",
      "The model is being watched by neighbouring districts, which are debating whether to adopt a similar rotation."
    ],
    body_bn: [
      "তিনটি গ্রামের পরিবার একটি পাম্পের সময়সূচি ভাগ করে, আর সহজ অ্যাপে ডেলিভারি লেখায়। প্রারম্ভিক ফল বলছে রানওফে কম পানি হারাচ্ছে।",
      "মডেলটি পার্শ্ববর্তী জেলাগুলো দেখছে, যাঁরা একই ধরনের ভাগ করার পদ্ধতি নেওয়ার বিষয়ে আলোচনা করছে।"
    ]
  },
  {
    id: "technology-1", cat: "technology", image: "assets/07.svg", accent: "#101b10",
    title_en: "Small teams ship on-device AI features with fewer servers",
    title_bn: "কম সার্ভারে ছোট দল অন-ডিভাইস এআই ফিচার বাজাচ্ছে",
    summary_en: "Compressed models run on phones, cutting latency and cloud bills for local-language tools.",
    summary_bn: "সংক্ষিপ্ত মডেল ফোনে চলে, ল্যাটেন্সি ও ক্লাউড বিল কমায় স্থানীয় ভাষার টুলে।",
    byline_en: "Technology correspondent", byline_bn: "টেকনোলজি কর্মকর্তা",
    time: "32m ago",
    body_en: [
      "Developers describe a workflow that trains a compact model once and updates it through the app, so devices stay current without a server round trip.",
      "Privacy groups welcomed the shift, while some engineers warned that on-device memory limits vary widely across hardware."
    ],
    body_bn: [
      "ডেভেলপাররা এমন কাজের ধারা বর্ণনা করেছেন, যেখানে একবার ছোট মডেল ট্রেন করে অ্যাপের মাধ্যমে আপডেট করা হয়, ফলে সার্ভার রাউন্ড ট্রিপ ছাড়াই ডিভাইস আপ-টু-ডেট থাকে।",
      "প্রাইভেসি গ্রুপরা পরিবর্তনে স্বাগত জানিয়েছে, কিন্তু কিছু ইঞ্জিনিয়ার সতর্ক করেছেন ডিভাইস ভেদে মেমরি সীমার পার্থক্য বেশি।"
    ]
  },
  {
    id: "technology-2", cat: "technology", image: "assets/08.svg", accent: "#0f1a1f",
    title_en: "Open-source toolkit speeds up warehouse scanners",
    title_bn: "ওপেন-সোর্স টুলবক্স গোডাওয়ালা স্ক্যানার দ্রুত",
    summary_en: "A lightweight driver cuts handshake time, letting small warehouses reuse older hardware.",
    summary_bn: "হালকা ড্রাইভার হ্যান্ডশেক সময় কমায়, ছোট গোডাওয়ালা পুরোনো হার্ডওয়্যার পুনরায় ব্যবহার করতে পারে।",
    byline_en: "Tech desk", byline_bn: "টেক ডেস্ক",
    time: "2h ago",
    body_en: [
      "The project publishes benchmarks from three sites, showing faster queue times when scanners are grouped by aisle.",
      "Maintainers say the next milestone is support for a common export format used by logistics providers."
    ],
    body_bn: [
      "প্রকল্পটি তিন সাইটের বেঞ্চমার্ক প্রকাশ করেছে, যেখানে স্ক্যানারকে আয়ারেন্স অনুযায়ী গ্রুপ করলে কিউ-টাইম কম হয়।",
      "মেইনটেনাররা বলেন পরবর্তী মাইলস্টোন হলো লজিস্টিক সরবরাহকারীদের সাধারণ এক্সপোর্ট ফরম্যাট সাপোর্ট।"
    ]
  },
  {
    id: "technology-3", cat: "technology", image: "assets/09.svg", accent: "#120f1a",
    title_en: "Cybersecurity team warns about a new phishing pattern",
    title_bn: "সাইবার নিরাপত্তা দল নতুন ফিশিং ধারণা সতর্ক",
    summary_en: "Messages mimic a delivery notice and ask recipients to re-enter login details.",
    summary_bn: "বার্তাগুলো ডেলিভারি নোটির নকল, রিসিপিয়েন্টকে লগইন তথ্য দিতে বলে।",
    byline_en: "Security desk", byline_bn: "সিকিউরিটি ডেস্ক",
    time: "3h ago",
    body_en: [
      "The pattern has appeared in several regions in the past day, usually late in the evening when people are on their phones.",
      "The team recommends ignoring unexpected links and checking the sender's domain before entering any credentials."
    ],
    body_bn: [
      "এই ধরনের বার্তা গত এক দিনে একাধিক অঞ্চলে দেখা যায়, সাধারণত রাতের শেষে যখন মানুষ ফোনে থাকে।",
      "টিমের পরামর্শ, অপ্রত্যাশিত লিংক এড়িয়ে চলা এবং কোনো তথ্য দেওয়ার আগে প্রেরকের ডোমেইন যাচাই করা।"
    ]
  },
  {
    id: "politics-1", cat: "politics", image: "assets/10.svg", accent: "#1a1410",
    title_en: "Parliament committee advances budget draft in first reading",
    title_bn: "সংসদ কমিটি বাজেট প্রস্তাব প্রথম পাঠে এগিয়ে নেয়",
    summary_en: "The draft moves to a second debate after amendments to the education line were accepted.",
    summary_bn: "শিক্ষা খাতের সংশোধন গ্রহণের পর প্রস্তাব দ্বিতীয় বিতর্কে যাচ্ছে।",
    byline_en: "Politics desk", byline_bn: "পলিটিক্স ডেস্ক",
    time: "58m ago",
    body_en: [
      "Members of the committee voted narrowly to keep the draft intact, then approved a short list of changes for the second reading.",
      "Opposition members said they will seek a separate hearing on funding for rural clinics."
    ],
    body_bn: [
      "কমিটি সদস্যরা গণনায় কাছাকাছি ভোটে প্রস্তাবটি অক্ষত রাখার সিদ্ধান্ত নিয়েছে, তারপর দ্বিতীয় পাঠের জন্য সংক্ষিপ্ত সংশোধন তালিকা অনুমোদন করেছে।",
      "প্রতিপক্ষ সদস্যরা গ্রামীণ ক্লিনিকের ফান্ডিং নিয়ে আলাদা শুনার জন্য চেয়েছেন বলে জানিয়েছেন।"
    ]
  },
  {
    id: "politics-2", cat: "politics", image: "assets/11.svg", accent: "#221018",
    title_en: "Local votes focus on transport and housing costs",
    title_bn: "স্থানীয় ভোটে পরিবহন ও বাসস্থান খরচ কেন্দ্র",
    summary_en: "Turnout was higher in urban wards where candidates campaigned on rent and bus fares.",
    summary_bn: "রেন্ট ও বাস ভাড়া নিয়ে প্রচারণায় শহরাঞ্চলের ভোটার উপস্থিতি বেশি ছিল।",
    byline_en: "Local affairs", byline_bn: "স্থানীয় বিষয়",
    time: "4h ago",
    body_en: [
      "Campaigners argue the results will shape the next budget cycle, especially for smaller towns with limited transit options.",
      "Officials have promised a public forum before any final vote on the plan."
    ],
    body_bn: [
      "প্রচারকরা বলেন ফল পরবর্তী বাজেট চক্রকে প্রভাবিত করবে, বিশেষ করে যে শহরগুলোতে পরিবহনের সুযোগ সীমিত।",
      "অফিসিয়ালরা পরিকল্পনার চূড়ান্ত ভোটের আগে জনসাধারণের একটি ফোরামের প্রতিশ্রুতি দিয়েছেন।"
    ]
  },
  {
    id: "politics-3", cat: "politics", image: "assets/12.svg", accent: "#0e1a12",
    title_en: "Election officials publish turnout figures at dawn",
    title_bn: "ভোটাধিকার কর্মকর্তা ভোটার শর্তের হিসাব সকালে প্রকাশ",
    summary_en: "Early returns suggest strong participation in districts with extended voting hours.",
    summary_bn: "দীর্ঘ ভোট-কাল থাকা এলাকায় ভোটার উপস্থিতি বেশি দেখা যাচ্ছে বলে প্রাথমিক তথ্য।",
    byline_en: "Election desk", byline_bn: "ইলেকশন ডেস্ক",
    time: "5h ago",
    body_en: [
      "Officials cautioned that early figures can shift as late votes are counted. Verification is expected to take most of the day.",
      "Questions about process were answered at a briefing, with officials pointing to an updated timeline."
    ],
    body_bn: [
      "অফিসিয়ালরা সতর্ক করেছেন, পরে আসা ভোট গণনায় প্রাথমিক হিসাব বদলাতে পারে। যাচাইকাল নির্ধারণে দিনের বেশি অংশ লাগতে পারে।",
      "প্রক্রিয়া নিয়ে প্রশ্নের উত্তর দেওয়া হয়েছে, অফিসিয়ালরা আপডেটেড সময়রেখার ইশারা দিয়েছেন।"
    ]
  }
];

const CATEGORIES = [
  { id: "world", label_en: "World", label_bn: "বিশ্ব" },
  { id: "business", label_en: "Business", label_bn: "ব্যবসা" },
  { id: "technology", label_en: "Technology", label_bn: "প্রযুক্তি" },
  { id: "politics", label_en: "Politics", label_bn: "রাজনীতি" }
];

const BREAKING = [
  { en: "Storm surge hits coastal districts; shelters open", bn: "সমুদ্রস্তর বাড়ছে; শিবির খোলা" },
  { en: "Border talks resume with new agenda", bn: "সীমার আলোচনা নতুন সূচিতে শুরু" },
  { en: "Banks report cautious profits", bn: "ব্যাংক সাবধান মুনাফা জানায়" },
  { en: "Phishing pattern seen in several regions", bn: "কয়েক অঞ্চলে ফিশিং প্যাটার্ন" }
];