export type Course = {
  slug: string;
  title: string;
  category:
    | "Сүлжээ"
    | "Аюулгүй байдал"
    | "Хөгжүүлэлт"
    | "Дата & AI"
    | "Cloud & DevOps";
  level: "Анхан" | "Дунд" | "Ахисан";
  duration: string;
  price: number;
  summary: string;
  description: string;
  outcomes: string[];
  syllabus: { title: string; topics: string[] }[];
  instructor: string;
  logo?: string;
  info?: {
    startDate: string;
    scheduledDate: string;
    schedule: string;
    format: string;
    certificate: string;
  };
  audience?: string[];
  instructorBio?: string;
};

export const categories = [
  "Бүгд",
  "Сүлжээ",
  "Аюулгүй байдал",
  "Хөгжүүлэлт",
  "Дата & AI",
  "Cloud & DevOps",
] as const;

export const courses: Course[] = [
  {
    slug: "network-fundamentals",
    title: "Сүлжээний суурь сургалт",
    category: "Сүлжээ",
    level: "Анхан",
    duration: "8 долоо хоног",
    price: 650000,
    summary:
      "IP сүлжээ, routing, switching-ийн үндсийг практик лабораторитойгоор эзэмшинэ.",
    description:
      "Сүлжээний инженерээр ажиллахыг хүсэгч, IT-ийн салбарт шинээр орж буй хүмүүст зориулсан суурь сургалт. Онолыг бодит лабораторийн даалгавартай хослуулан заана.",
    outcomes: [
      "OSI болон TCP/IP загварыг ойлгож тайлбарлах",
      "IPv4 хаяглалт, subnetting хийх",
      "Switch, router-ийг үндсэн түвшинд тохируулах",
      "VLAN, static болон dynamic routing-ийг турших",
    ],
    syllabus: [
      {
        title: "Сүлжээний үндэс",
        topics: ["OSI / TCP-IP", "Ethernet, MAC", "IPv4 хаяглалт"],
      },
      {
        title: "Switching",
        topics: ["VLAN, trunk", "Spanning Tree", "EtherChannel"],
      },
      { title: "Routing", topics: ["Static route", "OSPF", "NAT, DHCP"] },
      {
        title: "Практик төсөл",
        topics: ["Салбар оффисын сүлжээ", "Алдаа илрүүлэх", "Баримтжуулалт"],
      },
    ],
    instructor: "Б. Ганбаатар",
    logo: "/photo/ccna.png",
  },
  {
    slug: "cyber-security-essentials",
    title: "Кибер аюулгүй байдлын үндэс",
    category: "Аюулгүй байдал",
    level: "Дунд",
    duration: "10 долоо хоног",
    price: 890000,
    summary:
      "Эрсдэлийн үнэлгээ, халдлагын төрөл, хамгаалалтын арга хэрэгслийг лабораторид судална.",
    description:
      "Мэдээллийн аюулгүй байдлын салбарт мэргэжил олж авах гол суурь мэдлэгийг өгнө. Халдагч болон хамгаалагчийн хоёр талаас нь харж сурна.",
    outcomes: [
      "Түгээмэл халдлагын төрлүүдийг ялгах",
      "Эмзэг байдлын сканнер ажиллуулж тайлан гаргах",
      "Лог шинжилгээ хийж, үйл явдлыг илрүүлэх",
      "Байгууллагын аюулгүй байдлын бодлого боловсруулах",
    ],
    syllabus: [
      {
        title: "Аюулгүй байдлын суурь",
        topics: ["CIA triad", "Эрсдэлийн удирдлага", "Стандартууд"],
      },
      {
        title: "Халдлага ба хамгаалалт",
        topics: ["Web халдлага", "Сүлжээний халдлага", "Social engineering"],
      },
      {
        title: "Хяналт ба илрүүлэлт",
        topics: ["SIEM", "Лог шинжилгээ", "Incident response"],
      },
    ],
    instructor: "Д. Тэмүүлэн",
    logo: "/photo/ceh.png",
  },
  {
    slug: "cissp",
    title: "CISSP - Мэдээллийн аюулгүй байдлын мэргэжилтний бэлтгэл",
    category: "Аюулгүй байдал",
    level: "Ахисан",
    duration: "Удахгүй зарлана",
    logo: "/photo/cissp.jpg",
    price: 0, // 0 бол "Үнийн санал авах" гэж харагдана
    summary:
      "ISC2 CISSP шалгалтын 8 domain-ийг бүрэн хамарсан бэлтгэл сургалт.",
    description:
      "CISSP (Certified Information Systems Security Professional) нь ISC2-ийн олон улсад хүлээн зөвшөөрөгдсөн мэдээллийн аюулгүй байдлын мэргэшлийн сертификат. Сургалтаар аюулгүй байдлын эрсдэл, архитектур, хандалтын удирдлага, үйл ажиллагааны чиглэлийн мэдлэгийг системтэй эзэмшиж, шалгалтад бэлтгэнэ.",
    info: {
      startDate: "Удахгүй зарлана",
      scheduledDate: "Удахгүй зарлана",
      schedule: "Удахгүй зарлана",
      format: "Танхим / Онлайн",
      certificate: "ISC2 CISSP",
    },
    audience: [
      "Security Consultant",
      "Security Architect",
      "Security Analyst",
      "IT менежер, IT захирал",
      "Мэдээллийн аюулгүй байдлын мэргэжилтэн",
    ],
    outcomes: [
      "CISSP шалгалтад бэлтгэх",
      "Аюулгүй байдлын архитектур төлөвлөх",
      "Байгууллагын хамгаалалтын стратеги боловсруулах",
      "Мэдээллийн аюулгүй байдлын эрсдэлийг үнэлэх",
    ],
    syllabus: [
      { title: "Domain 1 – Security and Risk Management", topics: [] },
      { title: "Domain 2 – Asset Security", topics: [] },
      { title: "Domain 3 – Security Architecture and Engineering", topics: [] },
      { title: "Domain 4 – Communication and Network Security", topics: [] },
      { title: "Domain 5 – Identity and Access Management", topics: [] },
      { title: "Domain 6 – Security Assessment and Testing", topics: [] },
      { title: "Domain 7 – Security Operations", topics: [] },
      { title: "Domain 8 – Software Development Security", topics: [] },
    ],
    instructor: "Удахгүй зарлана",
    instructorBio:
      "Багшийн зураг, туршлага, эзэмшсэн сертификат, мэргэжлийн танилцуулга удахгүй нэмэгдэнэ.",
  },
  {
    slug: "web-development-nextjs",
    title: "Вэб хөгжүүлэлт: React & Next.js",
    category: "Хөгжүүлэлт",
    level: "Дунд",
    duration: "12 долоо хоног",
    price: 990000,
    summary:
      "Орчин үеийн вэб аппликейшныг React, Next.js, TypeScript ашиглан эхнээс нь дуустал бүтээнэ.",
    description:
      "Frontend болон backend-ийн холбоог ойлгуулж, жинхэнэ төсөл дээр суурилан заана. Сургалтын төгсгөлд өөрийн портфолио төсөлтэй болно.",
    outcomes: [
      "React component, state, hooks-ийг чөлөөтэй ашиглах",
      "Next.js дээр routing, SSR, API route бичих",
      "Tailwind CSS-ээр responsive загвар хийх",
      "Төслөө deploy хийж, бодит хэрэглэгчдэд хүргэх",
    ],
    syllabus: [
      {
        title: "JavaScript & TypeScript",
        topics: ["ES6+", "Async / await", "Types"],
      },
      { title: "React", topics: ["Components", "Hooks", "Form, validation"] },
      {
        title: "Next.js",
        topics: ["App Router", "Data fetching", "API routes"],
      },
      {
        title: "Төгсөлтийн төсөл",
        topics: ["Төлөвлөлт", "Хөгжүүлэлт", "Deploy"],
      },
    ],
    instructor: "Э. Номин",
  },
  {
    slug: "python-data-analysis",
    title: "Python & өгөгдлийн шинжилгээ",
    category: "Дата & AI",
    level: "Анхан",
    duration: "8 долоо хоног",
    price: 720000,
    summary:
      "Python, pandas ашиглан өгөгдөл цэвэрлэх, шинжлэх, дүрслэх чадвар эзэмшинэ.",
    description:
      "Программчлалын туршлага багатай хүмүүс ч шууд эхэлж болно. Бодит өгөгдлийн багц дээр ажиллаж, тайлан бэлтгэнэ.",
    outcomes: [
      "Python-ий үндсэн бүтэц, функц ашиглах",
      "pandas-аар өгөгдөл цэвэрлэж, нэгтгэх",
      "Графикаар дүн шинжилгээгээ харуулах",
      "Дүгнэлт бүхий тайлан бэлтгэх",
    ],
    syllabus: [
      {
        title: "Python суурь",
        topics: ["Хувьсагч, төрөл", "Давталт, функц", "Файлтай ажиллах"],
      },
      {
        title: "pandas & NumPy",
        topics: ["DataFrame", "Цэвэрлэгээ", "Group, merge"],
      },
      {
        title: "Дүрслэл",
        topics: ["matplotlib", "Dashboard-ийн үндэс", "Тайлан"],
      },
    ],
    instructor: "С. Болормаа",
  },
  {
    slug: "devops-docker-kubernetes",
    title: "DevOps: Docker & Kubernetes",
    category: "Cloud & DevOps",
    level: "Ахисан",
    duration: "10 долоо хоног",
    price: 1150000,
    summary:
      "Контейнер, CI/CD, Kubernetes кластерыг бодит орчинд байршуулж, удирдаж сурна.",
    description:
      "Хөгжүүлэгч болон системийн инженерүүдэд зориулсан ахисан түвшний сургалт. Автоматжуулалт, найдвартай deploy-ийн практикийг эзэмшүүлнэ.",
    outcomes: [
      "Docker image бүтээж, registry-д байршуулах",
      "CI/CD pipeline зохион байгуулах",
      "Kubernetes дээр апп deploy, scale хийх",
      "Монитор, лог цуглуулалтын үндсийг тохируулах",
    ],
    syllabus: [
      { title: "Контейнер", topics: ["Docker", "Compose", "Image оновчлол"] },
      { title: "CI/CD", topics: ["Git workflow", "Pipeline", "Автомат тест"] },
      { title: "Kubernetes", topics: ["Pod, Service", "Ingress", "Helm"] },
    ],
    instructor: "Ц. Батсайхан",
  },
  {
    slug: "machine-learning-intro",
    title: "Машин сургалтын танилцуулга",
    category: "Дата & AI",
    level: "Дунд",
    duration: "9 долоо хоног",
    price: 940000,
    summary:
      "Ангиллын болон регрессийн загваруудыг scikit-learn ашиглан бүтээж, үнэлж сурна.",
    description:
      "Онолын суурийг практик төсөлтэй хослуулна. Random Forest, логистик регресс зэрэг алгоритмуудыг бодит өгөгдөл дээр турших болно.",
    outcomes: [
      "ML-ийн ажлын урсгалыг эхнээс нь дуустал ойлгох",
      "Өгөгдөл бэлтгэж, feature боловсруулах",
      "Загвар сургаж, нарийвчлалыг үнэлэх",
      "Overfitting-ээс сэргийлэх аргуудыг хэрэглэх",
    ],
    syllabus: [
      {
        title: "Суурь ойлголт",
        topics: ["Supervised / unsupervised", "Train / test", "Metrics"],
      },
      {
        title: "Алгоритмууд",
        topics: ["Логистик регресс", "Decision tree", "Random Forest"],
      },
      {
        title: "Төсөл",
        topics: ["Өгөгдөл сонгох", "Загвар сургах", "Үр дүн танилцуулах"],
      },
    ],
    instructor: "С. Болормаа",
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function formatPrice(n: number) {
  if (n <= 0) return "Үнийн санал авах";
  return new Intl.NumberFormat("en-US").format(n) + "₮";
}
