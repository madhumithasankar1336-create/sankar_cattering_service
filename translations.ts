import type { Language } from '../types/catering';

export interface TranslationDict {
  brandName: string;
  nav: {
    home: string;
    about: string;
    menu: string;
    extraItems: string;
    gallery: string;
    contact: string;
    whatsappBtn: string;
  };
  hero: {
    locationLine: string;
    headingMain: string;
    headingSub: string;
    description: string;
    exploreMenu: string;
    contactWhatsapp: string;
    trustItems: string[];
  };
  showcase: {
    kicker: string;
    title: string;
    subtitle: string;
    viewMenuBtn: string;
    cards: {
      id: 'morning' | 'afternoon' | 'night' | 'special';
      tag: string;
      title: string;
      desc: string;
      cta: string;
    }[];
  };
  menu: {
    kicker: string;
    title: string;
    subtitle: string;
    priceNote: string;
    searchPlaceholder: string;
    clearSearch: string;
    emptyTitle: string;
    emptyDesc: string;
    vegLabel: string;
    pureVegBadge: string;
    tabs: {
      morning: { label: string; sub: string };
      afternoon: { label: string; sub: string };
      night: { label: string; sub: string };
      seemantham: { label: string; sub: string };
      prasadam: { label: string; sub: string };
    };
    vegSectionTitle: string;
    enquireCustom: string;
    additionalTitle: string;
    additionalDesc: string;
    callOwnerBtn: string;
    whatsappOwnerBtn: string;
  };
  extra: {
    kicker: string;
    title: string;
    subtitle: string;
    enquireBtn: string;
    note: string;
    additionalBannerTitle: string;
    additionalBannerDesc: string;
    callOwnerBtn: string;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      meals: string;
      specials: string;
      events: string;
    };
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  about: {
    kicker: string;
    title: string;
    subtitle: string;
    description: string;
    secondParagraph: string;
    ownerLabel: string;
    ownerName: string;
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    ownerCardTitle: string;
    ownerName: string;
    businessName: string;
    phoneLabel: string;
    addressLabel: string;
    addressLines: string[];
    callNow: string;
    whatsappNow: string;
    openMaps: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    eventTypeLabel: string;
    eventTypes: string[];
    mealPrefLabel: string;
    mealPrefs: string[];
    guestsLabel: string;
    guestsPlaceholder: string;
    dateLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    validationError: string;
    submittedMsg: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    contactTitle: string;
    addressTitle: string;
    whatsappCta: string;
    copyright: string;
  };
  floatingWhatsapp: string;
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    brandName: 'Sankar Catering Service',
    nav: {
      home: 'Home',
      about: 'About Us',
      menu: 'Food Menu',
      extraItems: 'Extra Items',
      gallery: 'Gallery',
      contact: 'Contact',
      whatsappBtn: 'Enquire on WhatsApp',
    },
    hero: {
      locationLine: 'K.V. Kuppam, Vellore · Pure Vegetarian Tamil Nadu Catering',
      headingMain: 'Authentic Taste of Tamil Nadu',
      headingSub: 'பாரம்பரிய சுவையில் அன்பான சைவ விருந்து',
      description:
        'From sacred temple-style morning tiffins to grand banana-leaf wedding virundhu and aromatic Seeraga Samba vegetable dum biryanis, Sankar Catering Service brings 100% pure vegetarian Tamil hospitality to every celebration.',
      exploreMenu: 'Explore Our Menu',
      contactWhatsapp: 'Contact on WhatsApp',
      trustItems: [
        'Traditional Banana Leaf Serving',
        '100% Pure Vegetarian Kitchen',
        'Morning, Afternoon & Night Catering',
        'Weddings, Birthdays & Festivals',
      ],
    },
    showcase: {
      kicker: 'Pure Vegetarian Culinary Heritage',
      title: 'Traditional Flavours for Every Time of Day',
      subtitle:
        'Prepared fresh with cold-pressed oils, hand-roasted spices, and warm pure-veg hospitality inspired by Tamil Nadu’s festive kitchens.',
      viewMenuBtn: 'Browse Full Menu',
      cards: [
        {
          id: 'morning',
          tag: 'Morning Tiffin',
          title: 'Sunrise Breakfast Classics',
          desc: 'Soft steamed idlis, cashew-rich ghee pongal, golden dosas, crispy vadas, and temple-style sambar with fresh chutneys.',
          cta: 'View Morning Menu',
        },
        {
          id: 'afternoon',
          tag: 'Afternoon Virundhu',
          title: 'Banana Leaf Meals & Veg Biryani',
          desc: 'Complete Tamil Nadu sapadu with sambar, rasam, aviyal, poriyal, payasam—alongside aromatic Seeraga Samba vegetable biryani.',
          cta: 'View Afternoon Menu',
        },
        {
          id: 'night',
          tag: 'Night Dinner',
          title: 'Chapati, Channa Masala & Evening Tiffin',
          desc: 'Soft chapati with spiced channa masala, idiyappam, pillowy idly, onion uthappam, and ghee vegetable kichadi.',
          cta: 'View Night Menu',
        },
        {
          id: 'special',
          tag: 'Grand Celebrations',
          title: 'Weddings, Veg Bucket Biryani & Custom Menus',
          desc: 'Bespoke pure vegetarian festive menus, crispy Gobi 65 platters, and bulk veg bucket biryani prepared fresh for your events.',
          cta: 'Explore Extra Items',
        },
      ],
    },
    menu: {
      kicker: '100% Pure Vegetarian Menu',
      title: 'Complete Pure-Veg Catering Selections',
      subtitle:
        'Explore our Morning, Afternoon, Night, Seemantham Variety Rice, and Kovil Prasadam menus served fresh for weddings, Seemantham, temple functions, and family celebrations.',
      priceNote: 'Menu rates vary by guest count & customization — contact owner S. Sankar for tailored pricing.',
      searchPlaceholder: 'Search dish by English or Tamil name...',
      clearSearch: 'Clear',
      emptyTitle: 'No matching dishes found',
      emptyDesc: 'Try clearing your search or switching between menu category tabs.',
      vegLabel: 'Pure Veg',
      pureVegBadge: '100% Pure Vegetarian',
      tabs: {
        morning: { label: 'Morning Menu', sub: 'Breakfast' },
        afternoon: { label: 'Afternoon Menu', sub: 'Lunch' },
        night: { label: 'Night Menu', sub: 'Dinner' },
        seemantham: { label: 'Seemantham Variety Rice', sub: 'சீமந்தம் சாதம்' },
        prasadam: { label: 'Kovil Prasadam', sub: 'கோவில் பிரசாதம்' },
      },
      vegSectionTitle: 'Pure Vegetarian Specialties',
      enquireCustom: 'Message Owner on WhatsApp',
      additionalTitle: 'Need Additional Dishes or Custom Items?',
      additionalDesc:
        'For any additional items beyond the menu or custom Seemantham / Kovil Prasadam quantities, please contact Owner S. Sankar directly.',
      callOwnerBtn: 'Call Owner (+91 99439 49065)',
      whatsappOwnerBtn: 'Contact Owner on WhatsApp',
    },
    extra: {
      kicker: 'Direct Order & Bulk Enquiry',
      title: 'Extra Special Items',
      subtitle:
        'Signature pure vegetarian celebratory dishes, Seemantham variety rice, Kovil prasadam, veg bucket biryanis, and full occasion packages. Tap any item to enquire directly on WhatsApp.',
      enquireBtn: 'Enquire on WhatsApp',
      note: 'கூடுதல் சிறப்பு சைவ உணவுகள் — Instant WhatsApp response from S. Sankar',
      additionalBannerTitle: 'Want Any Additional Items?',
      additionalBannerDesc:
        'If you need any additional special dishes or custom catering combinations, please contact Owner S. Sankar directly.',
      callOwnerBtn: 'Call Owner: +91 99439 49065',
    },
    gallery: {
      kicker: 'Visual Showcase',
      title: 'From Our Pure-Veg Kitchen to Your Banana Leaf',
      subtitle:
        'A glimpse into our traditional Tamil Nadu vegetarian meals, brass vessel arrangements, festive catering spreads, and freshly crafted delicacies.',
      filters: {
        all: 'All Moments',
        meals: 'Traditional Meals',
        specials: 'Veg Biryani & Starters',
        events: 'Weddings & Events',
      },
      closeLightbox: 'Close preview',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    about: {
      kicker: 'Our Heritage & Commitment',
      title: 'About Sankar Catering Service',
      subtitle: 'எங்கள் சேவையைப் பற்றி',
      description:
        'Sankar Catering Service is dedicated to providing delicious and authentic Tamil Nadu traditional pure vegetarian food for different occasions. We focus on quality, taste, hygiene and customer satisfaction.',
      secondParagraph:
        'Led by S. Sankar in K.V. Kuppam, Vellore, our culinary team honours age-old South Indian vegetarian cooking methods—from slow-simmered sambar and fragrant Seeraga Samba veg dum biryanis to immaculate banana-leaf presentation.',
      ownerLabel: 'Founder & Managing Proprietor',
      ownerName: 'S. Sankar',
      pillars: [
        {
          title: 'Traditional Food Preparation',
          desc: 'Hand-ground masalas, fresh farm produce, and time-tested Tamil Nadu vegetarian recipes crafted with care.',
        },
        {
          title: '100% Pure Vegetarian Catering',
          desc: 'Exclusively vegetarian kitchen upholding sacred cleanliness, pure cow ghee, and authentic temple-style flavours.',
        },
        {
          title: 'Morning, Afternoon & Night Food Services',
          desc: 'Seamless all-day catering from early morning Muhurtham tiffin to grand lunch virundhu and evening dinner.',
        },
        {
          title: 'Special Occasion Catering',
          desc: 'Experienced service teams for weddings, engagements, birthday parties, housewarmings, and temple festivals.',
        },
        {
          title: 'Customized Food Menus',
          desc: 'Flexible menu planning tailored to your family traditions, guest count, and event schedule.',
        },
      ],
    },
    contact: {
      kicker: 'Book Your Feast',
      title: 'Contact Sankar Catering Service',
      subtitle:
        'Reach out to discuss your upcoming event, request a custom pure-veg menu, or confirm availability in Vellore and surrounding regions.',
      ownerCardTitle: 'Proprietor & Kitchen Contact',
      ownerName: 'S. Sankar',
      businessName: 'Sankar Catering Service',
      phoneLabel: 'Phone & WhatsApp',
      addressLabel: 'Catering Kitchen Address',
      addressLines: [
        '6/140, Othaivaadai Street,',
        'Kamachiyamman Pettai,',
        'K.V. Kuppam,',
        'Vellore – 632001, Tamil Nadu.',
      ],
      callNow: 'Call Now',
      whatsappNow: 'WhatsApp Us',
      openMaps: 'View on Google Maps',
      formTitle: 'Send a Catering Enquiry via WhatsApp',
      formSubtitle: 'Fill in your event details below to compose an instant WhatsApp message directly to S. Sankar.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your full name',
      phoneInputLabel: 'Phone Number',
      phonePlaceholder: 'e.g. 98765 43210',
      eventTypeLabel: 'Occasion Type',
      eventTypes: [
        'Wedding / Muhurtham',
        'Seemantham',
        'Birthday Party',
        'Housewarming (Grihapravesam)',
        'Festival / Temple Function',
        'Corporate / Family Gathering',
      ],
      mealPrefLabel: 'Preferred Service',
      mealPrefs: [
        'Morning Breakfast',
        'Afternoon Lunch Virundhu',
        'Night Dinner',
        'Seemantham Variety Rice / Kovil Prasadam',
        'Full Day (Morning + Lunch + Dinner)',
      ],
      guestsLabel: 'Approx. Guests',
      guestsPlaceholder: 'e.g. 250',
      dateLabel: 'Event Date',
      notesLabel: 'Preferred Dishes or Notes',
      notesPlaceholder: 'Mention preferred pure-veg dishes, Veg Bucket Biryani, or special sweets...',
      submitBtn: 'Send Enquiry on WhatsApp',
      validationError: 'Please enter your name and a valid 10-digit phone number.',
      submittedMsg: 'WhatsApp enquiry prepared! If WhatsApp did not open automatically, click the WhatsApp button above.',
    },
    footer: {
      tagline:
        'Serving authentic Tamil Nadu traditional 100% pure vegetarian feasts with purity, warmth, and timeless taste.',
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Contact Details',
      addressTitle: 'Address',
      whatsappCta: 'Chat on WhatsApp',
      copyright: 'Sankar Catering Service. All rights reserved.',
    },
    floatingWhatsapp: 'WhatsApp Enquiry',
  },
  ta: {
    brandName: 'சங்கர் கேட்டரிங் சர்வீஸ்',
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      menu: 'உணவு பட்டியல்',
      extraItems: 'சிறப்பு உணவுகள்',
      gallery: 'புகைப்படங்கள்',
      contact: 'தொடர்புக்கு',
      whatsappBtn: 'வாட்ஸ்அப் விசாரணை',
    },
    hero: {
      locationLine: 'கே.வி. குப்பம், வேலூர் · சுத்த சைவ பாரம்பரிய தமிழ்நாடு கேட்டரிங்',
      headingMain: 'பாரம்பரிய சுவையில் அன்பான சைவ விருந்து',
      headingSub: 'Authentic Taste of Tamil Nadu',
      description:
        'மங்களகரமான காலை சிற்றுண்டி முதல் அறுசுவை வாழை இலை திருமண விருந்து மற்றும் மணமணக்கும் சீரக சம்பா வெஜ் பிரியாணி வரை, ஒவ்வொரு சுப நிகழ்ச்சிக்கும் சங்கர் கேட்டரிங் சர்வீஸ் 100% சுத்த சைவ தமிழ் பாரம்பரிய சுவையை வழங்குகிறது.',
      exploreMenu: 'உணவு பட்டியலைப் பார்க்க',
      contactWhatsapp: 'வாட்ஸ்அப்பில் தொடர்பு கொள்ள',
      trustItems: [
        'பாரம்பரிய வாழை இலை பரிமாறல்',
        '100% சுத்த சைவ சமையல்',
        'காலை, மதியம் & இரவு உணவு சேவை',
        'திருமணம், பிறந்தநாள் & விழாக்கள்',
      ],
    },
    showcase: {
      kicker: 'சுத்த சைவ பாரம்பரிய சமையல் கலை',
      title: 'ஒவ்வொரு வேளைக்கும் அறுசுவை சைவ உணவுகள்',
      subtitle:
        'சுத்தமான செக்கு எண்ணெய், வறுத்த மசாலாப் பொருட்கள் மற்றும் பாரம்பரிய சுத்த சைவ செய்முறையுடன் ஒவ்வொரு நிகழ்ச்சிக்கும் புதிதாகச் சமைக்கப்படுகிறது.',
      viewMenuBtn: 'முழு உணவு பட்டியல்',
      cards: [
        {
          id: 'morning',
          tag: 'காலை சிற்றுண்டி',
          title: 'பாரம்பரிய காலை உணவு வகைகள்',
          desc: 'மல்லிகைப்பூ இட்லி, முந்திரி நெய் பொங்கல், மொறுமொறு மசாலா தோசை, மெது வடை, சாம்பார் மற்றும் தேங்காய் தக்காளி சட்னி.',
          cta: 'காலை உணவு பட்டியல்',
        },
        {
          id: 'afternoon',
          tag: 'மதிய விருந்து',
          title: 'வாழை இலை சாப்பாடு & வெஜ் பிரியாணி',
          desc: 'சாம்பார், ரசம், அவியல், கூட்டு, பொரியல், பாயாசம் கொண்ட முழு விருந்து மற்றும் சுவையான சீரக சம்பா வெஜ் பிரியாணி.',
          cta: 'மதிய உணவு பட்டியல்',
        },
        {
          id: 'night',
          tag: 'இரவு உணவு',
          title: 'சப்பாத்தி, சென்னா மசாலா & இரவு டிபன்',
          desc: 'மென்மையான சப்பாத்தி, சென்னா மசாலா, இடியாப்பம், ஆவி இட்லி, வெங்காய ஊத்தாப்பம் மற்றும் நெய் கிச்சடி.',
          cta: 'இரவு உணவு பட்டியல்',
        },
        {
          id: 'special',
          tag: 'சிறப்பு நிகழ்வுகள்',
          title: 'திருமண விருந்து, வெஜ் பக்கெட் பிரியாணி & தனிப்பயன் மெனு',
          desc: 'சுப நிகழ்ச்சிகளுக்கான சுத்த சைவ சிறப்பு மெனுக்கள், கோபி 65, மற்றும் மொத்த ஆர்டர் வெஜ் பக்கெட் பிரியாணி.',
          cta: 'சிறப்பு உணவுகளைப் பார்க்க',
        },
      ],
    },
    menu: {
      kicker: '100% சுத்த சைவ உணவு பட்டியல்',
      title: 'காலை, மதியம், இரவு, சீமந்தம் & பிரசாத வகைகள்',
      subtitle:
        'திருமணம், சீமந்தம், கோவில் திருவிழா மற்றும் குடும்ப நிகழ்ச்சிகளுக்கான சுத்த சைவ உணவு வகைகளைப் பார்வையிடுங்கள்.',
      priceNote: 'விருந்தினர் எண்ணிக்கை மற்றும் உணவுத் தேர்வின் அடிப்படையில் விலை நிர்ணயம் செய்யப்படும் — விவரங்களுக்கு உரிமையாளரைத் தொடர்பு கொள்ளவும்.',
      searchPlaceholder: 'உணவின் பெயரைத் தேடுங்கள் (தமிழ் / English)...',
      clearSearch: 'அழி',
      emptyTitle: 'பொருத்தமான உணவுகள் இல்லை',
      emptyDesc: 'தேடலை அழித்துவிட்டு மீண்டும் முயற்சிக்கவும் அல்லது மற்ற உணவுப் பிரிவுகளைப் பார்க்கவும்.',
      vegLabel: 'சுத்த சைவம்',
      pureVegBadge: '100% சுத்த சைவம்',
      tabs: {
        morning: { label: 'காலை உணவு', sub: 'சிற்றுண்டி' },
        afternoon: { label: 'மதிய உணவு', sub: 'மதிய விருந்து' },
        night: { label: 'இரவு உணவு', sub: 'இரவு சிற்றுண்டி' },
        seemantham: { label: 'சீமந்தம் சாதம்', sub: 'கலவை சாத வகைகள்' },
        prasadam: { label: 'கோவில் பிரசாதம்', sub: 'Kovil Prasadam' },
      },
      vegSectionTitle: 'சுத்த சைவ உணவு வகைகள்',
      enquireCustom: 'உரிமையாளரிடம் வாட்ஸ்அப்பில் கேட்க',
      additionalTitle: 'கூடுதல் உணவு வகைகள் தேவையா?',
      additionalDesc:
        'பட்டியலில் உள்ளதைத் தவிர கூடுதல் உணவுகள் அல்லது தனிப்பயன் தேவைகளுக்கு உரிமையாளர் எஸ். சங்கர் அவர்களை நேரடியாகத் தொடர்பு கொள்ளவும்.',
      callOwnerBtn: 'உரிமையாளரை அழைக்க (+91 99439 49065)',
      whatsappOwnerBtn: 'வாட்ஸ்அப்பில் உரிமையாளரைத் தொடர்பு கொள்ள',
    },
    extra: {
      kicker: 'நேரடி ஆர்டர் & மொத்த விசாரணை',
      title: 'கூடுதல் சிறப்பு உணவுகள்',
      subtitle:
        'விழாக்களுக்கான சிறப்பு வெஜ் பிரியாணி, சீமந்தம் சாத வகைகள், கோவில் பிரசாதம், பக்கெட் வெஜ் பிரியாணி மற்றும் முழு நிகழ்ச்சி தொகுப்புகள். எந்த உணவையும் கிளிக் செய்து வாட்ஸ்அப்பில் விசாரிக்கலாம்.',
      enquireBtn: 'வாட்ஸ்அப்பில் விசாரிக்க',
      note: 'Extra Special Pure-Veg Items — எஸ். சங்கர் அவர்களிடமிருந்து உடனடி வாட்ஸ்அப் பதில்',
      additionalBannerTitle: 'கூடுதல் உணவு வகைகளுக்கு உரிமையாளரைத் தொடர்பு கொள்ளவும்',
      additionalBannerDesc:
        'உங்கள் விழாவிற்குத் தேவையான கூடுதல் உணவுகள் மற்றும் சிறப்பு ஏற்பாடுகளுக்கு உரிமையாளர் எஸ். சங்கர் அவர்களைத் தொடர்பு கொள்ளவும்.',
      callOwnerBtn: 'உரிமையாளரை அழைக்க: +91 99439 49065',
    },
    gallery: {
      kicker: 'புகைப்படத் தொகுப்பு',
      title: 'எங்கள் சுத்த சைவ சமையலறையிலிருந்து உங்கள் வாழை இலைக்கு',
      subtitle:
        'பாரம்பரிய தமிழ்நாடு சைவ விருந்துகள், வாழை இலை பரிமாறல், பித்தளைப் பாத்திர அலங்காரங்கள் மற்றும் அறுசுவை உணவுகளின் காட்சிகள்.',
      filters: {
        all: 'அனைத்தும்',
        meals: 'பாரம்பரிய விருந்து',
        specials: 'வெஜ் பிரியாணி & ஸ்டார்டர்',
        events: 'திருமணம் & விழாக்கள்',
      },
      closeLightbox: 'மூடு',
      prevPhoto: 'முந்தைய படம்',
      nextPhoto: 'அடுத்த படம்',
    },
    about: {
      kicker: 'எங்கள் பாரம்பரியம் & தரம்',
      title: 'எங்கள் சேவையைப் பற்றி',
      subtitle: 'About Sankar Catering Service',
      description:
        'சங்கர் கேட்டரிங் சர்வீஸ் பல்வேறு சுப நிகழ்ச்சிகளுக்கும் சுவையான மற்றும் பாரம்பரிய தமிழ்நாடு சுத்த சைவ உணவுகளை வழங்குவதில் அர்ப்பணிப்புடன் செயல்படுகிறது. தரம், சுவை, சுகாதாரம் மற்றும் வாடிக்கையாளர் திருப்தி ஆகியவையே எங்கள் முதன்மை நோக்கம்.',
      secondParagraph:
        'வேலூர் மாவட்டம் கே.வி. குப்பத்தில் எஸ். சங்கர் அவர்களின் தலைமையில் செயல்படும் எங்கள் சமையல் குழு, பாரம்பரிய தென்னிந்திய சைவ சமையல் முறைகளையும் அன்பான வாழை இலை உபசரிப்பையும் தொடர்ந்து பேணுகிறது.',
      ownerLabel: 'நிறுவனர் & உரிமையாளர்',
      ownerName: 'எஸ். சங்கர் (S. Sankar)',
      pillars: [
        {
          title: 'பாரம்பரிய உணவு தயாரிப்பு',
          desc: 'புதிய காய்கறிகள், கைப்பக்குவ மசாலாக்கள் மற்றும் காலத்தால் அழியாத தமிழ்நாட்டு சைவ செய்முறைகள்.',
        },
        {
          title: '100% சுத்த சைவ கேட்டரிங்',
          desc: 'தூய பசு நெய், சுத்தமான சமையல் பாத்திரங்கள் மற்றும் கோவில் விருந்துத் தரத்துடன் கூடிய முழுமையான சைவ சமையல்.',
        },
        {
          title: 'காலை, மதியம் & இரவு உணவு சேவைகள்',
          desc: 'காலை முகூர்த்த சிற்றுண்டி முதல் மதிய விருந்து மற்றும் இரவு உணவு வரை முழுநேர சேவை.',
        },
        {
          title: 'சிறப்பு நிகழ்வுகளுக்கான கேட்டரிங்',
          desc: 'திருமணம், நிச்சயதார்த்தம், பிறந்தநாள் விழா, கிரகப்பிரவேசம் மற்றும் கோவில் விழாக்களுக்கான சிறந்த சேவை.',
        },
        {
          title: 'விருப்பத்திற்கேற்ப தனிப்பயன் மெனு',
          desc: 'உங்கள் குடும்ப பாரம்பரியம் மற்றும் விருந்தினர் எண்ணிக்கைக்கு ஏற்ப உணவு பட்டியலை வடிவமைத்துத் தருகிறோம்.',
        },
      ],
    },
    contact: {
      kicker: 'விழா முன்பதிவு',
      title: 'சங்கர் கேட்டரிங் சர்வீஸை தொடர்பு கொள்ள',
      subtitle:
        'உங்கள் சுப நிகழ்ச்சிக்கான சுத்த சைவ உணவு பட்டியல், விலை விவரம் மற்றும் தேதியை உறுதி செய்ய எங்களைத் தொடர்பு கொள்ளவும்.',
      ownerCardTitle: 'உரிமையாளர் & தொடர்பு விவரம்',
      ownerName: 'எஸ். சங்கர் (S. Sankar)',
      businessName: 'சங்கர் கேட்டரிங் சர்வீஸ்',
      phoneLabel: 'தொலைபேசி & வாட்ஸ்அப்',
      addressLabel: 'முகவரி',
      addressLines: [
        '6/140, ஒத்தைவாடை தெரு,',
        'காமாட்சியம்மன் பேட்டை,',
        'கே.வி. குப்பம்,',
        'வேலூர் – 632001, தமிழ்நாடு.',
      ],
      callNow: 'அழைக்கவும்',
      whatsappNow: 'வாட்ஸ்அப்',
      openMaps: 'கூகுள் மேப்பில் பார்க்க',
      formTitle: 'வாட்ஸ்அப் மூலம் நேரடி விசாரணை அனுப்ப',
      formSubtitle: 'கீழே உள்ள விவரங்களைப் பூர்த்தி செய்து எஸ். சங்கர் அவர்களுக்கு நேரடியாக வாட்ஸ்அப் செய்தி அனுப்பவும்.',
      nameLabel: 'உங்கள் பெயர்',
      namePlaceholder: 'உங்கள் முழு பெயரை உள்ளிடவும்',
      phoneInputLabel: 'தொலைபேசி எண்',
      phonePlaceholder: 'எ.கா. 98765 43210',
      eventTypeLabel: 'நிகழ்ச்சியின் வகை',
      eventTypes: [
        'திருமணம் / முகூர்த்தம்',
        'சீமந்தம்',
        'பிறந்தநாள் விழா',
        'புதுமனை புகுவிழா',
        'திருவிழா / கோவில் நிகழ்ச்சி',
        'குடும்பம் / அலுவலக நிகழ்வு',
      ],
      mealPrefLabel: 'உணவு வேளை',
      mealPrefs: [
        'காலை சிற்றுண்டி',
        'மதிய விருந்து சாப்பாடு',
        'இரவு உணவு',
        'சீமந்தம் சாத வகைகள் / கோவில் பிரசாதம்',
        'முழு நாள் (காலை + மதியம் + இரவு)',
      ],
      guestsLabel: 'உத்தேச விருந்தினர்கள்',
      guestsPlaceholder: 'எ.கா. 250',
      dateLabel: 'நிகழ்ச்சி தேதி',
      notesLabel: 'விருப்ப உணவுகள் / குறிப்புகள்',
      notesPlaceholder: 'விரும்பும் சைவ உணவுகள், வெஜ் பக்கெட் பிரியாணி அல்லது இனிப்பு வகைகளைக் குறிப்பிடவும்...',
      submitBtn: 'வாட்ஸ்அப்பில் அனுப்பவும்',
      validationError: 'தயவுசெய்து உங்கள் பெயர் மற்றும் சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்.',
      submittedMsg: 'வாட்ஸ்அப் செய்தி தயார் செய்யப்பட்டது! தானாகத் திறக்கவில்லை எனில் மேலே உள்ள வாட்ஸ்அப் பொத்தானை அழுத்தவும்.',
    },
    footer: {
      tagline:
        'தூய்மை, அன்பான உபசரிப்பு மற்றும் பாரம்பரிய தமிழ்நாடு சுவையுடன் 100% சுத்த சைவ விருந்துகள்.',
      quickLinksTitle: 'விரைவு இணைப்புகள்',
      contactTitle: 'தொடர்பு விவரம்',
      addressTitle: 'முகவரி',
      whatsappCta: 'வாட்ஸ்அப்பில் பேச',
      copyright: 'சங்கர் கேட்டரிங் சர்வீஸ். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
    floatingWhatsapp: 'வாட்ஸ்அப்',
  },
};
