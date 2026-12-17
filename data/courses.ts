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
    slug: "cisco-ccna-enterprise",
    title: "Cisco CCNA Enterprise",
    category: "Сүлжээ",
    level: "Анхан",
    duration: "5 өдөр | 40 цаг",
    price: 1500000,
    logo: "/photo/ccna.png",
    summary: "Сүлжээний суурь мэдлэгээс автоматжуулалт хүртэл.",
    description:
      "Cisco CCNA нь сүлжээний инженерийн чиглэлийн олон улсад хүлээн зөвшөөрөгдсөн сертификат. Сургалтаар сүлжээний суурь, switching, routing, IP үйлчилгээ, аюулгүй байдлын суурь болон сүлжээний автоматжуулалтын үндсийг системтэй эзэмшинэ.",
    outcomes: [
      "CCNA шалгалтын сэдвүүдийг системтэй эзэмших",
      "IPv4 / IPv6 хаяглалт, subnetting хийх",
      "Switch, router-ийг тохируулж VLAN, OSPF турших",
      "ACL, port security зэрэг аюулгүй байдлын үндсийг хэрэглэх",
      "Сүлжээний автоматжуулалтын үндсийг ойлгох",
    ],
    syllabus: [
      {
        title: "Network Fundamentals",
        topics: [
          "Router, switch, firewall, access point",
          "TCP / UDP",
          "IPv4, IPv6 хаяглалт",
          "Wireless, virtualization, cloud-ийн суурь",
        ],
      },
      {
        title: "Network Access",
        topics: ["VLAN, trunk", "Spanning Tree", "EtherChannel", "CDP / LLDP"],
      },
      {
        title: "IP Connectivity",
        topics: [
          "Routing table",
          "Static route",
          "OSPFv2",
          "First-hop redundancy",
        ],
      },
      {
        title: "IP Services",
        topics: ["NAT", "DHCP, DNS", "NTP", "SNMP, Syslog", "QoS"],
      },
      {
        title: "Security Fundamentals",
        topics: [
          "Аюулгүй байдлын үндсэн ойлголт",
          "ACL",
          "Port security",
          "VPN",
          "Wireless security",
        ],
      },
      {
        title: "Automation and Programmability",
        topics: [
          "Controller-based networking",
          "REST API",
          "JSON",
          "Тохиргооны автоматжуулалтын хэрэгслүүд",
        ],
      },
    ],
    instructor: "Г. Энхбаяр",
  },
  {
    slug: "ec-council-ceh-v13",
    title: "EC-Council CEHv13 - Certified Ethical Hacker",
    category: "Аюулгүй байдал",
    level: "Дунд",
    duration: "5 өдөр | 40 цаг",
    price: 5000000,
    logo: "/photo/ceh.png",
    summary: "Ethical hacking-ийн аргачлал эзэмшинэ.",
    description:
      "CEH нь EC-Council-ийн олон улсад хүлээн зөвшөөрөгдсөн ethical hacking-ийн сертификат. Халдагчийн ашигладаг арга, хэрэгслийг хууль ёсны хүрээнд судалж, байгууллагын системийн эмзэг байдлыг илрүүлж, засах чадвар эзэмшинэ.",
    outcomes: [
      "CEH шалгалтын 20 модулийг системтэй эзэмших",
      "Footprinting, scanning, enumeration аргуудыг ойлгох",
      "Систем, сүлжээ, вэб аппликейшний эмзэг байдлыг илрүүлэх",
      "Түгээмэл халдлагын техникүүд болон хамгаалах аргыг ялгах",
    ],
    syllabus: [
      {
        title: "Суурь ба мэдээлэл цуглуулалт",
        topics: [
          "Introduction to Ethical Hacking",
          "Footprinting and Reconnaissance",
          "Scanning Networks",
          "Enumeration",
          "Vulnerability Analysis",
        ],
      },
      {
        title: "Системийн халдлага",
        topics: [
          "System Hacking",
          "Malware Threats",
          "Sniffing",
          "Social Engineering",
        ],
      },
      {
        title: "Сүлжээ ба сервер",
        topics: [
          "Denial-of-Service",
          "Session Hijacking",
          "Evading IDS, Firewalls, and Honeypots",
          "Hacking Web Servers",
        ],
      },
      {
        title: "Вэб аппликейшн",
        topics: ["Hacking Web Applications", "SQL Injection"],
      },
      {
        title: "Wireless, Mobile, IoT",
        topics: [
          "Hacking Wireless Networks",
          "Hacking Mobile Platforms",
          "IoT and OT Hacking",
        ],
      },
      {
        title: "Cloud ба Cryptography",
        topics: ["Cloud Computing", "Cryptography"],
      },
    ],
    instructor: "Идэртулга",
  },
  {
    slug: "cissp",
    title: "CISSP - Мэдээллийн аюулгүй байдлын мэргэжилтний бэлтгэл",
    category: "Аюулгүй байдал",
    level: "Ахисан",
    duration: "5 өдөр | 40 цаг",
    logo: "/photo/cissp.jpg",
    price: 3300000,
    summary: "ISC2 CISSP шалгалтын 8 domain-ийг бүрэн хамарна.",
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
    instructor: "Болор-Үжин",
    instructorBio:
      "Багшийн зураг, туршлага, эзэмшсэн сертификат, мэргэжлийн танилцуулга удахгүй нэмэгдэнэ.",
  },
  {
    slug: "cisco-ccnp-encor",
    title: "Cisco CCNP ENCOR",
    category: "Сүлжээ",
    level: "Ахисан",
    duration: "Удахгүй зарлана",
    logo: "/photo/ccnp-encor.png",
    price: 0, // 0 бол "Үнийн санал авах" гэж харагдана
    // logo: "/photo/ccnp.png", // лого файлаа public/photo/ руу хийгээд нээнэ
    summary: "Enterprise сүлжээний core технологийг гүнзгийрүүлнэ.",
    description:
      "ENCOR (Implementing and Operating Cisco Enterprise Network Core Technologies) нь CCNP Enterprise сертификатын үндсэн шалгалт. Enterprise сүлжээний архитектур, виртуалчлал, дэд бүтэц, аюулгүй байдал, автоматжуулалтын чиглэлээр гүнзгийрүүлсэн мэдлэг олгоно.",
    outcomes: [
      "ENCOR шалгалтын сэдвүүдийг системтэй эзэмших",
      "Enterprise сүлжээний архитектурыг төлөвлөх, тайлбарлах",
      "Layer 2, Layer 3 дэд бүтцийг (OSPF, EIGRP, BGP) тохируулах",
      "Сүлжээний аюулгүй байдал, автоматжуулалтын үндсийг хэрэглэх",
    ],
    syllabus: [
      {
        title: "Architecture",
        topics: [
          "Enterprise сүлжээний дизайн",
          "Wireless архитектур",
          "SD-WAN, SD-Access",
        ],
      },
      {
        title: "Virtualization",
        topics: ["Hypervisor, виртуал машин", "VRF", "GRE, IPsec туннель"],
      },
      {
        title: "Infrastructure",
        topics: [
          "Layer 2 (STP, EtherChannel)",
          "Layer 3 (OSPF, EIGRP, BGP)",
          "Wireless",
          "IP үйлчилгээ",
        ],
      },
      {
        title: "Network Assurance",
        topics: ["Diagnostic хэрэгслүүд", "SNMP, Syslog", "NetFlow", "IP SLA"],
      },
      {
        title: "Security",
        topics: [
          "Төхөөрөмжийн хандалтын хяналт",
          "ACL",
          "802.1X",
          "Wireless security",
        ],
      },
      {
        title: "Automation",
        topics: [
          "Python-ий үндэс",
          "REST API",
          "NETCONF, RESTCONF, YANG",
          "Тохиргооны автоматжуулалт",
        ],
      },
    ],
    instructor: "Удахгүй зарлана",
  },
  {
    slug: "cisco-devnet-associate",
    title: "Cisco DevNet Associate",
    category: "Хөгжүүлэлт",
    level: "Дунд",
    logo: "/photo/cisco-devnet.png",
    duration: "Удахгүй зарлана",
    price: 0, // 0 бол "Үнийн санал авах" гэж харагдана
    // logo: "/photo/devnet.png", // лого файлаа public/photo/ руу хийгээд нээнэ
    summary: "API, программчлалаар сүлжээг автоматжуулна.",
    description:
      "DevNet Associate нь программ хангамж хөгжүүлэлт, API, сүлжээний автоматжуулалтыг хослуулсан Cisco-ийн сертификат. Python, REST API, Cisco-ийн платформууд болон application deployment-ийн үндсийг сургана.",
    outcomes: [
      "DevNet Associate шалгалтын сэдвүүдийг системтэй эзэмших",
      "Python, Git ашиглан энгийн автоматжуулалт бичих",
      "REST API-тай ажиллаж, JSON өгөгдөл боловсруулах",
      "Application deployment болон аюулгүй байдлын үндсийг ойлгох",
    ],
    syllabus: [
      {
        title: "Software Development and Design",
        topics: [
          "Python",
          "Git",
          "JSON, XML, YAML",
          "Software design, testing",
        ],
      },
      {
        title: "Understanding and Using APIs",
        topics: ["REST API", "Authentication", "Webhooks"],
      },
      {
        title: "Cisco Platforms and Development",
        topics: ["Meraki", "DNA Center", "Webex"],
      },
      {
        title: "Application Deployment and Security",
        topics: ["CI/CD", "Docker, container", "Аппликейшний аюулгүй байдал"],
      },
      {
        title: "Infrastructure and Automation",
        topics: ["Model-driven programmability", "Тохиргооны автоматжуулалт"],
      },
      {
        title: "Network Fundamentals",
        topics: ["OSI / TCP-IP", "IP хаяглалт", "DHCP, DNS"],
      },
    ],
    instructor: "Удахгүй зарлана",
  },
  {
    slug: "web-development-nextjs",
    title: "Вэб хөгжүүлэлт: React & Next.js",
    category: "Хөгжүүлэлт",
    level: "Дунд",
    logo: "/photo/next-js.png",
    duration: "12 долоо хоног",
    price: 990000,
    summary: "React, Next.js, TypeScript-ээр вэб бүтээнэ.",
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
    logo: "/photo/python.webp",
    price: 720000,
    summary: "Python, pandas-аар өгөгдөл цэвэрлэж, шинжилнэ.",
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
    logo: "/photo/devops.png",
    price: 1150000,
    summary: "Docker, CI/CD, Kubernetes-ийг бодитоор хэрэглэнэ.",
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
    slug: "microsoft-power-bi",
    title: "Microsoft Power BI",
    category: "Дата & AI",
    level: "Ахисан",
    duration: "3 өдөр",
    logo: "/photo/power-bi.webp",
    price: 700000,
    summary: "Тайлан, dashboard бүтээж, өгөгдлөө дүрсэлнэ.",
    description:
      "Microsoft Power BI нь олон төрлийн мэдээлэл, өгөгдлийн эх үүсвэртэй холбогдсоноор тайлан бэлтгэх, өгөгдлийн чиг хандлагыг харуулах, өгөгдлийн дүрслэлийг хэрэгцээнд тулгуурлан янз бүрийн хэлбэрээр дүрсэлдэг. Эдгээр онцлог шинж чанарууд нь өгөгдлийн энгийн хүснэгт, графикаас төсөөлснөөс илүү өгөөжтэй, интерактив байх боломжийг хэрэглэгчдэд олгоно.",
    outcomes: [
      "Олон эх үүсвэрийн өгөгдөлтэй холбогдох",
      "Query Editor ашиглан өгөгдлийг цэвэрлэж, хувиргах",
      "DAX ашиглан тооцоолол, measure үүсгэх",
      "Интерактив тайлан, dashboard бүтээх",
      "Тайлан, dashboard-ийг нийтэлж, хуваалцах",
    ],
    syllabus: [
      {
        title: "Analyzing Data with Self-Service BI",
        topics: [
          "Data Analysis and Visualization for Business Intelligence",
          "Self-Service BI with Microsoft Power BI",
        ],
      },
      {
        title: "Connecting to Data",
        topics: [
          "Create Data Connections",
          "Model Data with Relationships",
          "Save Power BI Files",
        ],
      },
      {
        title: "Performing Advanced Data Modeling and Shaping",
        topics: [
          "Clean and Transform Data with the Query Editor",
          "Shape Data with the Query Editor",
          "Combine and Manage Data Rows",
        ],
      },
      {
        title: "Visualizing Data with Power BI",
        topics: ["Create Visualizations in Power BI", "Chart Data in Power BI"],
      },
      {
        title: "Enhancing Data Analysis",
        topics: [
          "Enhance Analysis with Customized Visuals and Pages",
          "Enhance Analysis with Tooltips",
        ],
      },
      {
        title: "Modeling Data with Calculations",
        topics: [
          "Create Calculations with Data Analysis Expressions (DAX)",
          "Create Calculated Measures and Conditional Columns",
        ],
      },
      {
        title: "Creating Interactive Visualizations",
        topics: [
          "Create and Manage Data Hierarchies",
          "Filter and Slice Reports",
          "Create Dashboards in Power BI",
        ],
      },
      {
        title: "Performing Advanced Analysis",
        topics: [
          "Create Calculated Tables, Variables, and Parameters",
          "Enhance Visuals with Statistical Analysis",
          "Review Analysis Services Connection Options",
        ],
      },
      {
        title: "Publishing and Sharing Reports and Dashboards",
        topics: ["Publish Reports", "Share Reports and Dashboards"],
      },
      {
        title: "Extending Access to Power BI",
        topics: [
          "Access Reports Using Power BI Mobile",
          "Extend Access with the Power BI API",
        ],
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
