/**
 * CENTRALIZED GYM WEBSITE CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit ONLY this file to customize the entire website, SEO metadata, theme
 * accent colors, WhatsApp links, Google Business Profile connection, and the
 * Membership Plan Assistant chatbot for any new gym client.
 *
 * IMPORTANT DATA INTEGRITY RULES:
 * 1. Keep `verified: false` on any business detail, statistic, address, or
 *    price until confirmed directly by the gym owner.
 * 2. Replace stock gallery photos (`sourceType: "stock-demo"`) with actual
 *    photographed gym files (e.g. "/images/gym/exterior.jpg") and switch
 *    `sourceType` to `"verified-gym"` once shot on-site.
 * 3. Never invent trainer certifications, real prices, or Google reviews.
 */

const GENERATED_STOCK_IMAGES = {
  heroArena: "/src/assets/images/gym_hero_arena_1796064596577.jpg",
  freeWeights: "/src/assets/images/gym_free_weights_1796064594396.jpg",
  cardioZone: "/src/assets/images/gym_cardio_zone_1796064598589.jpg",
  personalTraining:
    "/src/assets/images/gym_personal_training_1796064596179.jpg",
  functionalTurf: "/src/assets/images/gym_functional_turf_1796064598023.jpg",
  exteriorLounge: "/src/assets/images/gym_exterior_lounge_1796064598602.jpg",
};

export const gymConfig = {
  // 1. BRAND IDENTITY
  name: "ABCD Fitness Studio",
  shortName: "ABCD",
  tagline: "Build Strength. Build Confidence.",
  logo: {
    // Provide an image path (e.g. "/images/gym/logo.png") or leave null to use the geometric emblem
    imageUrl: null,
    monogram: "AF",
    alt: "ABCD Fitness Studio logo",
  },

  // 2. CONFIGURABLE THEME (Updates CSS variables across the whole site)
  theme: {
    primary: "#B7F34A", // Vibrant athletic lime accent
    primaryHover: "#C8F96E",
    primaryInk: "#0C0D0E", // Dark ink placed on top of the accent color
    background: "#0C0D0E",
    surface: "#141618",
    surfaceElevated: "#1B1E21",
    text: "#F5F6F7",
    muted: "#9DA3AE",
  },

  // 3. SEO & STRUCTURED DATA
  seo: {
    title: "ABCD Fitness Studio — Strength, Conditioning & Personal Training",
    description:
      "Train in a focused strength and functional conditioning environment. Explore equipment, coaching programs, and membership options at ABCD Fitness Studio.",
    cityRegion: "India",
    // Set to true only after updating the real address & hours so Schema.org JSON-LD omits placeholder data
    includeVerifiedLocationInSchema: false,
  },

  // 4. HERO SECTION
  hero: {
    eyebrow: "Strength & Conditioning Studio",
    headline: "Built for disciplined training and lasting strength.",
    description:
      "Calibrated free weights, dedicated conditioning turf, climate-controlled floors, and structured coaching designed for beginners and experienced lifters alike.",
    primaryCta: "Join Now",
    secondaryCta: "Explore the Gym",
    backgroundImage: GENERATED_STOCK_IMAGES.heroArena,
    backgroundAlt:
      "Dark charcoal strength training floor with power racks and Olympic barbells",
  },

  // 5. TRUST & VERIFIED STATISTICS
  // Only items with `verified: true` are rendered on the website.
  // Live Google rating & review count are automatically appended when the Google Places API is configured.
  stats: [
    {
      id: "programs",
      label: "Training Programs",
      value: "8",
      detail: "Structured strength, fat-loss & mobility tracks",
      verified: true,
    },
    {
      id: "facilities",
      label: "Confirmed Training Zones",
      value: "9",
      detail: "Free weights, turf, cardio & recovery amenities",
      verified: true,
    },
    {
      id: "experience",
      label: "Years Operating",
      // Example: Set `verified: true` and update `value` once confirmed with the gym owner
      value: "Update with owner",
      detail: "Confirmed operating tenure",
      verified: false,
    },
    {
      id: "floor-area",
      label: "Training Floor",
      // Example: Set `verified: true` and enter verified sq. ft.
      value: "Update sq. ft.",
      detail: "Air-conditioned studio floor",
      verified: false,
    },
  ],

  // 6. ABOUT THE GYM
  about: {
    heading:
      "A training floor built around focus, biomechanics, and consistency.",
    intro:
      "ABCD Fitness Studio is designed for people who value clean equipment, uncrowded lifting platforms, and practical coaching without noisy gimmicks.",
    story:
      "Replace this paragraph with the gym's founding story—how the studio started, the local neighborhood it serves, and why the owner invested in dedicated strength racks, free weights, and structured floor supervision.",
    mission:
      "Our mission is to make safe, progressive strength training and sustainable daily movement accessible to every member—whether you are stepping into a gym for the first time or preparing for a strength milestone.",
    approach: [
      "Technique-first onboarding before adding heavy load",
      "Balanced programming combining compound strength, conditioning, and joint mobility",
      "Maintained equipment, clear floor etiquette, and approachable floor coaches",
    ],
    owner: {
      isDemoPlaceholder: true,
      name: "[Gym Owner Name]",
      role: "Founder & Head Director",
      quote:
        "Replace this note with a direct quote from the gym owner explaining their commitment to member progress, hygiene, and coaching standards.",
    },
    images: {
      primary: GENERATED_STOCK_IMAGES.exteriorLounge,
      primaryAlt:
        "Modern gym studio architectural exterior and reception lobby at dusk",
      secondary: GENERATED_STOCK_IMAGES.personalTraining,
      secondaryAlt:
        "Strength coach guiding barbell deadlift posture on a lifting platform",
    },
  },

  // 7. CONFIRMED FACILITIES
  // Set `confirmed: false` on any facility this specific gym does NOT offer.
  facilities: [
    {
      id: "strength-training",
      title: "Strength Training Zone",
      description:
        "Commercial power racks, deadlift platforms, plate-loaded machines, and calibrated plates built for progressive overload.",
      icon: "Dumbbell",
      image: GENERATED_STOCK_IMAGES.heroArena,
      featured: true,
      confirmed: true,
    },
    {
      id: "cardio-deck",
      title: "Cardio Equipment Deck",
      description:
        "Curved slat treadmills, Concept-style rowers, ellipticals, and air bikes positioned for steady-state and interval conditioning.",
      icon: "HeartPulse",
      image: GENERATED_STOCK_IMAGES.cardioZone,
      featured: true,
      confirmed: true,
    },
    {
      id: "free-weights",
      title: "Free Weights Bay",
      description:
        "Full dumbbell runs, cast-iron kettlebells, Olympic bars, and heavy-duty adjustable benches with generous lifting clearance.",
      icon: "Weight",
      image: GENERATED_STOCK_IMAGES.freeWeights,
      featured: false,
      confirmed: true,
    },
    {
      id: "functional-turf",
      title: "Functional Training Turf",
      description:
        "Dedicated sprint turf lane equipped with push sleds, battle ropes, plyometric boxes, and suspension rigs.",
      icon: "Flame",
      image: GENERATED_STOCK_IMAGES.functionalTurf,
      featured: false,
      confirmed: true,
    },
    {
      id: "personal-training",
      title: "Personal Training Support",
      description:
        "Dedicated 1-on-1 coaching sessions focused on form mechanics, individualized programming, and steady weekly accountability.",
      icon: "UserCheck",
      image: null,
      featured: false,
      confirmed: true,
    },
    {
      id: "group-sessions",
      title: "Small-Group Conditioning",
      description:
        "Coach-led small-group circuit and mobility sessions scheduled during morning and evening peak windows.",
      icon: "Users",
      image: null,
      featured: false,
      confirmed: true,
    },
    {
      id: "changing-rooms",
      title: "Changing Rooms & Lockers",
      description:
        "Clean, regularly sanitized changing areas with secure day lockers and fresh water refill stations.",
      icon: "ShieldCheck",
      image: null,
      featured: false,
      confirmed: true,
    },
    {
      id: "parking",
      title: "Dedicated Member Parking",
      description:
        "Convenient two-wheeler and four-wheeler parking near the studio entrance for stress-free daily sessions.",
      icon: "Car",
      image: null,
      featured: false,
      confirmed: true,
    },
    {
      id: "air-conditioned",
      title: "Climate-Controlled Floor",
      description:
        "Centralized air conditioning and fresh-air ventilation engineered for comfortable year-round workouts.",
      icon: "Wind",
      image: null,
      featured: false,
      confirmed: true,
    },
  ],

  // 8. TRAINING PROGRAMS
  programs: [
    {
      id: "weight-loss",
      name: "Fat Loss & Body Recomposition",
      level: "All Levels",
      format: "Strength + Metabolic Conditioning",
      shortDescription:
        "Sustainable calorie-burning strength circuits paired with progressive resistance training to preserve lean muscle.",
      details:
        "Structured 4-to-5 day weekly training split combining resistance movements, incline/rower conditioning, and practical habit guidance tailored to your schedule.",
      highlights: [
        "Baseline movement & body composition check-in",
        "Progressive resistance + low-impact cardio intervals",
        "Weekly progression tracking with floor trainers",
      ],
      image: GENERATED_STOCK_IMAGES.cardioZone,
      imagePosition: "object-center",
    },
    {
      id: "muscle-building",
      name: "Hypertrophy & Muscle Building",
      level: "Beginner to Advanced",
      format: "Structured Split Training",
      shortDescription:
        "Volume-calibrated hypertrophy training targeting balanced muscular development, posture, and joint resilience.",
      details:
        "Focused upper/lower or push-pull-legs programming utilizing free weights, cables, and plate-loaded stations with tracked weekly load increments.",
      highlights: [
        "Exercise selection matched to individual leverage",
        "Tempo, range-of-motion, and recovery guidance",
        "Full access to free weights & plate-loaded machines",
      ],
      image: GENERATED_STOCK_IMAGES.freeWeights,
      imagePosition: "object-center",
    },
    {
      id: "strength-training",
      name: "Barbell Strength Training",
      level: "Intermediate & Guided Beginners",
      format: "Compound Lift Progression",
      shortDescription:
        "Master foundational barbell lifts—squat, hinge, press, and pull—with systematic load progression.",
      details:
        "Built around dedicated power racks and Olympic platforms so lifters can develop real-world strength safely with clear technical cues.",
      highlights: [
        "Dedicated squat racks & deadlift platforms",
        "Structured 8-to-12 week strength cycles",
        "Accessory programming for core & posterior chain",
      ],
      image: GENERATED_STOCK_IMAGES.heroArena,
      imagePosition: "object-left",
    },
    {
      id: "personal-training",
      name: "1-on-1 Personal Training",
      level: "Customized",
      format: "Private Coach Sessions",
      shortDescription:
        "Dedicated coaching sessions tailored around your goals, training history, injury considerations, and daily routine.",
      details:
        "Work directly with an assigned studio trainer who manages every rep, load adjustment, warmup sequence, and weekly milestone.",
      highlights: [
        "Individualized workout log & technique feedback",
        "Flexible morning or evening appointment slots",
        "Ideal for beginners, busy professionals & specific goals",
      ],
      image: GENERATED_STOCK_IMAGES.personalTraining,
      imagePosition: "object-top",
    },
    {
      id: "functional-fitness",
      name: "Functional Conditioning",
      level: "All Levels",
      format: "Turf, Sleds & Kettlebells",
      shortDescription:
        "Athletic conditioning combining sled pushes, carries, kettlebell complexes, and core stability work.",
      details:
        "Improve work capacity, rotational stability, and real-world stamina on our dedicated indoor conditioning turf.",
      highlights: [
        "Prowler sleds, battle ropes, kettlebells & plyo boxes",
        "Scalable intensity for every fitness baseline",
        "Builds cardiovascular stamina without monotony",
      ],
      image: GENERATED_STOCK_IMAGES.functionalTurf,
      imagePosition: "object-center",
    },
    {
      id: "general-fitness",
      name: "Everyday General Fitness",
      level: "All Levels",
      format: "3–4 Days / Week",
      shortDescription:
        "Time-efficient 45–60 minute routines designed for working professionals seeking energy, posture, and consistency.",
      details:
        "A sustainable blend of full-body resistance training and cardiovascular movement built to fit around work and family commitments.",
      highlights: [
        "Efficient full-body templates under 60 minutes",
        "Posture and desk-worker upper-back strengthening",
        "Consistent floor support whenever you have questions",
      ],
      image: GENERATED_STOCK_IMAGES.exteriorLounge,
      imagePosition: "object-center",
    },
    {
      id: "beginner-foundation",
      name: "Beginner Foundation Track",
      level: "First-Time Members",
      format: "Guided Onboarding",
      shortDescription:
        "Step-by-step introduction to gym equipment, safe lifting mechanics, and building a confident weekly habit.",
      details:
        "Designed specifically so first-time gym-goers feel comfortable on the floor from day one, removing guesswork around machines and free weights.",
      highlights: [
        "Complete equipment & machine orientation",
        "Simple, repeatable starter workout plan",
        "Supportive, judgement-free floor environment",
      ],
      image: GENERATED_STOCK_IMAGES.freeWeights,
      imagePosition: "object-right",
    },
    {
      id: "mobility-flexibility",
      name: "Mobility & Joint Resilience",
      level: "All Levels",
      format: "Guided Recovery & Movement",
      shortDescription:
        "Targeted hip, thoracic, and shoulder mobility work to unlock better squat depth, cleaner overhead lifts, and pain-free movement.",
      details:
        "Combine active end-range stretching, core bracing drills, and controlled articular rotations to recover faster between strength sessions.",
      highlights: [
        "Pre-lift dynamic warmup blueprints",
        "Hip, ankle, spine & shoulder mobility drills",
        "Complements strength and endurance schedules",
      ],
      image: GENERATED_STOCK_IMAGES.functionalTurf,
      imagePosition: "object-left",
    },
  ],

  // 9. TRAINERS (Template Placeholders — Replace with Verified Coach Details)
  // NEVER invent real certifications or experience; replace bracketed placeholders per gym.
  trainers: [
    {
      id: "coach-1",
      isPlaceholder: true,
      name: "[Head Coach Name]",
      designation: "Head Strength Coach",
      specialization: "Barbell Strength & Hypertrophy",
      experience: "[Insert Verified Years]",
      certifications: "[Insert Verified Certification]",
      bio: "Template profile slot. Replace with the head coach's verified background, coaching philosophy, and training specialties confirmed by the gym owner.",
      photo: GENERATED_STOCK_IMAGES.personalTraining,
      initials: "HC",
    },
    {
      id: "coach-2",
      isPlaceholder: true,
      name: "[Senior Trainer Name]",
      designation: "Functional & Conditioning Coach",
      specialization: "Fat Loss, Turf Conditioning & Mobility",
      experience: "[Insert Verified Years]",
      certifications: "[Insert Verified Certification]",
      bio: "Template profile slot. Replace with the trainer's verified coaching experience, focus areas, and studio photo once provided by the gym.",
      photo: null,
      initials: "FC",
    },
    {
      id: "coach-3",
      isPlaceholder: true,
      name: "[Personal Trainer Name]",
      designation: "Personal Training & Beginner Coach",
      specialization: "Beginner Onboarding & General Fitness",
      experience: "[Insert Verified Years]",
      certifications: "[Insert Verified Certification]",
      bio: "Template profile slot. Update with verified coach credentials, portrait photography, and client focus areas.",
      photo: null,
      initials: "PT",
    },
  ],

  // 10. MEMBERSHIP PLANS (Clearly Marked Demo Placeholders — Edit Per Gym)
  // The Plan Assistant Chatbot reads directly from this exact array!
  membership: {
    isDemoPricing: true,
    pricingDisclaimer:
      "Illustrative template pricing shown for demonstration. Replace amounts, durations, and inclusions in gymConfig.js with the gym's confirmed fee card.",
    currencySymbol: "₹",
    personalTrainingAddonNote:
      "1-on-1 Personal Training packages are quoted separately at the front desk based on weekly session frequency.",
    trialPolicy:
      "Complimentary studio walkthrough and trial workout available by prior appointment via WhatsApp or the enquiry form.",
    plans: [
      {
        id: "monthly",
        name: "Monthly Membership",
        duration: "1 Month",
        price: "₹[Demo: 2,500]",
        numericHint: "Demo placeholder — confirm actual monthly fee with gym",
        billingNote: "Flexible month-to-month access",
        recommended: false,
        bestFor: "Trying the studio or short-term stays",
        features: [
          "Full access to strength, free weights & cardio zones",
          "Functional training turf access during all open hours",
          "General floor trainer assistance",
          "Locker & changing room access",
        ],
        benefits: [
          "Zero long-term lock-in",
          "Initial equipment orientation session",
        ],
      },
      {
        id: "quarterly",
        name: "Quarterly Membership",
        duration: "3 Months",
        price: "₹[Demo: 6,500]",
        numericHint: "Demo placeholder — confirm actual 3-month fee with gym",
        billingNote: "Most chosen for measurable 12-week progress",
        recommended: true,
        bestFor: "Building a consistent 90-day strength or fat-loss habit",
        features: [
          "All Monthly Membership floor & zone access included",
          "Structured 12-week starter workout roadmap",
          "Monthly progress & movement check-in",
          "Priority booking for small-group conditioning batches",
        ],
        benefits: [
          "Lower effective monthly rate than month-to-month",
          "Up to 7-day travel freeze option (subject to gym policy)",
        ],
      },
      {
        id: "annual",
        name: "Annual Membership",
        duration: "12 Months",
        price: "₹[Demo: 19,500]",
        numericHint: "Demo placeholder — confirm actual annual fee with gym",
        billingNote: "Best long-term value for committed members",
        recommended: false,
        bestFor: "Year-round training consistency & maximum savings",
        features: [
          "Unlimited 12-month access to all training zones",
          "Quarterly program updates aligned to your goals",
          "Included small-group conditioning & mobility sessions",
          "Dedicated onboarding & biomechanics assessment",
        ],
        benefits: [
          "Best per-month value across all tiers",
          "Up to 30-day membership freeze option (subject to gym policy)",
          "Complimentary guest pass privileges (confirm count with gym)",
        ],
      },
    ],
  },

  // 11. GOOGLE BUSINESS PROFILE & REVIEWS INTEGRATION
  google: {
    // Replace with the gym's actual Google Place ID (e.g. "ChIJ...")
    // Server reads GOOGLE_PLACES_API_KEY from environment variables—never put API keys here.
    placeId: "YOUR_GOOGLE_PLACE_ID",
    profileUrl:
      "https://www.google.com/maps/search/?api=1&query=fitness+studio+india",
    writeReviewUrl:
      "https://www.google.com/maps/search/?api=1&query=fitness+studio+india",
    // Do NOT hardcode fake ratings here. Leave null unless verified via Google Places API.
    fallbackNote:
      "Live Google rating, total review count, and authentic customer reviews load automatically once the gym's Google Place ID and server-side Google Places API (New) key are configured.",
  },

  // 12. PHOTO GALLERY (12 Curated Items — Easily Replaceable Per Gym)
  // `sourceType`: "stock-demo" indicates temporary stock/demo studio photography.
  // Change to "verified-gym" after shooting and uploading real on-site gym photos.
  galleryConfig: {
    isStockDemoMode: true,
    stockNotice:
      "Showing curated stock studio photography as template placeholders. Replace paths in gymConfig.js with actual on-site gym photographs before client launch.",
    categories: [
      "All",
      "Exterior",
      "Strength",
      "Free Weights",
      "Cardio",
      "Functional",
      "Coaching",
    ],
    items: [
      {
        id: "gal-1",
        src: GENERATED_STOCK_IMAGES.exteriorLounge,
        alt: "Gym exterior architectural facade and reception entrance at twilight",
        caption: "Main Exterior & Reception Entrance",
        category: "Exterior",
        span: "md:col-span-2 md:row-span-2",
        focalClass: "object-center",
        filterClass: "",
        sourceType: "stock-demo",
      },
      {
        id: "gal-2",
        src: GENERATED_STOCK_IMAGES.heroArena,
        alt: "Strength training arena with commercial power racks and platforms",
        caption: "Primary Strength & Rack Arena",
        category: "Strength",
        span: "md:col-span-2 md:row-span-1",
        focalClass: "object-center",
        filterClass: "",
        sourceType: "stock-demo",
      },
      {
        id: "gal-3",
        src: GENERATED_STOCK_IMAGES.freeWeights,
        alt: "Knurled chrome dumbbells and kettlebells along dark concrete wall",
        caption: "Dumbbell & Kettlebell Bay",
        category: "Free Weights",
        span: "md:col-span-1 md:row-span-1",
        focalClass: "object-center",
        filterClass: "",
        sourceType: "stock-demo",
      },
      {
        id: "gal-4",
        src: GENERATED_STOCK_IMAGES.personalTraining,
        alt: "Strength coach spotting and cueing a barbell deadlift session",
        caption: "1-on-1 Barbell Technique Coaching",
        category: "Coaching",
        span: "md:col-span-1 md:row-span-2",
        focalClass: "object-top",
        filterClass: "",
        sourceType: "stock-demo",
      },
      {
        id: "gal-5",
        src: GENERATED_STOCK_IMAGES.cardioZone,
        alt: "Cardio deck with curved treadmills, rowers, and assault air bikes",
        caption: "Cardio Deck & Rowing Ergometers",
        category: "Cardio",
        span: "md:col-span-2 md:row-span-1",
        focalClass: "object-center",
        filterClass: "",
        sourceType: "stock-demo",
      },
      {
        id: "gal-6",
        src: GENERATED_STOCK_IMAGES.functionalTurf,
        alt: "Functional fitness turf lane with prowler sled and plyometric boxes",
        caption: "15-Yard Functional Sled Turf",
        category: "Functional",
        span: "md:col-span-2 md:row-span-1",
        focalClass: "object-center",
        filterClass: "",
        sourceType: "stock-demo",
      },
      {
        id: "gal-7",
        src: GENERATED_STOCK_IMAGES.heroArena,
        alt: "Monochrome architectural detail of Olympic lifting platforms",
        caption: "Olympic Lifting Platforms (Atmosphere)",
        category: "Strength",
        span: "md:col-span-1 md:row-span-1",
        focalClass: "object-left",
        filterClass: "grayscale contrast-125",
        sourceType: "stock-demo",
      },
      {
        id: "gal-8",
        src: GENERATED_STOCK_IMAGES.freeWeights,
        alt: "Close-up of cast-iron kettlebells and stitched training benches",
        caption: "Heavy Bench & Kettlebell Lineup",
        category: "Free Weights",
        span: "md:col-span-1 md:row-span-1",
        focalClass: "object-right",
        filterClass: "contrast-110 brightness-95",
        sourceType: "stock-demo",
      },
      {
        id: "gal-9",
        src: GENERATED_STOCK_IMAGES.cardioZone,
        alt: "Evening conditioning session on curved slat treadmills",
        caption: "Evening Conditioning Floor",
        category: "Cardio",
        span: "md:col-span-1 md:row-span-1",
        focalClass: "object-left",
        filterClass: "saturate-75 contrast-110",
        sourceType: "stock-demo",
      },
      {
        id: "gal-10",
        src: GENERATED_STOCK_IMAGES.functionalTurf,
        alt: "Steel functional training rig and battle ropes lane",
        caption: "Rig Frame & Conditioning Tools",
        category: "Functional",
        span: "md:col-span-1 md:row-span-1",
        focalClass: "object-left",
        filterClass: "grayscale contrast-115",
        sourceType: "stock-demo",
      },
      {
        id: "gal-11",
        src: GENERATED_STOCK_IMAGES.personalTraining,
        alt: "Coach monitoring deadlift posture and spine alignment",
        caption: "Guided Floor Coaching Session",
        category: "Coaching",
        span: "md:col-span-1 md:row-span-1",
        focalClass: "object-center",
        filterClass: "grayscale contrast-125",
        sourceType: "stock-demo",
      },
      {
        id: "gal-12",
        src: GENERATED_STOCK_IMAGES.exteriorLounge,
        alt: "Warm illuminated reception lounge and member check-in desk",
        caption: "Member Lounge & Check-In Desk",
        category: "Exterior",
        span: "md:col-span-2 md:row-span-1",
        focalClass: "object-right",
        filterClass: "contrast-105",
        sourceType: "stock-demo",
      },
    ],
  },

  // 13. WHY CHOOSE US
  whyChooseUs: [
    {
      index: "01",
      title: "Attentive Floor Coaches",
      description:
        "Trainers actively supervise form, spot compound lifts, and answer programming questions rather than standing idle at the desk.",
      icon: "Award",
    },
    {
      index: "02",
      title: "Commercial-Grade Equipment",
      description:
        "Well-maintained power racks, knurled bars, calibrated plates, and smooth cable stacks engineered for safe daily progression.",
      icon: "Wrench",
    },
    {
      index: "03",
      title: "Personalized Workout Guidance",
      description:
        "Structured onboarding and tailored training splits aligned with your schedule, mobility, and strength baseline.",
      icon: "Compass",
    },
    {
      index: "04",
      title: "Welcoming, Focused Culture",
      description:
        "Respectful gym etiquette where beginners feel supported and serious lifters have room to train without distractions.",
      icon: "Users",
    },
    {
      index: "05",
      title: "Transparent Membership Options",
      description:
        "Clear Monthly, Quarterly, and Annual plans with straightforward inclusions and zero hidden renewal surprises.",
      icon: "CalendarCheck",
    },
    {
      index: "06",
      title: "Hygienic, Climate-Controlled Space",
      description:
        "Scheduled floor sanitization, ventilated air conditioning, clean changing areas, and organized weight racks.",
      icon: "Sparkles",
    },
  ],

  // 14. TRANSFORMATION / SUCCESS STORIES (Demonstration Placeholders Only)
  // NEVER invent real member names, photos, or medical/weight-loss outcomes.
  successStories: {
    isDemoMode: true,
    disclaimer:
      "Demonstration layout only. Real member stories and before/after photographs are published strictly after written member authorization is provided by the gym.",
    stories: [
      {
        id: "story-1",
        isPlaceholder: true,
        memberName: "[Authorized Member Name]",
        programTag: "Strength & Consistency Track",
        achievement: "[Insert Verified Member Milestone & Timeframe]",
        testimonial:
          "Placeholder testimonial slot. Replace only with an authentic, member-approved quote describing their training routine and coaching experience at this studio.",
      },
      {
        id: "story-2",
        isPlaceholder: true,
        memberName: "[Authorized Member Name]",
        programTag: "Beginner Foundation & Mobility",
        achievement: "[Insert Verified Member Milestone & Timeframe]",
        testimonial:
          "Placeholder testimonial slot. Replace with a verified member's own words once signed photo and testimonial consent is obtained.",
      },
      {
        id: "story-3",
        isPlaceholder: true,
        memberName: "[Authorized Member Name]",
        programTag: "1-on-1 Personal Training",
        achievement: "[Insert Verified Member Milestone & Timeframe]",
        testimonial:
          "Placeholder testimonial slot. Update with verified progress notes, approved photography, and authentic member feedback.",
      },
    ],
  },

  // 15. FREQUENTLY ASKED QUESTIONS
  faqs: [
    {
      question: "What membership plans are available?",
      answer:
        "We offer Monthly, Quarterly (3-month), and Annual (12-month) memberships, plus optional 1-on-1 Personal Training packages. Current confirmed fees can be requested via WhatsApp, our Plan Assistant chat, or at the reception desk.",
    },
    {
      question: "Do you provide 1-on-1 personal training?",
      answer:
        "Yes. Dedicated personal training is available in morning and evening slots. Your trainer handles exercise selection, form cues, progressive load tracking, and schedule adjustments tailored to your goals.",
    },
    {
      question: "Is the gym suitable for complete beginners?",
      answer:
        "Absolutely. Every new member receives an equipment orientation and a beginner-friendly foundation routine so you know exactly how to warm up, use machines safely, and build consistency from week one.",
    },
    {
      question: "What are your opening hours?",
      answer:
        "Template hours are Monday to Saturday, 5:30 AM – 10:00 PM, and Sunday, 7:00 AM – 2:00 PM. Update these exact timings in gymConfig.js to match your gym's schedule.",
    },
    {
      question: "Can I visit the gym or book a trial session before joining?",
      answer:
        "Yes. You can schedule a guided studio tour and trial session by submitting the enquiry form below or messaging us directly on WhatsApp.",
    },
    {
      question: "What facilities are included with a standard membership?",
      answer:
        "Standard memberships include access to the strength training racks, free weights bay, cardio deck, functional turf, changing rooms with day lockers, air-conditioned floor, and member parking.",
    },
    {
      question:
        "How can I contact the gym for fee details or corporate enquiries?",
      answer:
        "Click the WhatsApp button anywhere on this page for an instant pre-filled enquiry, call our reception desk, or fill out the contact form in the Contact section.",
    },
  ],

  // 16. CONTACT, LOCATION & HOURS
  contact: {
    isPlaceholderAddress: true,
    addressLine1: "[Plot / Building No., Main Road, Locality]",
    addressLine2: "[City, State – PIN Code, India]",
    fullAddress:
      "[Plot / Building No., Main Road, Locality, City, State – PIN, India]",
    phoneDisplay: "+91 98000 00000 (Demo)",
    phoneHref: "+919800000000",
    // Digits only with country code (no + or spaces) for https://wa.me/ links
    whatsappNumber: "919800000000",
    email: "hello@ABCDfitness-demo.in",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gym+Fitness+Studio+India",
    // Standard Google Maps embed URL (replace query/place with actual gym location)
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Bengaluru,%20India&t=&z=13&ie=UTF8&iwloc=&output=embed",
    openingHours: [
      { days: "Monday – Saturday", hours: "05:30 AM – 10:00 PM" },
      { days: "Sunday", hours: "07:00 AM – 02:00 PM" },
      { days: "Public Holidays", hours: "Confirm on WhatsApp" },
    ],
    enquiryEndpoint: "/api/enquiries",
  },

  // 17. SOCIAL LINKS
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    googleBusiness:
      "https://www.google.com/maps/search/?api=1&query=fitness+studio+india",
  },

  // 18. PLAN ASSISTANT CHATBOT CONFIGURATION
  chatbot: {
    enabled: true,
    assistantName: "Membership & Plan Assistant",
    welcomeMessage:
      "Ask me about our Monthly, Quarterly, or Annual membership plans, personal training, facilities, or opening hours. I answer directly from the gym's configured plan sheet.",
    quickPrompts: [
      "What membership plans do you offer?",
      "Which plan is best for a beginner?",
      "Compare Quarterly vs Annual plan",
      "What are the gym timings & facilities?",
    ],
    // Optional extra notes fed directly into the chatbot (owners can add seasonal offers, couple plans, student discounts here!)
    extraPlanNotes:
      "Student & couple membership inquiries: Ask at reception or WhatsApp for current seasonal eligibility. Personal training is available as an add-on to any active membership.",
  },

  // 19. FOOTER & LEGAL
  footer: {
    description:
      "A focused strength, conditioning, and personal coaching studio designed for clean training and consistent results.",
    copyrightHolder: "ABCD Fitness Studio",
  },
};
