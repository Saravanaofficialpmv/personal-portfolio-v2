"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Grid, List, Images } from "lucide-react";
import { motion } from "framer-motion";
import ProjectCard, { ProjectData } from "@/components/ProjectCard";
import LogoShowcase from "@/components/LogoShowcase";
import SSWholesaleSlideshowModal from "@/components/SSWholesaleSlideshowModal";
import InkaSlideshowModal from "@/components/InkaSlideshowModal";

const allProjects: ProjectData[] = [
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

export default function WorksPage() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isSSSlideshowOpen, setIsSSSlideshowOpen] = useState(false);
  const [isInkaSlideshowOpen, setIsInkaSlideshowOpen] = useState(false);

  const filteredProjects =
    activeTab === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeTab);

  return (
    <div className="w-full flex flex-col items-center gap-16 md:gap-24 pt-28 md:pt-36 pb-16 px-4 md:px-8">
      {/* Slideshow Modals */}
      <SSWholesaleSlideshowModal
        isOpen={isSSSlideshowOpen}
        onClose={() => setIsSSSlideshowOpen(false)}
      />
      <InkaSlideshowModal
        isOpen={isInkaSlideshowOpen}
        onClose={() => setIsInkaSlideshowOpen(false)}
      />

      {/* Hero Section */}
      <section className="w-full max-w-[1168px] flex flex-col items-center gap-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5C5C5C]"
        >
          <span className="text-[#E8342A]">✦</span>
          <span>WORKS</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-notch font-medium text-4xl sm:text-6xl md:text-7xl text-[#171717] tracking-tight"
        >
          crafting the <span className="text-[#5C5C5C]">finest of all.</span>
        </motion.h1>
      </section>

      {/* Filter Tabs & Layout Toggle Bar */}
      <section className="w-full max-w-[1168px] flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#E0E0E0] pb-6">
        {/* Category Tabs */}
        <div className="flex items-center bg-[#F7F7F7] border border-[#E0E0E0] rounded-xl p-1 gap-1 flex-wrap">
          {[
            { label: "All", count: String(allProjects.length + 8).padStart(2, "0") },
            { label: "Web Development", count: String(allProjects.filter((p) => p.category === "Web Development").length).padStart(2, "0") },
            { label: "Mobile Applications", count: String(allProjects.filter((p) => p.category === "Mobile Applications").length).padStart(2, "0") },
            { label: "Logo & Brand Marks", count: "08" },
          ].map((tab) => {
            const isActive = activeTab === tab.label;
            return (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#E8342A] text-white shadow-sm"
                    : "text-[#171717] hover:bg-[#E0E0E0]"
                }`}
              >
                {tab.label}{" "}
                <span
                  className={
                    isActive ? "text-white/85" : "text-[#A3A3A3]"
                  }
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* View Count & Grid/List Toggle */}
        <div className="flex items-center gap-4 text-xs font-notch">
          <span className="text-[#5C5C5C]">
            <strong className="text-[#171717] font-bold">
              {activeTab === "Logo & Brand Marks"
                ? 8
                : activeTab === "All"
                ? allProjects.length + 8
                : filteredProjects.length}
            </strong>{" "}
            shown
          </span>
          <div className="flex items-center bg-[#F7F7F7] border border-[#E0E0E0] rounded-lg p-1 gap-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md cursor-pointer transition-colors ${
                viewMode === "grid" ? "bg-white shadow-xs text-[#171717]" : "text-[#A3A3A3]"
              }`}
              aria-label="Grid view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-md cursor-pointer transition-colors ${
                viewMode === "list" ? "bg-white shadow-xs text-[#171717]" : "text-[#A3A3A3]"
              }`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Projects Showcase Container */}
      {activeTab !== "Logo & Brand Marks" && (
        <section className="w-full max-w-[1168px]">
          {viewMode === "grid" ? (
            <div className="flex flex-col gap-8">
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onOpenSlideshow={(id) => {
                    if (id === "ss-wholesale") setIsSSSlideshowOpen(true);
                    if (id === "inka") setIsInkaSlideshowOpen(true);
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#E0E0E0]">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="font-notch font-medium text-xl text-[#171717] group-hover:text-[#E8342A] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#5C5C5C] font-light max-w-xl">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#A3A3A3] font-notch uppercase">
                      {project.category}
                    </span>
                    {project.playStoreUrl && (
                      <Link
                        href={project.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#F7F7F7] border border-[#E0E0E0] text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
                        title="Available in Play Store"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                        </svg>
                      </Link>
                    )}
                    {project.githubUrl && (
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#F7F7F7] border border-[#E0E0E0] text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
                        title="GitHub Repository"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      </Link>
                    )}
                    {project.isSlideshowModal ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (project.id === "ss-wholesale") setIsSSSlideshowOpen(true);
                          if (project.id === "inka") setIsInkaSlideshowOpen(true);
                        }}
                        className="p-2 rounded-lg bg-[#F7F7F7] border border-[#E0E0E0] text-[#171717] hover:bg-[#171717] hover:text-white transition-colors cursor-pointer"
                        title="Explore Slideshow"
                      >
                        <Images className="w-4 h-4 text-[#E8342A]" />
                      </button>
                    ) : project.linkUrl ? (
                      <Link
                        href={project.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#F7F7F7] border border-[#E0E0E0] text-[#171717] hover:bg-[#171717] hover:text-white transition-colors"
                        title="Visit Project"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Logo & Brand Identity Showcase Section */}
      {(activeTab === "Logo & Brand Marks" || activeTab === "All") && (
        <LogoShowcase viewMode={viewMode} />
      )}

      {/* Process Section */}
      <section className="w-full max-w-[1168px] flex flex-col gap-8 pt-8 border-t border-[#E0E0E0]">
        <div className="flex flex-col items-start gap-1">
          <span className="text-xs uppercase tracking-widest text-[#A3A3A3] font-medium">
            HOW I WORK
          </span>
          <h2 className="font-notch font-normal text-2xl md:text-3xl text-[#171717]">
            The process, <span className="text-[#5C5C5C]">in brief.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              step: "01",
              title: "Understand & Map",
              desc: "Deep dive into real user needs, business goals, and edge cases before drawing any pixels.",
            },
            {
              step: "02",
              title: "Wireframe & Test",
              desc: "Rapid prototyping and low-fidelity iterations to validate navigation clarity and user flows.",
            },
            {
              step: "03",
              title: "Craft & Polish",
              desc: "High-fidelity visual design, micro-interactions, clean design systems, and typography perfection.",
            },
            {
              step: "04",
              title: "Ship & Iterate",
              desc: "Collaboration with engineers to build responsive, accessible, and high-performance products.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-[#F7F7F7] border border-[#E0E0E0] flex flex-col gap-3"
            >
              <span className="font-notch font-bold text-2xl text-[#E8342A]">
                {item.step}
              </span>
              <h3 className="font-notch font-medium text-base text-[#171717]">
                {item.title}
              </h3>
              <p className="text-xs text-[#5C5C5C] font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
