import type { Language, PageId, ToolId } from '../utils/aiPrompts';

export interface NavItem {
  id: PageId;
  label: Record<Language, string>;
  shortLabel: Record<Language, string>;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: { en: 'Home', hi: 'होम' },
    shortLabel: { en: 'Home', hi: 'होम' },
  },
  {
    id: 'business-ideas',
    label: { en: 'Business Ideas', hi: 'बिज़नेस आइडियाज़' },
    shortLabel: { en: 'Ideas', hi: 'आइडियाज़' },
  },
  {
    id: 'marketing-assistant',
    label: { en: 'Marketing Assistant', hi: 'मार्केटिंग असिस्टेंट' },
    shortLabel: { en: 'Marketing', hi: 'मार्केटिंग' },
  },
  {
    id: 'customer-support',
    label: { en: 'Customer Support', hi: 'कस्टमर सपोर्ट' },
    shortLabel: { en: 'Support', hi: 'सपोर्ट' },
  },
  {
    id: 'product-description',
    label: { en: 'Product Descriptions', hi: 'प्रोडक्ट विवरण' },
    shortLabel: { en: 'Descriptions', hi: 'विवरण' },
  },
  {
    id: 'business-planner',
    label: { en: 'Business Planner', hi: 'बिज़नेस प्लानर' },
    shortLabel: { en: 'Planner', hi: 'प्लानर' },
  },
  {
    id: 'about',
    label: { en: 'About Us', hi: 'हमारे बारे में' },
    shortLabel: { en: 'About', hi: 'परिचय' },
  },
  {
    id: 'contact',
    label: { en: 'Contact', hi: 'संपर्क' },
    shortLabel: { en: 'Contact', hi: 'संपर्क' },
  },
];

export interface ToolFieldConfig {
  key: string;
  type: 'text' | 'textarea' | 'select';
  label: Record<Language, string>;
  placeholder: Record<Language, string>;
  options?: { value: string; label: Record<Language, string> }[];
}

export interface ToolSamplePreset {
  label: Record<Language, string>;
  values: Record<string, string>;
}

export interface ToolPageConfig {
  id: ToolId;
  number: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  ctaLabel: Record<Language, string>;
  highlights: Record<Language, string[]>;
  fields: ToolFieldConfig[];
  samples: ToolSamplePreset[];
}

export const TOOL_CONFIGS: Record<ToolId, ToolPageConfig> = {
  'business-ideas': {
    id: 'business-ideas',
    number: '01',
    title: {
      en: 'Business Ideas',
      hi: 'बिज़नेस आइडियाज़',
    },
    subtitle: {
      en: 'Beginner, Low-Budget & Online Ventures',
      hi: 'शुरुआती, कम बजट और ऑनलाइन बिज़नेस विचार',
    },
    description: {
      en: 'Discover practical startup concepts tailored to your skills, ₹0 to low starting budget, and whether you want to work online or locally.',
      hi: 'अपने कौशल, ₹0 या कम बजट और ऑनलाइन या लोकल काम के अनुसार व्यावहारिक बिज़नेस आइडियाज़ प्राप्त करें।',
    },
    ctaLabel: {
      en: 'Generate Business Ideas',
      hi: 'बिज़नेस आइडियाज़ बनाएँ',
    },
    highlights: {
      en: [
        'Beginner-friendly side businesses for college students',
        'Low-budget home & local business models under ₹5,000',
        'Zero-inventory online & digital service ideas',
      ],
      hi: [
        'छात्रों और शुरुआती लोगों के लिए आसान बिज़नेस मॉडल',
        '₹5,000 से कम बजट में घर या लोकल बिज़नेस विचार',
        'बिना स्टॉक के ऑनलाइन और डिजिटल सेवा आइडियाज़',
      ],
    },
    fields: [
      {
        key: 'focusCategory',
        type: 'select',
        label: { en: 'Business Category Focus', hi: 'बिज़नेस श्रेणी चुनें' },
        placeholder: { en: 'Select category', hi: 'श्रेणी चुनें' },
        options: [
          { value: 'Beginner Friendly', label: { en: 'Beginner Friendly', hi: 'शुरुआती (Beginner)' } },
          { value: 'Low-Budget Startup', label: { en: 'Low-Budget Startup', hi: 'कम बजट बिज़नेस' } },
          { value: 'Online Business', label: { en: 'Online Business', hi: 'ऑनलाइन बिज़नेस' } },
          { value: 'Student Side Hustle', label: { en: 'Student Side Hustle', hi: 'छात्रों के लिए साइड बिज़नेस' } },
        ],
      },
      {
        key: 'budget',
        type: 'select',
        label: { en: 'Starting Budget (INR)', hi: 'शुरुआती बजट (₹)' },
        placeholder: { en: 'Select budget', hi: 'बजट चुनें' },
        options: [
          { value: '₹0 (Free / Skill-based)', label: { en: '₹0 (Skill-based only)', hi: '₹0 (केवल कौशल आधारित)' } },
          { value: 'Under ₹2,000', label: { en: 'Under ₹2,000', hi: '₹2,000 से कम' } },
          { value: '₹2,000 - ₹10,000', label: { en: '₹2,000 - ₹10,000', hi: '₹2,000 - ₹10,000' } },
          { value: '₹10,000 - ₹25,000', label: { en: '₹10,000 - ₹25,000', hi: '₹10,000 - ₹25,000' } },
        ],
      },
      {
        key: 'mode',
        type: 'select',
        label: { en: 'Work Mode', hi: 'काम का तरीका' },
        placeholder: { en: 'Select mode', hi: 'तरीका चुनें' },
        options: [
          { value: 'Online from Smartphone', label: { en: 'Online from Smartphone', hi: 'स्मार्टफोन से ऑनलाइन' } },
          { value: 'Home-based Local', label: { en: 'Home-based Local', hi: 'घर से लोकल सेवा' } },
          { value: 'Hybrid (Online + Local)', label: { en: 'Hybrid (Online + Local)', hi: 'ऑनलाइन + लोकल दोनों' } },
        ],
      },
      {
        key: 'skillsOrInterest',
        type: 'textarea',
        label: { en: 'Your Skills, Interests or Local Market', hi: 'आपका कौशल, रुचि या लोकल बाज़ार' },
        placeholder: {
          en: 'Example: Graphic design on Canva, homemade snacks, college notes, mobile repair...',
          hi: 'उदाहरण: कैनवा डिज़ाइन, घर का बना नाश्ता, कॉलेज नोट्स, सोशल मीडिया...',
        },
      },
    ],
    samples: [
      {
        label: { en: 'Student Zero-Budget', hi: 'छात्र ₹0 बजट' },
        values: {
          focusCategory: 'Student Side Hustle',
          budget: '₹0 (Free / Skill-based)',
          mode: 'Online from Smartphone',
          skillsOrInterest: 'Creating Instagram reels, WhatsApp catalog setup, and basic Hindi-English typing for local shops',
        },
      },
      {
        label: { en: 'Home Tiffin & Snacks', hi: 'होम टिफिन और स्नैक्स' },
        values: {
          focusCategory: 'Low-Budget Startup',
          budget: '₹2,000 - ₹10,000',
          mode: 'Home-based Local',
          skillsOrInterest: 'Healthy homemade lunch tiffins and evening snacks near college hostels',
        },
      },
    ],
  },
  'marketing-assistant': {
    id: 'marketing-assistant',
    number: '02',
    title: {
      en: 'Marketing Assistant',
      hi: 'मार्केटिंग असिस्टेंट',
    },
    subtitle: {
      en: 'Strategies, Social Content, Captions & Ad Ideas',
      hi: 'मार्केटिंग रणनीति, सोशल मीडिया पोस्ट, कैप्शन और विज्ञापन आइडिया',
    },
    description: {
      en: 'Create practical promotion plans, engaging Instagram and WhatsApp captions, and ₹0 organic advertising ideas.',
      hi: 'अपने बिज़नेस के लिए प्रचार रणनीति, इंस्टाग्राम/व्हाट्सऐप कैप्शन और मुफ्त विज्ञापन आइडिया तैयार करें।',
    },
    ctaLabel: {
      en: 'Create Marketing Content',
      hi: 'मार्केटिंग प्लान बनाएँ',
    },
    highlights: {
      en: [
        'Actionable organic growth strategies with zero ad spend',
        'Ready-to-copy social media captions and hooks',
        'Creative local and online promotion ideas',
      ],
      hi: [
        'बिना पैसे खर्च किए ऑर्गेनिक ग्रोथ रणनीति',
        'सीधे कॉपी करने योग्य सोशल मीडिया कैप्शन',
        'लोकल और ऑनलाइन प्रमोशन के नए तरीके',
      ],
    },
    fields: [
      {
        key: 'businessNameOrNiche',
        type: 'text',
        label: { en: 'Business Name or Niche', hi: 'बिज़नेस का नाम या प्रकार' },
        placeholder: {
          en: 'Example: Handmade soy candles, Local coaching center, Clothing boutique',
          hi: 'उदाहरण: होममेड अचार, कोचिंग सेंटर, कपड़ों की दुकान',
        },
      },
      {
        key: 'channel',
        type: 'select',
        label: { en: 'Primary Platform', hi: 'मुख्य प्लेटफॉर्म' },
        placeholder: { en: 'Select platform', hi: 'प्लेटफॉर्म चुनें' },
        options: [
          { value: 'Instagram & Reels', label: { en: 'Instagram & Reels', hi: 'इंस्टाग्राम और रील्स' } },
          { value: 'WhatsApp Business', label: { en: 'WhatsApp Business', hi: 'व्हाट्सऐप बिज़नेस' } },
          { value: 'YouTube Shorts', label: { en: 'YouTube Shorts', hi: 'यूट्यूब शॉर्ट्स' } },
          { value: 'Local Word-of-Mouth & Google Business', label: { en: 'Local & Google Business Profile', hi: 'लोकल और गूगल बिज़नेस प्रोफाइल' } },
        ],
      },
      {
        key: 'tone',
        type: 'select',
        label: { en: 'Brand Voice', hi: 'लेखन शैली' },
        placeholder: { en: 'Select tone', hi: 'शैली चुनें' },
        options: [
          { value: 'Friendly & Relatable', label: { en: 'Friendly & Relatable', hi: 'सरल और मिलनसार' } },
          { value: 'Professional & Trustworthy', label: { en: 'Professional & Trustworthy', hi: 'प्रोफेशनल और भरोसेमंद' } },
          { value: 'Festive & Urgent Offer', label: { en: 'Festive & Offer-focused', hi: 'त्योहार और ऑफर केंद्रित' } },
        ],
      },
      {
        key: 'goal',
        type: 'textarea',
        label: { en: 'Campaign Goal or Offer', hi: 'प्रचार का उद्देश्य या ऑफर' },
        placeholder: {
          en: 'Example: Attract first 20 local customers for our weekend bakery box with free delivery nearby',
          hi: 'उदाहरण: नज़दीकी ग्राहकों को मुफ्त डिलीवरी के साथ पहले 20 ऑर्डर पाना',
        },
      },
    ],
    samples: [
      {
        label: { en: 'WhatsApp Boutique Launch', hi: 'व्हाट्सऐप बुटीक लॉन्च' },
        values: {
          businessNameOrNiche: 'Handcrafted Cotton Kurtis Store',
          channel: 'WhatsApp Business',
          tone: 'Friendly & Relatable',
          goal: 'Introduce new summer collection to neighborhood customers with free home trial within 3 km',
        },
      },
      {
        label: { en: 'Coaching Center Reels', hi: 'कोचिंग सेंटर रील्स' },
        values: {
          businessNameOrNiche: 'Spoken English & Interview Prep Classes',
          channel: 'Instagram & Reels',
          tone: 'Professional & Trustworthy',
          goal: 'Invite college students to join a free Sunday demo workshop',
        },
      },
    ],
  },
  'customer-support': {
    id: 'customer-support',
    number: '03',
    title: {
      en: 'Customer Support',
      hi: 'कस्टमर सपोर्ट',
    },
    subtitle: {
      en: 'Customer Replies, Complaint Responses & Templates',
      hi: 'ग्राहक उत्तर, शिकायत समाधान और रेडी-टू-यूज़ टेम्पलेट्स',
    },
    description: {
      en: 'Draft calm, respectful replies to orders, delays, refunds, and inquiries—or copy verified support templates below.',
      hi: 'ऑर्डर, देरी, रिफंड और पूछताछ के लिए विनम्र उत्तर लिखें या नीचे दिए गए तैयार टेम्पलेट कॉपी करें।',
    },
    ctaLabel: {
      en: 'Generate Support Reply',
      hi: 'ग्राहक उत्तर बनाएँ',
    },
    highlights: {
      en: [
        'Polite replies for delayed deliveries and complaints',
        'Short WhatsApp & SMS versions ready to paste',
        'Included static support template library for instant use',
      ],
      hi: [
        'देरी और शिकायतों के लिए शांत और प्रोफेशनल जवाब',
        'व्हाट्सऐप और एसएमएस के लिए छोटे और स्पष्ट संदेश',
        'तुरंत उपयोग करने के लिए तैयार टेम्पलेट लाइब्रेरी',
      ],
    },
    fields: [
      {
        key: 'scenario',
        type: 'select',
        label: { en: 'Support Scenario', hi: 'सपोर्ट स्थिति' },
        placeholder: { en: 'Select scenario', hi: 'स्थिति चुनें' },
        options: [
          { value: 'Order Delay Complaint', label: { en: 'Order Delay Complaint', hi: 'ऑर्डर में देरी की शिकायत' } },
          { value: 'Damaged Item / Replacement Request', label: { en: 'Damaged Item / Replacement', hi: 'खराब सामान / रिप्लेसमेंट' } },
          { value: 'Price & Delivery Inquiry', label: { en: 'Price & Delivery Inquiry', hi: 'कीमत और डिलीवरी की पूछताछ' } },
          { value: 'Refund Status Follow-up', label: { en: 'Refund Status Follow-up', hi: 'रिफंड स्थिति की जानकारी' } },
        ],
      },
      {
        key: 'tone',
        type: 'select',
        label: { en: 'Reply Tone', hi: 'जवाब का लहजा' },
        placeholder: { en: 'Select tone', hi: 'लहजा चुनें' },
        options: [
          { value: 'Polite & Empathetic', label: { en: 'Polite & Empathetic', hi: 'विनम्र और सहानुभूतिपूर्ण' } },
          { value: 'Short & Direct (WhatsApp)', label: { en: 'Short & Direct (WhatsApp)', hi: 'संक्षिप्त और स्पष्ट (WhatsApp)' } },
          { value: 'Formal Email Support', label: { en: 'Formal Email Support', hi: 'औपचारिक ईमेल शैली' } },
        ],
      },
      {
        key: 'customerMessage',
        type: 'textarea',
        label: { en: 'Customer Message or Issue Details', hi: 'ग्राहक का संदेश या समस्या का विवरण' },
        placeholder: {
          en: 'Paste what the customer asked or complained about, plus any real detail like new delivery date...',
          hi: 'ग्राहक का संदेश या समस्या लिखें, जैसे: ऑर्डर 2 दिन लेट है, नया समय कल शाम तक है...',
        },
      },
    ],
    samples: [
      {
        label: { en: 'Delayed Courier Reply', hi: 'डिलीवरी देरी जवाब' },
        values: {
          scenario: 'Order Delay Complaint',
          tone: 'Polite & Empathetic',
          customerMessage: 'Customer ordered gift hamper 4 days ago, courier delayed due to heavy rain, expected delivery is tomorrow afternoon.',
        },
      },
      {
        label: { en: 'Bulk Order Inquiry', hi: 'बल्क ऑर्डर पूछताछ' },
        values: {
          scenario: 'Price & Delivery Inquiry',
          tone: 'Short & Direct (WhatsApp)',
          customerMessage: 'Customer wants to know price and dispatch time for 30 customized notebooks for a college event.',
        },
      },
    ],
  },
  'product-description': {
    id: 'product-description',
    number: '04',
    title: {
      en: 'Product Description Generator',
      hi: 'प्रोडक्ट डिस्क्रिप्शन जनरेटर',
    },
    subtitle: {
      en: 'Product Titles, Descriptions, Features & Benefits',
      hi: 'प्रोडक्ट टाइटल, विवरण, विशेषताएँ और लाभ',
    },
    description: {
      en: 'Turn rough product notes into clear titles, scannable bullet features, and customer-focused benefits for WhatsApp catalogs or online stores.',
      hi: 'अपने प्रोडक्ट की सामान्य जानकारी को आकर्षक टाइटल, स्पष्ट विशेषताओं और ग्राहक लाभों में बदलें।',
    },
    ctaLabel: {
      en: 'Generate Product Copy',
      hi: 'प्रोडक्ट विवरण बनाएँ',
    },
    highlights: {
      en: [
        'Multiple searchable product title options',
        'Clear distinction between technical features and real benefits',
        'Clean formatting for WhatsApp Catalog, Meesho, Amazon, or Shopify',
      ],
      hi: [
        'खोजने योग्य 3 अलग-अलग प्रोडक्ट टाइटल विकल्प',
        'प्रोडक्ट के फीचर्स और ग्राहक के फायदों का स्पष्ट विवरण',
        'व्हाट्सऐप कैटलॉग और ऑनलाइन स्टोर के लिए तैयार फॉर्मेट',
      ],
    },
    fields: [
      {
        key: 'productName',
        type: 'text',
        label: { en: 'Product Name', hi: 'प्रोडक्ट का नाम' },
        placeholder: {
          en: 'Example: Cold-Pressed Mustard Oil 1L Glass Bottle',
          hi: 'उदाहरण: शुद्ध सरसों का तेल (1 लीटर कांच की बोतल)',
        },
      },
      {
        key: 'targetBuyer',
        type: 'text',
        label: { en: 'Target Buyer (Optional)', hi: 'लक्षित ग्राहक (वैकल्पिक)' },
        placeholder: {
          en: 'Example: Health-conscious families, college students, gifting buyers',
          hi: 'उदाहरण: स्वास्थ्य के प्रति जागरूक परिवार, कॉलेज छात्र',
        },
      },
      {
        key: 'tone',
        type: 'select',
        label: { en: 'Writing Style', hi: 'लेखन शैली' },
        placeholder: { en: 'Select style', hi: 'शैली चुनें' },
        options: [
          { value: 'Clear & Trustworthy', label: { en: 'Clear & Trustworthy', hi: 'स्पष्ट और भरोसेमंद' } },
          { value: 'Modern D2C Brand', label: { en: 'Modern Brand Story', hi: 'आधुनिक ब्रांड शैली' } },
          { value: 'Short Catalog Listing', label: { en: 'Short Catalog Listing', hi: 'संक्षिप्त कैटलॉग लिस्टिंग' } },
        ],
      },
      {
        key: 'keyFeatures',
        type: 'textarea',
        label: { en: 'Key Features, Materials, Size or Price', hi: 'मुख्य विशेषताएँ, सामग्री, आकार या कीमत' },
        placeholder: {
          en: 'Example: 100% pure cotton, breathable fabric, side pockets, machine washable, available in S to XXL',
          hi: 'उदाहरण: 100% शुद्ध कॉटन, हल्का कपड़ा, साइड पॉकेट, घर पर धोने योग्य, S से XXL साइज उपलब्ध',
        },
      },
    ],
    samples: [
      {
        label: { en: 'Laptop Backpack', hi: 'लैपटॉप बैकपैक' },
        values: {
          productName: 'Everyday Water-Resistant College & Laptop Backpack',
          targetBuyer: 'College students and daily commuters',
          tone: 'Clear & Trustworthy',
          keyFeatures: 'Fits 15.6 inch laptop, water-resistant polyester, padded straps, 28L capacity, hidden pocket, 450g lightweight',
        },
      },
      {
        label: { en: 'Organic Honey Jar', hi: 'शुद्ध शहद जार' },
        values: {
          productName: 'Raw Multiflora Forest Honey 500g',
          targetBuyer: 'Families looking for natural sweetener',
          tone: 'Modern D2C Brand',
          keyFeatures: 'Unheated, no added sugar, glass jar packaging, sourced directly from small beekeepers, rich natural aroma',
        },
      },
    ],
  },
  'business-planner': {
    id: 'business-planner',
    number: '05',
    title: {
      en: 'Business Planner',
      hi: 'बिज़नेस प्लानर',
    },
    subtitle: {
      en: 'Business Plans, Target Audience, Budget & Marketing',
      hi: 'बिज़नेस प्लान, लक्षित ग्राहक, बजट अनुमान और मार्केटिंग योजना',
    },
    description: {
      en: 'Build a structured starter plan covering who your customers are, realistic ₹ budget estimates, and your 90-day launch roadmap.',
      hi: 'अपने बिज़नेस के लिए लक्षित ग्राहक, ₹ में व्यावहारिक बजट अनुमान और 90 दिनों का लॉन्च रोडमैप तैयार करें।',
    },
    ctaLabel: {
      en: 'Build Business Plan',
      hi: 'बिज़नेस प्लान बनाएँ',
    },
    highlights: {
      en: [
        'Clear target audience and problem-solution fit',
        'Itemized starting budget guidance in Indian Rupees (₹)',
        'Practical launch and marketing checklist',
      ],
      hi: [
        'लक्षित ग्राहक और समस्या-समाधान की स्पष्ट रूपरेखा',
        'भारतीय रुपये (₹) में शुरुआती बजट का व्यावहारिक विभाजन',
        'कदम-दर-कदम लॉन्च और मार्केटिंग चेकलिस्ट',
      ],
    },
    fields: [
      {
        key: 'businessConcept',
        type: 'text',
        label: { en: 'Business Concept', hi: 'बिज़नेस का विचार' },
        placeholder: {
          en: 'Example: Weekend homemade cake and brownie delivery in my neighborhood',
          hi: 'उदाहरण: शहर में होममेड केक और ब्राउनी डिलीवरी सेवा',
        },
      },
      {
        key: 'targetMarket',
        type: 'text',
        label: { en: 'Target Audience', hi: 'लक्षित ग्राहक' },
        placeholder: {
          en: 'Example: Young professionals, college students celebrating birthdays, local families',
          hi: 'उदाहरण: कॉलेज छात्र, कामकाजी युवा और स्थानीय परिवार',
        },
      },
      {
        key: 'startingBudget',
        type: 'select',
        label: { en: 'Available Budget', hi: 'उपलब्ध बजट' },
        placeholder: { en: 'Select budget', hi: 'बजट चुनें' },
        options: [
          { value: '₹0 - ₹2,000', label: { en: '₹0 - ₹2,000 (Ultra Lean)', hi: '₹0 - ₹2,000 (अति कम बजट)' } },
          { value: '₹2,000 - ₹10,000', label: { en: '₹2,000 - ₹10,000 (Starter)', hi: '₹2,000 - ₹10,000 (शुरुआती)' } },
          { value: '₹10,000 - ₹50,000', label: { en: '₹10,000 - ₹50,000 (Small Shop/Online)', hi: '₹10,000 - ₹50,000 (छोटा व्यवसाय)' } },
        ],
      },
      {
        key: 'timeline',
        type: 'select',
        label: { en: 'Planning Horizon', hi: 'योजना की अवधि' },
        placeholder: { en: 'Select timeline', hi: 'अवधि चुनें' },
        options: [
          { value: 'First 30 Days Launch', label: { en: 'First 30 Days Launch', hi: 'पहले 30 दिनों का लॉन्च' } },
          { value: '90-Day Growth Roadmap', label: { en: '90-Day Growth Roadmap', hi: '90 दिनों की ग्रोथ योजना' } },
          { value: '6-Month Steady Plan', label: { en: '6-Month Steady Plan', hi: '6 महीने की स्थिर योजना' } },
        ],
      },
    ],
    samples: [
      {
        label: { en: 'Campus Print & Notes Service', hi: 'कैंपस प्रिंट और नोट्स सेवा' },
        values: {
          businessConcept: 'On-demand spiral binding, exam notes, and resume formatting for students',
          targetMarket: 'College students within 2 km campus area',
          startingBudget: '₹2,000 - ₹10,000',
          timeline: 'First 30 Days Launch',
        },
      },
      {
        label: { en: 'Social Media Agency for Local Shops', hi: 'लोकल दुकानों के लिए सोशल मीडिया सेवा' },
        values: {
          businessConcept: 'Monthly WhatsApp catalog, Google Business setup, and poster design package',
          targetMarket: 'Local salons, bakeries, and hardware stores',
          startingBudget: '₹0 - ₹2,000',
          timeline: '90-Day Growth Roadmap',
        },
      },
    ],
  },
};

export interface SupportTemplate {
  id: string;
  category: Record<Language, string>;
  title: Record<Language, string>;
  body: Record<Language, string>;
}

export const SUPPORT_TEMPLATES: SupportTemplate[] = [
  {
    id: 'order-confirm',
    category: { en: 'Order Confirmation', hi: 'ऑर्डर पुष्टि' },
    title: {
      en: 'Friendly Order Confirmation Message',
      hi: 'ऑर्डर प्राप्त होने का विनम्र संदेश',
    },
    body: {
      en: 'Hello [Customer Name], thank you for your order #[Order ID] with [Your Business Name]. We have received your request and are preparing it carefully. We will share tracking details once dispatched.',
      hi: 'नमस्ते [ग्राहक का नाम], [आपका बिज़नेस नाम] से ऑर्डर #[Order ID] करने के लिए धन्यवाद। हमें आपका ऑर्डर प्राप्त हो गया है और हम इसे तैयार कर रहे हैं। डिस्पैच होते ही हम आपको जानकारी भेजेंगे।',
    },
  },
  {
    id: 'delay-apology',
    category: { en: 'Delay Response', hi: 'देरी की सूचना' },
    title: {
      en: 'Honest Courier Delay Update',
      hi: 'डिलीवरी में देरी के लिए विनम्र संदेश',
    },
    body: {
      en: 'Hello [Customer Name], we sincerely apologize for the delay in order #[Order ID]. Due to a transit hold, delivery is now scheduled for [New Date]. Thank you for your patience — please message us anytime for updates.',
      hi: 'नमस्ते [ग्राहक का नाम], ऑर्डर #[Order ID] की डिलीवरी में देरी के लिए हमें खेद है। ट्रांज़िट कारणों से अब यह [नई तारीख] तक पहुँचने की संभावना है। आपके धैर्य के लिए धन्यवाद, किसी भी सवाल के लिए आप हमें संदेश भेज सकते हैं।',
    },
  },
  {
    id: 'complaint-resolve',
    category: { en: 'Complaint Handling', hi: 'शिकायत समाधान' },
    title: {
      en: 'Damaged or Wrong Item Resolution',
      hi: 'गलत या खराब सामान बदलने का संदेश',
    },
    body: {
      en: 'Hello [Customer Name], we are sorry to hear about the issue with your item. Please share a quick photo of the product along with your order number so we can arrange a replacement or refund promptly.',
      hi: 'नमस्ते [ग्राहक का नाम], आपके प्रोडक्ट में हुई असुविधा के लिए हमें खेद है। कृपया अपने ऑर्डर नंबर के साथ प्रोडक्ट की एक फोटो भेजें ताकि हम जल्द से जल्द रिप्लेसमेंट या रिफंड की प्रक्रिया शुरू कर सकें।',
    },
  },
];

export const UI_COPY = {
  brandName: 'BizMate AI',
  tagline: {
    en: 'Your Smart Business Partner',
    hi: 'आपका स्मार्ट बिज़नेस पार्टनर',
  },
  heroTitle: {
    en: 'Plan, market, and grow your business from your phone — free forever.',
    hi: 'अपने फोन से बिज़नेस शुरू करें, मार्केटिंग करें और आगे बढ़ें — बिल्कुल मुफ्त।',
  },
  heroDescription: {
    en: 'BizMate AI helps students, first-time founders, and small business owners turn ideas into structured plans, clear product copy, and polite customer replies in both English and Hindi.',
    hi: 'BizMate AI छात्रों, नए उद्यमियों और छोटे व्यापारियों को अंग्रेज़ी और हिन्दी दोनों में बिज़नेस आइडियाज़, मार्केटिंग कंटेंट, प्रोडक्ट विवरण और ग्राहक उत्तर तैयार करने में मदद करता है।',
  },
  getStarted: {
    en: 'Get Started',
    hi: 'शुरू करें',
  },
  explorePlanner: {
    en: 'Open Business Planner',
    hi: 'बिज़नेस प्लानर खोलें',
  },
  audienceSectionTitle: {
    en: 'Built for everyday builders on a ₹0 budget',
    hi: '₹0 बजट में शुरुआत करने वालों के लिए बनाया गया',
  },
  audiences: [
    {
      title: { en: 'Students', hi: 'छात्र' },
      desc: {
        en: 'Explore skill-based side projects and campus services you can start without capital.',
        hi: 'बिना पूँजी के शुरू होने वाले कॉलेज प्रोजेक्ट और कौशल आधारित काम खोजें।',
      },
    },
    {
      title: { en: 'Beginners', hi: 'शुरुआती लोग' },
      desc: {
        en: 'Follow step-by-step plans with plain language instead of confusing business jargon.',
        hi: 'कठिन शब्दों के बजाय सरल भाषा में कदम-दर-कदम बिज़नेस गाइड प्राप्त करें।',
      },
    },
    {
      title: { en: 'Entrepreneurs', hi: 'नए उद्यमी' },
      desc: {
        en: 'Validate target audiences, estimate realistic ₹ budgets, and draft launch campaigns fast.',
        hi: 'अपने लक्षित ग्राहक समझें, ₹ में बजट तय करें और तेज़ी से लॉन्च प्लान बनाएँ।',
      },
    },
    {
      title: { en: 'Small Business Owners', hi: 'छोटे व्यापारी' },
      desc: {
        en: 'Write catalog descriptions, social posts, and customer replies directly from Android.',
        hi: 'सीधे एंड्रॉइड फोन से कैटलॉग विवरण, सोशल पोस्ट और ग्राहक उत्तर तैयार करें।',
      },
    },
  ],
  toolsSectionTitle: {
    en: 'Five focused workspaces in one smart partner',
    hi: 'एक ही स्थान पर पाँच उपयोगी बिज़नेस टूल्स',
  },
  toolsSectionSubtitle: {
    en: 'Every AI workspace below connects live to our language model service when configured, and never invents fake reviews or metrics.',
    hi: 'नीचे दिए गए सभी AI टूल्स लाइव सेवा से जुड़े हैं और कोई नकली समीक्षा या काल्पनिक आँकड़े नहीं बनाते।',
  },
  openTool: {
    en: 'Open Tool',
    hi: 'टूल खोलें',
  },
  trySample: {
    en: 'Load Sample:',
    hi: 'उदाहरण भरें:',
  },
  copyText: {
    en: 'Copy',
    hi: 'कॉपी करें',
  },
  copiedText: {
    en: 'Copied',
    hi: 'कॉपी हो गया',
  },
  downloadTxt: {
    en: 'Save .txt',
    hi: 'फ़ाइल सेव करें',
  },
  generating: {
    en: 'Generating response...',
    hi: 'उत्तर तैयार हो रहा है...',
  },
  emptyResultTitle: {
    en: 'Your generated output will appear here',
    hi: 'आपका तैयार परिणाम यहाँ दिखाई देगा',
  },
  emptyResultDesc: {
    en: 'Fill in the details on the left or tap a sample preset above to generate structured guidance in your selected language.',
    hi: 'अपनी जानकारी भरें या ऊपर दिए गए उदाहरण पर टैप करके अपनी चुनी हुई भाषा में परिणाम प्राप्त करें।',
  },
  nextStepsHeading: {
    en: 'Practical Next Steps',
    hi: 'अगले व्यावहारिक कदम',
  },
  about: {
    title: { en: 'About BizMate AI', hi: 'BizMate AI के बारे में' },
    lead: {
      en: 'A practical, ₹0 bilingual business toolkit designed to work cleanly on Android smartphones and desktop browsers.',
      hi: 'एंड्रॉइड स्मार्टफोन और डेस्कटॉप दोनों पर आसानी से चलने वाला ₹0 लागत वाला द्विभाषी बिज़नेस टूलकिट।',
    },
    missionHeading: { en: 'Our Purpose & Zero-Cost Principle', hi: 'हमारा उद्देश्य और ₹0 सिद्धांत' },
    missionBody: {
      en: 'Starting a small venture should not require expensive software subscriptions or agency fees. BizMate AI brings together idea discovery, marketing copy, customer support templates, product listings, and lean business planning in English and Hindi so anyone can launch thoughtfully from their phone.',
      hi: 'छोटा बिज़नेस शुरू करने के लिए महंगे सॉफ्टवेयर या सब्सक्रिप्शन की ज़रूरत नहीं होनी चाहिए। BizMate AI अंग्रेज़ी और हिन्दी में बिज़नेस आइडियाज़, मार्केटिंग, कस्टमर सपोर्ट, प्रोडक्ट विवरण और बिज़नेस प्लानिंग को एक साथ लाता है ताकि कोई भी अपने फोन से शुरुआत कर सके।',
    },
    honestyHeading: { en: 'Honest AI & No Fake Claims', hi: 'ईमानदार AI और बिना नकली दावे' },
    honestyBody: {
      en: 'All five AI generators send your prompt to the backend AI endpoint rather than showing pre-written fake outputs. We also intentionally omit fabricated testimonials, invented user counts, and placeholder phone numbers.',
      hi: 'यहाँ सभी पाँच AI टूल्स वास्तविक बैकएंड AI सेवा से जुड़े हैं, न कि दिखावटी नकली उत्तरों से। इस वेबसाइट पर कोई नकली रिव्यू, मनगढ़ंत संख्या या काल्पनिक फोन नंबर नहीं जोड़ा गया है।',
    },
    publishHeading: { en: 'How to Publish This Website for Free (₹0)', hi: 'इस वेबसाइट को मुफ्त (₹0) में कैसे पब्लिश करें' },
    publishSteps: [
      {
        title: { en: '01. Free Live Preview & Share in AI Studio', hi: '01. AI Studio से तुरंत मुफ्त शेयर लिंक' },
        detail: {
          en: 'Deploy or share your running app directly using the free platform Share URL without buying a domain or server.',
          hi: 'बिना डोमेन या सर्वर खरीदे सीधे मुफ्त शेयर लिंक के माध्यम से अपनी वेबसाइट लाइव करें।',
        },
      },
      {
        title: { en: '02. Free Hosting on Vercel, Netlify, or Render', hi: '02. Vercel, Netlify या Render पर मुफ्त होस्टिंग' },
        detail: {
          en: 'Push this project to a free GitHub account from Android browser or Termux, connect it to a free tier host, and add your GEMINI_API_KEY in environment secrets.',
          hi: 'मुफ्त GitHub अकाउंट पर कोड अपलोड करें और Vercel या Render के फ्री टियर से जोड़कर फ्री सबडोमेन प्राप्त करें।',
        },
      },
      {
        title: { en: '03. Free Static Showcase Option via Canva', hi: '03. Canva के साथ मुफ्त डिज़ाइन विकल्प' },
        detail: {
          en: 'If you also want a static brochure page on Canva’s free my.canva.site domain, choose the Free Website template on Android Canva App, apply Navy (#0B1F3A), Teal (#0D9488), and White, and link its buttons to this live BizMate AI app.',
          hi: 'यदि आप Canva की मुफ्त my.canva.site वेबसाइट भी बनाना चाहते हैं, तो Android Canva ऐप में Free Website टेम्पलेट चुनें, नेवी ब्लू (#0B1F3A) और टील (#0D9488) रंग लगाएँ और बटन को इस लाइव ऐप से जोड़ें।',
        },
      },
    ],
  },
  contact: {
    title: { en: 'Contact & Feedback', hi: 'संपर्क और सुझाव' },
    lead: {
      en: 'Share suggestions, report an issue, or tell us which Hindi or English business template would help you next.',
      hi: 'अपने सुझाव साझा करें, किसी समस्या की जानकारी दें या बताएँ कि आपको आगे किस बिज़नेस टूल की आवश्यकता है।',
    },
    honestNoticeTitle: {
      en: 'Transparent Contact Policy',
      hi: 'पारदर्शी संपर्क नीति',
    },
    honestNoticeBody: {
      en: 'In keeping with our commitment to zero imaginary contact details, no fake phone number, office address, or unverified email is listed here. Feedback submitted below is validated and logged for this session, and you can connect your own real email or WhatsApp link before publishing publicly.',
      hi: 'हमारी नीति के अनुसार यहाँ कोई काल्पनिक फोन नंबर, नकली पता या गलत ईमेल नहीं दिखाया गया है। नीचे दिया गया फॉर्म आपके सुझाव को मान्य करके इस सत्र में सहेजता है, और पब्लिश करते समय आप अपना वास्तविक ईमेल या व्हाट्सऐप लिंक जोड़ सकते हैं।',
    },
    nameLabel: { en: 'Your Name', hi: 'आपका नाम' },
    namePlaceholder: { en: 'Enter your full name', hi: 'अपना नाम लिखें' },
    emailLabel: { en: 'Email Address', hi: 'ईमेल पता' },
    emailPlaceholder: { en: 'you@example.com', hi: 'you@example.com' },
    topicLabel: { en: 'Feedback Topic', hi: 'विषय चुनें' },
    topics: [
      { value: 'Feature Suggestion', label: { en: 'Feature Suggestion', hi: 'नए फीचर का सुझाव' } },
      { value: 'Hindi Translation Feedback', label: { en: 'Hindi Translation Feedback', hi: 'हिन्दी भाषा सुधार' } },
      { value: 'Bug or Layout Issue', label: { en: 'Bug or Layout Issue', hi: 'तकनीकी समस्या' } },
      { value: 'General Inquiry', label: { en: 'General Inquiry', hi: 'सामान्य प्रश्न' } },
    ],
    messageLabel: { en: 'Your Message', hi: 'आपका संदेश' },
    messagePlaceholder: {
      en: 'Write your feedback or question...',
      hi: 'अपना सुझाव या प्रश्न लिखें...',
    },
    submitBtn: { en: 'Send Feedback', hi: 'सुझाव भेजें' },
    submittingBtn: { en: 'Sending...', hi: 'भेजा जा रहा है...' },
    recentHeading: { en: 'Submitted Feedback (Current Session)', hi: 'भेजे गए सुझाव (वर्तमान सत्र)' },
    successBanner: {
      en: 'Thank you! Your feedback has been recorded for this session.',
      hi: 'धन्यवाद! आपका सुझाव सफलतापूर्वक दर्ज कर लिया गया है।',
    },
  },
  validationErrors: {
    required: {
      en: 'Please select an option.',
      hi: 'कृपया एक विकल्प चुनें।',
    },
    min2: {
      en: 'Please enter at least 2 characters.',
      hi: 'कृपया कम से कम 2 अक्षर लिखें।',
    },
    min3: {
      en: 'Please enter at least 3 characters.',
      hi: 'कृपया कम से कम 3 अक्षर लिखें।',
    },
    min5: {
      en: 'Please provide at least 5 characters of detail.',
      hi: 'कृपया कम से कम 5 अक्षरों में विवरण लिखें।',
    },
    min10: {
      en: 'Please write at least 10 characters.',
      hi: 'कृपया कम से कम 10 अक्षर लिखें।',
    },
    email: {
      en: 'Please enter a valid email address.',
      hi: 'कृपया सही ईमेल पता दर्ज करें।',
    },
  } as Record<string, Record<Language, string>>,
};
