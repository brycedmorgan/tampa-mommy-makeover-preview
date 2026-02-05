// ============================================
// TAMPA MOMMY MAKEOVER / SYNERGYMD - PREVIEW SITE
// ============================================
// Customized for Dr. Joseph Brown | Tampa, FL
// ============================================

const SITE_CONFIG = {
  practiceName: "Tampa Mommy Makeover",
  doctorName: "Dr. Joseph M. Brown",
  doctorCredentials: "MD, FACS",
  doctorTitle: "Board-Certified Plastic Surgeon",
  tagline: "Get Your Pre-Baby Body Back",

  phone: "(813) 555-0123",
  phoneClean: "8135550123",
  email: "info@tampamommymakeover.com",

  address: {
    street: "4700 N Habana Ave, Suite 300",
    city: "Tampa",
    state: "FL",
    zip: "33614",
    full: "4700 N Habana Ave, Suite 300, Tampa, FL 33614"
  },

  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3520!2d-82.5!3d28.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDAwJzAwLjAiTiA4MsKwMzAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1234567890",

  hours: {
    weekdays: "Monday - Friday: 9:00 AM - 5:00 PM",
    saturday: "Saturday: By Appointment",
    sunday: "Sunday: Closed"
  },

  social: {
    facebook: "https://facebook.com/tampamommymakeover",
    instagram: "https://instagram.com/tampamommymakeover",
    youtube: "",
    tiktok: "",
    realself: ""
  },

  seo: {
    primaryCity: "Tampa",
    primaryState: "FL",
    serviceArea: "Tampa, St. Petersburg, Clearwater, Brandon, Wesley Chapel, Lakeland, Sarasota",
    homeMetaDescription: "Tampa Mommy Makeover - Board-certified plastic surgeon Dr. Joseph Brown specializes in mommy makeovers, tummy tucks, breast surgery & BBL. Free consultations. Financing available.",
    businessType: "PlasticSurgery"
  },

  about: {
    shortBio: "Dr. Joseph M. Brown is a board-certified plastic surgeon who scored in the top 4% on his certification exam. With training at Rutgers Medical School and Ohio State University, he combines technical precision with genuine compassion. Dr. Brown treats every patient like family, ensuring personalized care and natural-looking results.",
    credentials: [
      "Board Certified by the American Board of Plastic Surgery (Top 4%)",
      "Fellow of the American College of Surgeons (FACS)",
      "Tampa Magazine Top Docs",
      "Ohio State University Outstanding Teaching Award (2x winner)"
    ],
    education: [
      "Rutgers University - Medical Degree (Top 10% of class)",
      "Ohio State University - Integrated Plastic Surgery Residency",
      "Alpha Omega Alpha Honor Medical Society"
    ]
  },

  services: {
    breast: {
      enabled: true,
      procedures: {
        augmentation: true,
        lift: true,
        reduction: true,
        revision: true,
        implantRemoval: true,
        maleBreastReduction: false
      }
    },
    body: {
      enabled: true,
      procedures: {
        tummyTuck: true,
        liposuction: true,
        mommyMakeover: true,
        bodyLift: false,
        armLift: true,
        thighLift: false,
        buttockAugmentation: true
      }
    },
    face: {
      enabled: true,
      procedures: {
        facelift: true,
        neckLift: false,
        eyelidSurgery: true,
        browLift: true,
        rhinoplasty: true,
        chinAugmentation: true,
        earSurgery: false
      }
    },
    nonSurgical: {
      enabled: true,
      procedures: {
        botox: true,
        fillers: true,
        laserTreatments: true,
        skincare: true
      }
    }
  },

  testimonials: [
    {
      name: "Michelle K.",
      procedure: "Mommy Makeover",
      rating: 5,
      text: "Dr. Brown gave me back my confidence after three kids. The incisions are paper thin, straight, and after 6 months completely healed. He listened and did exactly what I asked for - a natural look.",
      location: "Tampa, FL"
    },
    {
      name: "Stephanie R.",
      procedure: "Breast Reduction",
      rating: 5,
      text: "Within seconds of meeting Dr. Brown, I knew I made the right choice. He took his time to answer all my questions and made me feel safe. I'm in love with my results!",
      location: "St. Petersburg, FL"
    },
    {
      name: "Lauren M.",
      procedure: "Tummy Tuck",
      rating: 5,
      text: "Recovery was a breeze, very little pain. Dr. Brown and his team were always available via text or call. Professional and caring from start to finish.",
      location: "Clearwater, FL"
    }
  ],

  showGallery: true,
  galleryDisclaimer: "Individual results may vary. Photos are of actual patients who have given consent for their use.",

  financing: {
    enabled: true,
    providers: ["CareCredit", "Prosper Healthcare Lending", "PatientFi"],
    text: "Mommy makeover starting at $16,800. Flexible financing options available. Free consultations."
  },

  colors: {
    primary: "#2d4a3e",      // Tropical green
    secondary: "#f4a261",    // Warm coral
    accent: "#4a9079",       // Sea foam
    text: "#333333",
    lightBg: "#fdfbf7",
    white: "#ffffff"
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITE_CONFIG;
}
