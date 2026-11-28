import type { ProjectData } from "@/components/ProjectCard";

export interface LogoItem {
  id: number;
  src: string;
  title: string;
  category?: string;
  isDark?: boolean;
  colSpan?: string;
}

export const allProjects: ProjectData[] = [
  {
    id: "tipsy",
    title: "Tipsy 3D Avatar Maker",
    category: "Web Development",
    tags: ["OPEN SOURCE", "3D AVATAR STUDIO", "VECTOR ANIMATION", "NEXT.JS"],
    description:
      "Interactive procedural vector and 3D avatar creator featuring 22 organic animation states, 26 morphing shapes, real-time cursor gaze tracking, timeline montage editor, and universal multi-format exports (SVG, PNG, GIF, MP4).",
    imageUrl: "/tipsy-mockup.png",
    linkText: "Try Tipsy Studio",
    linkUrl: "https://tibsy.saroo.online",
    githubUrl: "https://github.com/Saravanaofficialpmv/Tipsy-Animated-avatar",
    githubText: "GitHub Repo",
    gradientBg:
      "linear-gradient(173deg, rgb(246, 240, 255) 10%, rgb(230, 220, 255) 90%)",
    featured: true,
  },
  {
    id: "heydigital",
    title: "HeyDigital",
    category: "Web Development",
    tags: ["WEB DEVELOPMENT", "DIGITAL AGENCY", "NEXT.JS", "TAILWIND CSS"],
    description:
      "Modern web application & digital marketing agency platform featuring custom interactive UI, responsive layouts, service showcases, and agency portfolio.",
    imageUrl: "/heydigital-mockup.png",
    linkText: "Visit Website",
    linkUrl: "https://heydigital.work",
    gradientBg:
      "linear-gradient(173deg, rgb(255, 250, 235) 10%, rgb(255, 235, 180) 90%)",
    featured: true,
  },
  {
    id: "awenest",
    title: "Awenest",
    category: "Web Development",
    tags: ["WEB DEVELOPMENT", "US BRAND", "E-COMMERCE", "FULL-PAGE WORK"],
    description:
      "Custom e-commerce storefront for US-based eco-conscious lifestyle brand Awenest. Designed with interactive product catalogs, full-page responsive layouts, and a refined shopping experience.",
    imageUrl: "/awenest.png",
    modalImageUrl: "/awenest-home.png",
    secondaryImageUrl: "/awenest-product.png",
    primaryImageTitle: "Homepage",
    secondaryImageTitle: "Product Page",
    primaryUrl: "awenests.com",
    secondaryUrl: "awenests.com/products/mag-pro-24oz",
    linkText: "Preview the UI",
    gradientBg:
      "linear-gradient(173deg, rgb(240, 248, 240) 10%, rgb(215, 238, 220) 90%)",
    featured: true,
    isPreviewModal: true,
    imageFit: "contain",
    imageBg: "#ADADAD",
  },
  {
    id: "inka",
    title: "Inka",
    category: "Mobile Applications",
    tags: ["MOBILE APP", "FLUTTER", "BILLING & INVOICING", "FREELANCE"],
    description:
      "Freelance billing & revenue tracking application featuring real-time client management, instant invoice creation, and financial dashboard analytics.",
    imageUrl: "/inka.png",
    linkText: "Explore Slideshow",
    isSlideshowModal: true,
    githubUrl: "https://github.com/Saravanaofficialpmv",
    gradientBg:
      "linear-gradient(173deg, rgb(255, 242, 238) 10%, rgb(255, 218, 210) 90%)",
    featured: true,
  },
  {
    id: "ss-wholesale",
    title: "SS Wholesale",
    category: "Mobile Applications",
    tags: ["MOBILE APP", "FLUTTER", "FIREBASE", "OFFLINE SYNC", "B2B WHOLESALE"],
    description:
      "Full-featured mobile and backend B2B wholesale ordering platform built from scratch. Handles real-time inventory tracking, multi-tier customer accounts, automated invoice generation, and seamless offline data synchronization.",
    imageUrl: "/ss-wholesale.png",
    linkText: "Explore Slideshow",
    isSlideshowModal: true,
    githubUrl: "https://github.com/Saravanaofficialpmv",
    gradientBg:
      "linear-gradient(173deg, rgb(255, 245, 235) 10%, rgb(255, 230, 210) 90%)",
    featured: true,
  },
  {
    id: "interwove",
    title: "Interwove",
    category: "Web Development",
    tags: ["WEB DEVELOPMENT", "E-COMMERCE", "BRANDING", "UI/UX DESIGN"],
    description:
      "Premium luxury apparel e-commerce store built for Interwove featuring seamless shopping experience, refined product showcases, custom storefront, and responsive design.",
    imageUrl: "/interwove.png",
    linkText: "Visit Store",
    linkUrl: "https://interwove.in",
    gradientBg:
      "linear-gradient(173deg, rgb(248, 246, 242) 10%, rgb(230, 225, 215) 90%)",
    featured: true,
  },
  {
    id: "aquawind",
    title: "AquaWind",
    category: "Mobile Applications",
    tags: ["MOBILE APP", "IOT", "ESP32", "CLOUD SENSORS"],
    description:
      "Mobile application & IoT-based smart water management system for monitoring water levels and optimizing distribution using sensors, ESP32, and cloud services.",
    imageUrl: "/aquawind.png",
    linkText: "View Mobile & IoT System",
    linkUrl: "https://github.com/Saravanaofficialpmv",
    gradientBg:
      "linear-gradient(173deg, rgb(229, 248, 220) 10%, rgb(200, 240, 185) 90%)",
    featured: true,
  },
  {
    id: "unisphere",
    title: "UniSphere",
    category: "Mobile Applications",
    tags: ["MOBILE APP", "FLUTTER", "CLOUD INTEGRATION"],
    description:
      "Mobile application & academic collaboration platform integrating smart features, real-time analytics, and cloud synchronization.",
    imageUrl: "/unisphere.png",
    linkText: "Explore App",
    linkUrl: "https://unisphere.org.in",
    playStoreUrl: "https://play.google.com/store/apps/details?id=unisphere.com&hl=en_IN",
    gradientBg:
      "linear-gradient(173deg, rgb(240, 235, 255) 10%, rgb(220, 210, 255) 90%)",
    featured: true,
  },
];

export const logoItems: LogoItem[] = [
  { id: 9, src: "/logowork/9.svg", title: "Heydotin", isDark: true, category: "Digital Studio Emblem", colSpan: "col-span-2 md:col-span-2" },
  { id: 10, src: "/logowork/inka.png", title: "Inka", category: "Fintech & Billing Mark" },
  { id: 11, src: "/logowork/uni.jpg", title: "UniSphere", category: "Campus Intelligence Mark" },
  { id: 12, src: "/logowork/dravonix.png", title: "Dravonix", category: "Brand Identity Mark" },
  { id: 1, src: "/logowork/1.svg", title: "Sivamani Stores", category: "Retail Brand Mark" },
  { id: 2, src: "/logowork/2.svg", title: "Orbit", category: "Monogram Mark" },
  { id: 8, src: "/logowork/8.svg", title: "Brand Identity Mark 07", category: "Corporate Emblem" },
];
