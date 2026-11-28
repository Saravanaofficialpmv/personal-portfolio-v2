"use client";

import ProjectSlideshowModal, { SlideshowSlideItem } from "./ProjectSlideshowModal";

const slides: SlideshowSlideItem[] = [
  {
    id: 1,
    src: "/inka/mockup1.jpg",
    title: "Home Dashboard & AI Invoice Insights",
    caption: "Hand-held view of Inka's home dashboard with total revenue, pending payments, and AI invoice insights.",
  },
  {
    id: 2,
    src: "/inka/mockup2.jpg",
    title: "My Invoices & Financial Statistics",
    caption: "Dual-screen showcase of Invoice Health scoring, client tracking, and monthly revenue vs. expense analytics.",
  },
  {
    id: 3,
    src: "/inka/mockup3.jpg",
    title: "Profile, Bank/UPI & Invoice Settings",
    caption: "Complete freelancer profile configuration with company details, bank & UPI integration, digital signatures, and GST templates.",
  },
];

interface InkaSlideshowModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InkaSlideshowModal({ isOpen, onClose }: InkaSlideshowModalProps) {
  return (
    <ProjectSlideshowModal
      isOpen={isOpen}
      onClose={onClose}
      title="Inka Showcase"
      slides={slides}
    />
  );
}
