// ==========================================
// CLINICS DATA & THEME HELPER MAPPINGS
// ==========================================

export const CLINICS_DATA = [
  {
    clinicAddress: {
      coordinates: [30.0131, 31.2089],
      address: "٢٢ مدينة نصر، القاهرة، مصر",
      description: "بالقرب من سيتي ستارز مول",
      type: "Point"
    },
    _id: "6a05d179d375112fc83cadb0",
    name: "عيادة مومو لطب العظام",
    phone: ["+201889900112", "+201990011223"],
    specialization: "#طب_العظام",
    consultationFee: 100,
    bio: "عيادة تخصصية متطورة لتقديم خدمات جراحة العظام، المفاصل، وإصابات الملاعب بأحدث التقنيات.",
    ratingsAverage: 4.8,
    ratingsQuantity: 12,
    images: [],
    isAvailable: true,
    doctors: ["69afeeee1234567890abcd51", "69afeeee1234567890abcd52"],
    createdAt: "2026-05-14T13:43:21.070Z",
    updatedAt: "2026-05-15T08:37:07.310Z",
    id: "6a05d179d375112fc83cadb0"
  },
  {
    clinicAddress: {
      coordinates: [30.0131, 31.2089],
      address: "٢٢ مدينة نصر، القاهرة، مصر",
      description: "بالقرب من سيتي ستارز مول",
      type: "Point"
    },
    _id: "6a05d16ed375112fc83cadad",
    name: "عيادة مرسيدس للجلدية والتجميل",
    phone: ["+201889900112", "+201990011223"],
    specialization: "#الجلدية_والتجميل",
    consultationFee: 200,
    bio: "أحدث التقنيات العلاجية للأمراض الجلدية، الليزر، وتنسيق المظهر تحت إشراف نخبة من الاستشاريين.",
    ratingsAverage: 4.2,
    ratingsQuantity: 8,
    images: [],
    isAvailable: true,
    doctors: ["69afeeee1234567890abcd51", "69afeeee1234567890abcd52"],
    createdAt: "2026-05-14T13:43:10.904Z",
    updatedAt: "2026-05-15T08:37:36.750Z",
    id: "6a05d16ed375112fc83cadad"
  },
  {
    clinicAddress: {
      coordinates: [30.0131, 31.2089],
      address: "٢٢ مدينة نصر، القاهرة، مصر",
      description: "بالقرب من سيتي ستارز مول",
      type: "Point"
    },
    _id: "6a05d15dd375112fc83cadaa",
    name: "عيادة موناكو لطب الأطفال",
    phone: ["+201889900112", "+201990011223"],
    specialization: "#طب_الأطفال",
    consultationFee: 400,
    bio: "رعاية صحية متكاملة لحديثي الولادة والأطفال واليافعين، مع برامج تطعيمات ونمو دورية متخصصة.",
    ratingsAverage: 4.9,
    ratingsQuantity: 15,
    images: [],
    isAvailable: false,
    doctors: ["69afeeee1234567890abcd51", "69afeeee1234567890abcd52"],
    createdAt: "2026-05-14T13:42:53.055Z",
    updatedAt: "2026-05-15T08:38:00.142Z",
    id: "6a05d15dd375112fc83cadaa"
  },
  {
    clinicAddress: {
      coordinates: [30.0131, 31.2089],
      address: "٢٢ مدينة نصر، القاهرة، مصر",
      description: "بالقرب من سيتي ستارز مول",
      type: "Point"
    },
    _id: "6a05d157d375112fc83cada7",
    name: "عيادة هارت للمخ والأعصاب",
    phone: ["+201889900112", "+201990011223"],
    specialization: "#طب_المخ_والأعصاب",
    consultationFee: 350,
    bio: "تشخيص وعلاج الاضطرابات العصبية، الصداع المزمن، وآلام الظهر والعمود الفقري بواسطة خبراء متميزين.",
    ratingsAverage: 4.7,
    ratingsQuantity: 10,
    images: [],
    isAvailable: false,
    doctors: ["69afeeee1234567890abcd51", "69afeeee1234567890abcd52"],
    createdAt: "2026-05-14T13:42:47.444Z",
    updatedAt: "2026-05-15T08:38:25.589Z",
    id: "6a05d157d375112fc83cada7"
  },
  {
    clinicAddress: {
      coordinates: [30.0131, 31.2089],
      address: "٢٢ مدينة نصر، القاهرة، مصر",
      description: "بالقرب من سيتي ستارز مول",
      type: "Point"
    },
    _id: "69f8c0c5bfb2738c28643ac3",
    name: "مركز رعاية القلب المتكامل",
    phone: ["+201889900112", "+201990011223"],
    specialization: "#أمراض_القلب",
    consultationFee: 450,
    bio: "رعاية وعلاج أمراض القلب والأوعية الدموية، رسم القلب بالمجهود، ومراقبة الضغط بأحدث النظم الطبية.",
    ratingsAverage: 4.5,
    ratingsQuantity: 18,
    images: [],
    isAvailable: false,
    doctors: ["69afeeee1234567890abcd51", "69afeeee1234567890abcd52"],
    createdAt: "2026-05-04T15:52:37.528Z",
    updatedAt: "2026-05-17T16:26:13.501Z",
    imageCover: "clinic-69f8c0c5bfb2738c28643ac3-1777910001438-cover.jpeg",
    id: "69f8c0c5bfb2738c28643ac3"
  }
];

// Map specializations to beautiful soft theme colors with Clean Minimalism
export const getSpecialtyColors = (spec) => {
  switch (spec) {
    case "#طب_العظام":
      return { bg: "#f5f3ff", text: "#6d28d9", border: "#ddd6fe" }; // Purple
    case "#الجلدية_والتجميل":
      return { bg: "#fdf2f8", text: "#be185d", border: "#fbcfe8" }; // Pink
    case "#طب_الأطفال":
      return { bg: "#ecfdf5", text: "#047857", border: "#a7f3d0" }; // Emerald
    case "#طب_المخ_والأعصاب":
      return { bg: "#fff7ed", text: "#c2410c", border: "#ffedd5" }; // Orange
    case "#أمراض_القلب":
      return { bg: "#f0f9ff", text: "#0369a1", border: "#bae6fd" }; // Sky Blue
    default:
      return { bg: "#f8fafc", text: "#475569", border: "#cbd5e1" }; // Gray
  }
};

// Map specializations to high quality medical context Unsplash covers
export const getSpecialtyImage = (spec) => {
  switch (spec) {
    case "#طب_العظام":
      return "https://images.unsplash.com/photo-1530026405186-ed1eaae6bbdb?q=80&w=600&auto=format&fit=crop";
    case "#الجلدية_والتجميل":
      return "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop";
    case "#طب_الأطفال":
      return "https://images.unsplash.com/photo-1502740479796-61dd98275cc1?q=80&w=600&auto=format&fit=crop";
    case "#طب_المخ_والأعصاب":
      return "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=600&auto=format&fit=crop";
    case "#أمراض_القلب":
      return "https://images.unsplash.com/photo-1579684389782-64d84b5e901d?q=80&w=600&auto=format&fit=crop";
    default:
      return "https://images.unsplash.com/photo-1586773860418-d3b3df975662?q=80&w=600&auto=format&fit=crop";
  }
};
