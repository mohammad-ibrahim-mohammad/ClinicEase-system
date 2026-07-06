/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const INITIAL_CLINICS = [
  {
    id: "dentacare-studio",
    name: "DentaCare Dental Studio",
    specialty: "Dentistry",
    description: "Welcome to DentaCare Dental Studio, where we combine state-of-the-art dental technology with a warm, patient-first approach. Our expert team offers a comprehensive suite of dental services—from gentle family cleanings and restorative fillings to cosmetic teeth whitening and Invisalign. Our clinic is meticulously designed with a soothing color palette, custom lighting, and relaxing treatment chairs to ensure your comfort at every step.",
    rating: 4.8,
    reviewCount: 42,
    location: "404 Alpine Ridge Rd, Suite A, Metroville",
    price: "$90 - $180",
    phone: "+1 (555) 743-3682",
    email: "reception@dentacarestudio.com",
    hours: "08:00 AM - 05:00 PM (Mon - Sat)",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&h=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1460150031254-ca1565ec9823?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1579684389781-818977a5e22e?auto=format&fit=crop&w=600&h=450&q=80"
    ],
    reviews: [
      {
        id: "r1",
        patientName: "Eleanor Vance",
        rating: 5,
        date: "2026-05-18",
        text: "The absolute best dental experience I have ever had! The studio is exceptionally clean and looks like a boutique hotel. Dr. Sarah was extremely detail-oriented and walked me through my digital X-ray scan step-by-step. Absolutely pain-free!"
      },
      {
        id: "r2",
        patientName: "Marcus Thorne",
        rating: 4,
        date: "2026-05-12",
        text: "Staff was very welcoming. I got my teeth cleaned and dental crown polished. Dr. Sarah did a fast, thorough job. The scheduling was a breeze through their portal."
      },
      {
        id: "r3",
        patientName: "Sophia Martinez",
        rating: 5,
        date: "2026-05-01",
        text: "I used to have terrible dental anxiety, but DentaCare made me feel totally at ease. From the noise-cancelling headphones to the lavender diffusers, they really care about comfort."
      }
    ],
    availableSlots: ["08:30 AM", "09:30 AM", "10:30 AM", "11:30 AM", "02:00 PM", "03:00 PM", "04:00 PM"]
  },
  {
    id: "pediacomplete-care",
    name: "PediaComplete Children's Clinic",
    specialty: "Pediatrics",
    description: "At PediaComplete, we understand that children are not just miniature adults. They require pediatric-specific medical understanding and a gentle, reassuring environment. Our bright, colorful, playground-inspired clinic welcomes young patients and their guardians. We provide exhaustive services including developmental milestone tracking, routine vaccinations, school physicals, and specialized pediatric nutritional advice.",
    rating: 4.9,
    reviewCount: 38,
    location: "102 Sunshine Parkway, Suite B, Greenfield",
    price: "$100 - $150",
    phone: "+1 (555) 321-7890",
    email: "care@pediacomplete.org",
    hours: "09:00 AM - 06:00 PM (Mon - Fri)",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1200&h=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&h=450&q=80"
    ],
    reviews: [
      {
        id: "r4",
        patientName: "Dr. Arthur Pendelton",
        rating: 5,
        date: "2026-05-19",
        text: "Outstanding pediatric care. Dr. Rachel has an incredible way with toddlers. My daughter was always terrified of stethoscopes, but Dr. Rachel made it a game and she was giggling the whole time. High-quality clinical standards!"
      },
      {
        id: "r5",
        patientName: "Diana Ross",
        rating: 5,
        date: "2026-05-10",
        text: "Beautiful clinic, very child-friendly with books and interactive developmental toys in the reception corner. Spotless sanitation and quick registration. Truly recommended for all parents."
      }
    ],
    availableSlots: ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "03:00 PM", "04:30 PM", "05:00 PM"]
  },
  {
    id: "cardio-vanguard",
    name: "CardioVanguard & Vascular Institute",
    specialty: "Cardiology",
    description: "CardioVanguard & Vascular Institute stands at the forefront of preventative and interventional cardiology. Equipped with cutting-edge non-invasive diagnostic capabilities—including high-resolution 3D echocardiography, continuous cardiac telemetry, and ambulatory stress test beds. Our double-board-certified cardiologists specialize in high-blood-pressure management, arrhythmia monitoring, and comprehensive stroke risk reductions.",
    rating: 4.7,
    reviewCount: 31,
    location: "888 Medical Center Plaza, Floor 4, Metroville",
    price: "$200 - $350",
    phone: "+1 (555) 998-1122",
    email: "info@cardiovanguard.org",
    hours: "08:00 AM - 04:00 PM (Mon - Fri)",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&h=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1530026405186-ed1eaae6bbaf?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1504813184591-015578c77df5?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&h=450&q=80"
    ],
    reviews: [
      {
        id: "r6",
        patientName: "Frank Sterling",
        rating: 5,
        date: "2026-05-15",
        text: "The clinical depth here is astonishing. I went in for a complex cardiac stress evaluation. The nurses were incredibly supportive, explaining every monitoring patch. Dr. Thomas has an academic background yet communicates in a direct, easy-to-understand manner."
      },
      {
        id: "r7",
        patientName: "Clara Henderson",
        rating: 4,
        date: "2026-04-28",
        text: "Very thorough analysis of my hypertension symptoms. We devised a clear, manageable nutrition and pharmaceutical regimen. The doctor actually listens to patient concerns."
      }
    ],
    availableSlots: ["08:30 AM", "10:00 AM", "11:00 AM", "01:30 PM", "02:30 PM", "03:30 PM"]
  },
  {
    id: "derma-sheen-clinic",
    name: "DermaSheen Aesthetic & Medical Dermatology",
    specialty: "Dermatology",
    description: "Welcome to DermaSheen, the ultimate sanctuary for your skin's health and beauty. We treat complex medical conditions such as eczema, psoriasis, and persistent acne with advanced therapeutic dermatology. Additionally, we offer custom-tailored cosmetic programs including clinical chemical peels, micro-needling, laser skin resurfacing, and high-hydration facials under medical guidance.",
    rating: 4.8,
    reviewCount: 56,
    location: "712 Silk Oak Ave, Suite C, West Hills",
    price: "$110 - $220",
    phone: "+1 (555) 441-2334",
    email: "skin@dermasheen.com",
    hours: "09:00 AM - 05:30 PM (Mon - Sat)",
    image: "https://images.unsplash.com/photo-1614859324967-bdf461fec769?auto=format&fit=crop&w=1200&h=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1552693673-1bf9582f89af?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&h=450&q=80"
    ],
    reviews: [
      {
        id: "r8",
        patientName: "Alice Montgomery",
        rating: 5,
        date: "2026-05-17",
        text: "Absolutely stunning clinic! Beautiful sleek white interior with minimalist touches. Dr. Elena cleared my dermatitis flare-ups within a single week of the prescribed topical recovery serum. Highly recommend!"
      },
      {
        id: "r9",
        patientName: "Liam Sterling",
        rating: 5,
        date: "2026-05-05",
        text: "I visit monthly for clinical facials. The therapists are certified skin specialists who analyze your skin barrier using digital diagnostic setups. Phenomenal service."
      }
    ],
    availableSlots: ["09:00 AM", "10:30 AM", "11:30 AM", "01:30 PM", "02:30 PM", "03:30 PM", "04:30 PM"]
  },
  {
    id: "apex-family-wellness",
    name: "Apex Family Medicine & Integrative Wellness",
    specialty: "General Practice",
    description: "Apex Wellness offers holistic primary care servicing patients of all ages and backgrounds. Guided by family practitioners who value the long-term therapeutic bond, we prioritize preventatives, regular checkups, chronic health tracking, annual vaccinations, and physical exams. Our beautiful, serene medical office is designed to make primary medical consultations calming and informative.",
    rating: 4.6,
    reviewCount: 65,
    location: "302 Cedar Boulevard, Greenfield",
    price: "$80 - $130",
    phone: "+1 (555) 124-5231",
    email: "hello@apexwellness.org",
    hours: "08:00 AM - 06:00 PM (Mon - Sat)",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&h=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1631815541568-dd40f2de1f42?auto=format&fit=crop&w=600&h=450&q=80"
    ],
    reviews: [
      {
        id: "r10",
        patientName: "Robert Miller",
        rating: 5,
        date: "2026-05-11",
        text: "Finding a primary care doctor who takes time to understand your lifestyle and sleep cycle is rare. Dr. Jonathan is incredibly compassionate, humble, and never rushes. The entire family comes here."
      },
      {
        id: "r11",
        patientName: "Sonia G.",
        rating: 4,
        date: "2026-04-19",
        text: "Clean, professional, and well-managed family doctor. Very short wait times in the waiting room, and staff made submitting insurance paperless."
      }
    ],
    availableSlots: ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"]
  },
  {
    id: "kinetic-orthopedics",
    name: "Kinetic Orthopedics & Joint Recovery Center",
    specialty: "Orthopedics",
    description: "Our mission is to help you reclaim your pain-free mobility. At Kinetic Orthopedics, we treat structural joint conditions, bone fractures, ligament issues, sports injuries, and spinal discomforts. Combining skeletal surgical knowledge with cutting-edge on-site physical therapists, we customize complete recovery paths to safely and comprehensively increase your healthy range of motion.",
    rating: 4.9,
    reviewCount: 34,
    location: "411 Ridge Plaza, Suite F, West Hills",
    price: "$150 - $280",
    phone: "+1 (555) 789-9876",
    email: "mobility@kineticortho.com",
    hours: "08:00 AM - 05:00 PM (Mon - Fri)",
    image: "https://images.unsplash.com/photo-1504813184591-015578c77df5?auto=format&fit=crop&w=1200&h=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&h=450&q=80",
      "https://images.unsplash.com/photo-1517817748493-49ec54a32465?auto=format&fit=crop&w=600&h=450&q=80"
    ],
    reviews: [
      {
        id: "r12",
        patientName: "Jared Vance",
        rating: 5,
        date: "2026-05-14",
        text: "Dr. Anthony and his senior therapist are magic workers. I ruptured my Achilles tendon playing tennis and feared I would walk with permanent limp. Six months of their meticulously targeted physiotherapy and I am back on the courts. Unbelievable precision!"
      },
      {
        id: "r13",
        patientName: "Gail Porter",
        rating: 5,
        date: "2026-05-03",
        text: "The absolute gold standard in biomechanical diagnostics! Their gait-analysis scanners pinpoint pressure imbalances perfectly. Very warm receptionists too."
      }
    ],
    availableSlots: ["08:30 AM", "09:30 AM", "11:00 AM", "01:30 PM", "02:30 PM", "04:00 PM"]
  }
];

export const SPECIALTIES = [
  "All Specialties",
  "Dentistry",
  "Pediatrics",
  "Cardiology",
  "Dermatology",
  "General Practice",
  "Orthopedics"
];
