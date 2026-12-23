export const SITE_INFO = {
  name: "DP Integrated Ventures",
  brandName: "DP Integrated Business Ventures",
  tagline: "Oil & Gas, Crew Liners, Inspection & Repair Services-NDT",
  email: "info@dpintegratedventures.com",
  phone: "+234 803 487 4768",
  phoneHref: "tel:+2348034874768",
  address: "24 Randle Road Apapa, Lagos",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=24%20Randle%20Road%20Apapa%2C%20Lagos&t=m&z=13&output=embed&iwloc=near",
  logos: {
    lightSurface: "/images/logo-2.png",
    darkSurface: "/images/logo-white.png",
    favicon: "/images/favicon.jpg",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export interface HeroSlide {
  id: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "crew-liners",
    headline: "Efficient Crew Liners, Every Time",
    subtitle:
      "Seamless crew management and logistics—keeping your projects running smoothly and safely.",
    ctaLabel: "OUR SERVICES",
    ctaHref: "/services",
    image: "/images/hero-slide-1.jpg",
    imageAlt: "DP Integrated Ventures field engineers conducting pipeline operations",
  },
  {
    id: "corrosion-qaqc",
    headline: "Guarding Against Time & Elements",
    subtitle:
      "Corrosion Control, QA/QC, and advanced protective solutions tailored for high-risk environments.",
    ctaLabel: "OUR SERVICES",
    ctaHref: "/services",
    image: "/images/hero-slide-2.jpg",
    imageAlt: "Safety and quality assurance inspector conducting facility assessment",
  },
];

export const CONSULTATION_HIGHLIGHTS = [
  {
    id: "available-24-7",
    title: "Available 24/7",
    description: "We are ready to support you around the clock, anytime, anywhere.",
    iconName: "clock" as const,
  },
  {
    id: "immediate-response",
    title: "Immediate Response",
    description: "Rapid, professional support whenever you reach out.",
    iconName: "phone" as const,
  },
  {
    id: "get-quote",
    title: "Get Quote",
    description: "Request a customized quote tailored to your project needs.",
    iconName: "quote" as const,
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "About Us",
  heading: "Your Trusted Partner",
  paragraphs: [
    "At DP Integrated Ventures, we specialize in delivering critical support services to the oil and gas industry. With a strong and proven track record in workforce management, inspection services, and project execution, we bring unmatched reliability, safety, and quality to every project we undertake.",
    "Our team of seasoned experts is fueled by a passion for innovation and a relentless commitment to operational excellence. Whether it's deploying skilled personnel, executing high-stakes projects, or providing real-time inspections, we ensure our clients experience seamless operations and peace of mind.",
  ],
  image: "/images/dp-integrated.png",
  imageAlt: "DP Integrated Ventures maritime and offshore operations team on deck",
  secondaryImage: "/images/unnamed-file.jpg",
  secondaryImageAlt: "Offshore rope access and inspection engineer on oil platform",
  commitmentEyebrow: "DP INTEGRATED VENTURES",
  commitmentHeading: "OUR COMMITMENT TO EXCELLENCE",
  vision: {
    title: "VISION",
    body: "To be the leading provider of integrated oil and gas solutions, setting new standards in safety, performance, and reliability worldwide.",
  },
  mission: {
    title: "MISSION",
    body: "We are committed to empowering the oil and gas industry with expert services in operations, transportation, inspection, manpower supply, corrosion control, and project management. By delivering precision, safety, and quality at every stage, we drive our clients’ success and safeguard their assets—today and for the future.",
  },
  coreValues: {
    title: "CORE VALUES",
    values: [
      "Safety",
      "Integrity",
      "Excellence",
      "Reliability",
      "Innovation",
      "Customer Focus",
      "Teamwork",
      "Sustainability",
    ],
  },
};

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: "flame" | "ship" | "search" | "users" | "shield" | "briefcase";
}

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: "oil-gas-expertise",
    title: "Oil & Gas Expertise",
    description:
      "We specialize in end-to-end oil and gas services, supporting upstream, midstream, and downstream operations. Our team delivers with precision, safety, and efficiency. Count on us for industry-specific solutions built for performance.",
    iconName: "flame",
  },
  {
    id: "crew-liners",
    title: "Crew Liners You Can Rely On",
    description:
      "We handle the logistics of crew transportation and coordination with unmatched reliability. Your workforce arrives on-site, on time, every time. Smooth, safe transitions keep your operations on track.",
    iconName: "ship",
  },
  {
    id: "inspection-ndt",
    title: "Inspection & NDT Excellence",
    description:
      "Our certified professionals provide critical Non-Destructive Testing (NDT) and inspection services. We help detect issues early, reduce downtime, and ensure compliance. Quality and accuracy are at the core of what we do.",
    iconName: "search",
  },
  {
    id: "manpower-supply",
    title: "Manpower Supply Management",
    description:
      "From engineers to field technicians, we supply skilled, vetted manpower tailored to your project needs. Our flexible deployment model means you get the right people, right when you need them.",
    iconName: "users",
  },
  {
    id: "corrosion-qaqc",
    title: "Corrosion Control & QA/QC",
    description:
      "We protect your assets with advanced corrosion prevention techniques and strict quality control measures. Our QA/QC experts ensure that every material and process meets global standards. Durability and reliability—guaranteed.",
    iconName: "shield",
  },
  {
    id: "consultancy-safety",
    title: "Consultancy, Safety & Project Management",
    description:
      "We provide expert consultancy, risk assessments, and end-to-end project oversight. From developing safety systems to full operational planning, we help you build smarter and safer. Your success is our mission.",
    iconName: "briefcase",
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName:
    | "flame"
    | "ship"
    | "clipboard"
    | "scan"
    | "users"
    | "shield"
    | "check"
    | "hardhat";
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "oil-gas-solutions",
    title: "Oil & Gas Solutions",
    description:
      "We provide comprehensive technical and support services across the oil & gas value chain. From exploration assistance to production support, we ensure safe, efficient, and compliant operations tailored to your field requirements.",
    image: "/images/oil-n-gas.jpg",
    imageAlt: "Oil and gas extraction pumps against twilight sky",
    iconName: "flame",
  },
  {
    id: "crew-liners-logistics",
    title: "Crew Liners & Logistics",
    description:
      "We handle the logistics of crew transportation and coordination with unmatched reliability. Your workforce arrives on-site, on time, every time. Smooth, safe transitions keep your operations on track.",
    image: "/images/blog-crew-logistics.jpg",
    imageAlt: "Crew coordination specialists at marine vessel port",
    iconName: "ship",
  },
  {
    id: "project-management",
    title: "Project Management Services",
    description:
      "We oversee the full project lifecycle—from initiation and planning to execution and closure. Our project managers ensure your goals are met on time, within budget, and to the highest standards.",
    image: "/images/blog-manpower.jpg",
    imageAlt: "Project management strategy and operational oversight briefing",
    iconName: "clipboard",
  },
  {
    id: "inspection-repair-ndt",
    title: "Inspection & Repair Services (NDT)",
    description:
      "We deliver advanced Non-Destructive Testing (NDT) and inspection services using certified professionals and modern techniques. Our approach ensures asset integrity, early defect detection, and regulatory compliance.",
    image: "/images/hero-slide-1.jpg",
    imageAlt: "Certified technicians performing pipeline inspection and repair",
    iconName: "scan",
  },
  {
    id: "manpower-supply-management",
    title: "Manpower Supply Management",
    description:
      "We source and deploy qualified, experienced personnel for both short-term and long-term projects. From welders and riggers to engineers and supervisors, we supply the workforce that drives results.",
    image: "/images/dp-integrated.png",
    imageAlt: "Skilled offshore and maritime crew deployed on vessel deck",
    iconName: "users",
  },
  {
    id: "corrosion-management",
    title: "Corrosion Management",
    description:
      "Our corrosion prevention and treatment services are designed to extend asset lifespan and reduce failure risks. We implement strategic anti-corrosion systems tailored to harsh industrial environments.",
    image: "/images/unnamed-file.jpg",
    imageAlt: "Offshore corrosion treatment and protective coating technician",
    iconName: "shield",
  },
  {
    id: "qa-qc",
    title: "Quality Assurance / Quality Control (QA/QC)",
    description:
      "We provide expert QA/QC services to ensure your projects meet all industry standards and regulatory requirements. Our inspectors maintain strict oversight over materials, processes, and final outputs.",
    image: "/images/crew-management.jpg",
    imageAlt: "QA/QC inspector with safety vest and documentation clipboard",
    iconName: "check",
  },
  {
    id: "consultancy-safety-risk",
    title: "Consultancy & Safety Risk Assessment",
    description:
      "Our consultants offer risk identification, safety auditing, and the development of control measures. We help you achieve operational excellence while minimizing hazards and improving workplace safety.",
    image: "/images/blog-safety.jpg",
    imageAlt: "Safety inspection under industrial drilling rig derrick",
    iconName: "hardhat",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "industries",
    question: "What industries do you serve?",
    answer:
      "We primarily serve the oil & gas, petrochemical, marine, energy, and construction sectors. Our solutions are tailored for both onshore and offshore environments, ensuring flexibility across industries.",
  },
  {
    id: "international-manpower",
    question: "Do you provide international manpower support?",
    answer:
      "Yes, we offer both local and international manpower supply services. Our workforce is certified, experienced, and ready to mobilize globally for short or long-term assignments.",
  },
  {
    id: "ndt-methods",
    question: "What types of NDT inspection methods do you offer?",
    answer:
      "We offer a full range of Non-Destructive Testing methods including UT, RT, MT, PT, and VT. All inspections are conducted by certified professionals in accordance with international standards.",
  },
  {
    id: "safety-compliance",
    question: "How do you ensure safety and compliance on projects?",
    answer:
      "Safety is our top priority. We adhere to global HSE practices and conduct regular risk assessments, audits, and training to ensure every project meets stringent safety and regulatory standards.",
  },
  {
    id: "full-scale-projects",
    question: "Can you manage full-scale oil & gas projects?",
    answer:
      "Absolutely. Our project management team can oversee full lifecycle execution—from planning and manpower mobilization to execution, QA/QC, and final delivery. We ensure timely and cost-effective results.",
  },
  {
    id: "customize-services",
    question: "How do you customize your services for clients?",
    answer:
      "We begin by understanding your project’s specific goals and challenges. From there, we tailor our manpower, inspection, logistics, and consultancy services to match your exact operational needs.",
  },
  {
    id: "request-quote",
    question: "How can I request a quote or consultation?",
    answer:
      "You can reach us through our Contact Us page, email us at info@dpintegratedventures.com, or call us directly. Our team will respond promptly to discuss your project and provide a detailed proposal.",
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  category: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "future-of-oil-and-gas-dp-integrated-ventures",
    title: "The Future of Oil & Gas: How DP Integrated Ventures is Leading the Change",
    date: "2019-09-06",
    displayDate: "September 6, 2019",
    category: "Oil and Gas",
    image: "/images/services-banner.jpg",
    imageAlt: "Illuminated industrial oil and gas processing towers",
    excerpt:
      "At DP Integrated Ventures, we believe that innovation is the future of the oil and gas sector. From integrating cutting-edge inspection technology to advancing sustainable practices, we are committed to shaping a safer, more efficient industry.",
    content:
      "At DP Integrated Ventures, we believe that innovation is the future of the oil and gas sector. From integrating cutting-edge inspection technology to advancing sustainable practices, we are committed to shaping a safer, more efficient industry. Learn how our expertise in project execution, manpower supply, and NDT services is paving the way for tomorrow’s energy landscape.",
  },
  {
    slug: "reliable-manpower-supply-critical-oil-gas-projects",
    title: "5 Reasons Why Reliable Manpower Supply Is Critical for Oil & Gas Projects",
    date: "2019-09-06",
    displayDate: "September 6, 2019",
    category: "Oil and Gas",
    image: "/images/blog-manpower.jpg",
    imageAlt: "Operations leadership reviewing project workforce planning",
    excerpt:
      "The success of any oil and gas project hinges on the skill and readiness of its workforce. At DP Integrated Ventures, we specialize in providing fully vetted, highly skilled personnel tailored to client needs.",
    content:
      "The success of any oil and gas project hinges on the skill and readiness of its workforce. At DP Integrated Ventures, we specialize in providing fully vetted, highly skilled personnel tailored to client needs. Discover how our manpower solutions help minimize downtime, improve safety, and keep your operations running smoothly—even under the toughest conditions.",
  },
  {
    slug: "inspection-and-ndt-silent-protectors-oil-gas",
    title: "Inspection and NDT: The Silent Protectors of the Oil & Gas Industry",
    date: "2019-09-06",
    displayDate: "September 6, 2019",
    category: "Oil and Gas",
    image: "/images/blog-ndt.jpg",
    imageAlt: "Engineers performing non-destructive pipeline inspection",
    excerpt:
      "Non-Destructive Testing (NDT) plays a crucial but often overlooked role in preventing costly failures and accidents. Our certified NDT professionals at DP Integrated Ventures help identify hidden risks before they become expensive problems.",
    content:
      "Non-Destructive Testing (NDT) plays a crucial but often overlooked role in preventing costly failures and accidents. Our certified NDT professionals at DP Integrated Ventures help identify hidden risks before they become expensive problems. In this article, we break down why inspection excellence is non-negotiable in today’s high-risk oil and gas environments.",
  },
  {
    slug: "corrosion-control-protecting-assets-long-haul",
    title: "Corrosion Control: Protecting Your Assets for the Long Haul",
    date: "2019-09-06",
    displayDate: "September 6, 2019",
    category: "Corrosion",
    image: "/images/blog-corrosion.jpg",
    imageAlt: "Heavy industrial transport logistics at sunset",
    excerpt:
      "Corrosion remains one of the oil and gas sector’s greatest threats to infrastructure longevity and safety. DP Integrated Ventures provides comprehensive corrosion prevention and QA/QC services that safeguard your investments.",
    content:
      "Corrosion remains one of the oil and gas sector’s greatest threats to infrastructure longevity and safety. DP Integrated Ventures provides comprehensive corrosion prevention and QA/QC services that safeguard your investments. Find out how proactive corrosion control can save millions in repairs and extend the lifespan of critical assets.",
  },
  {
    slug: "ensuring-safety-first-risk-resilient-operations",
    title: "Ensuring Safety First: How We Build Risk-Resilient Oil & Gas Operations",
    date: "2019-09-03",
    displayDate: "September 3, 2019",
    category: "Oil and Gas",
    image: "/images/blog-safety.jpg",
    imageAlt: "Technician inspecting industrial drilling structure",
    excerpt:
      "In oil and gas, safety isn’t an option—it’s a necessity. Through robust consultancy services, detailed risk assessments, and strategic project management, DP Integrated Ventures creates a culture of operational safety.",
    content:
      "In oil and gas, safety isn’t an option—it’s a necessity. Through robust consultancy services, detailed risk assessments, and strategic project management, DP Integrated Ventures creates a culture of operational safety. Read about the proactive steps we take to mitigate risks and create workplaces where safety and efficiency go hand-in-hand.",
  },
  {
    slug: "crew-logistics-smooth-workforce-mobilization",
    title: "Crew Logistics: Why Smooth Workforce Mobilization Matters More Than Ever",
    date: "2019-09-02",
    displayDate: "September 2, 2019",
    category: "Development",
    image: "/images/blog-crew-logistics.jpg",
    imageAlt: "Maritime logistics personnel coordinating port crew transfer",
    excerpt:
      "Getting the right crew to the right place at the right time can mean the difference between a project’s success and costly delays. At DP Integrated Ventures, our expertise in crew transportation and coordination ensures operations stay on schedule.",
    content:
      "Getting the right crew to the right place at the right time can mean the difference between a project’s success and costly delays. At DP Integrated Ventures, our expertise in crew transportation and coordination ensures operations stay on schedule. Learn how reliable crew liners and transport solutions can boost productivity and morale across your projects.",
  },
];

export const TESTIMONIAL = {
  quote:
    "DP Integrated Ventures has been instrumental in keeping our offshore projects staffed, safe, and compliant. Their attention to detail is unmatched.",
  author: "John Okedinachi",
  role: "CEO, Brick Consulting",
};

export const CEO_PROFILE = {
  eyebrow: "Leadership",
  name: "Mr. Stanley Aleruchi",
  role: "Chief Executive Officer",
  company: "DP Integrated Ventures",
  fullTitle: "Mr. Stanley Aleruchi – Chief Executive Officer, DP Integrated Ventures",
  image: "/images/ceo-stanley-aleruchi.jpg",
  imageAlt: "Mr. Stanley Aleruchi, Chief Executive Officer of DP Integrated Ventures",
  bio: "Mr. Stanley Aleruchi is a visionary entrepreneur, business leader, and the Chief Executive Officer of DP Integrated Ventures. With a passion for entrepreneurship, innovation, and sustainable business growth, he is committed to building a business that delivers quality products and services while creating value for customers and stakeholders. Through his leadership, strategic vision, and dedication to excellence, he continues to drive the company's growth, strengthen its market presence, and explore opportunities across diverse business sectors. His entrepreneurial journey reflects a commitment to professionalism, integrity, customer satisfaction, and the pursuit of excellence, positioning DP Integrated Ventures for greater impact and sustainable success.",
  highlights: ["Professionalism", "Integrity", "Customer Satisfaction", "Excellence"],
} as const;
