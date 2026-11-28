"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Heart, Hourglass } from "lucide-react";
import BookACallModal from "@/components/BookACallModal";
import { db, doc, onSnapshot } from "@/lib/firebase";

interface FooterProps {
  ctaVerb?: string;
}

export default function Footer({ ctaVerb = "dream" }: FooterProps) {
  const [visitorCount, setVisitorCount] = useState<number | string>("...");
  const [showHourglass, setShowHourglass] = useState(false);
  const [rotatingWord, setRotatingWord] = useState(ctaVerb);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  const verbs = ["dream", "design", "build", "ship", "develop"];

  useEffect(() => {
    const VISITOR_KEY = "portfolio_visitor_tracked";
    const hasVisited = sessionStorage.getItem(VISITOR_KEY);
    const isNewVisitor = !hasVisited;

    if (isNewVisitor) {
      sessionStorage.setItem(VISITOR_KEY, "true");
    }

    const syncVisitorCount = async () => {
      try {
        const res = await fetch("/api/visitor-count", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isNewVisitor }),
        });
        const data = await res.json();
        if (typeof data.count === "number") {
          setVisitorCount(data.count);
        }
      } catch (err) {
        console.error("Failed to sync visitor count:", err);
      }
    };

    syncVisitorCount();

    // Real-time live listener via Firestore
    const unsubscribe = onSnapshot(
      doc(db, "stats", "visitors"),
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (typeof data?.count === "number") {
            setVisitorCount(data.count);
          }
        }
      },
      (err) => {
        console.error("Realtime visitor listener error:", err);
      }
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let index = verbs.indexOf(ctaVerb);
    if (index === -1) index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % verbs.length;
      setRotatingWord(verbs[index]);
    }, 2500);

    return () => clearInterval(interval);
  }, [ctaVerb]);

  return (
    <>
      <BookACallModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
      />

      <footer className="relative w-full bg-gradient-to-t from-[#E8342A] via-[#E8342A] to-white flex flex-col items-center pt-16 overflow-hidden">
        {/* Curved White Content Card */}
        <div className="w-[calc(100%-32px)] md:w-[calc(100%-72px)] bg-white rounded-b-[24px] shadow-sm flex flex-col items-center pt-16 md:pt-28 pb-12 md:pb-20 px-6 md:px-12">
          <div className="w-full max-w-[1168px] flex flex-col gap-12 md:gap-16">
            {/* Top CTA Heading */}
            <div className="w-full border-b border-[#E0E0E0] pb-12 md:pb-16">
              <h2 className="font-notch font-medium text-4xl sm:text-5xl md:text-6xl text-[#171717] tracking-tight leading-[1.15]">
                Let&apos;s{" "}
                <span className="inline-block text-[#171717] transition-all duration-300">
                  {rotatingWord}
                </span>
                <br />
                <span className="text-[#5C5C5C]">incredible work </span>
                <span className="text-[#E8342A]">together</span>
                <span className="text-[#171717]">.</span>
              </h2>
            </div>

            {/* Links & Info Section */}
            <div className="flex flex-col gap-12">
              {/* Designer Bio & Let's Talk Button */}
              <div className="flex flex-col gap-6 items-start max-w-2xl">
                <p className="text-base sm:text-lg md:text-xl text-[#5C5C5C] font-light leading-relaxed">
                  I help teams turn vague ideas into products people actually want. Based in Tamil Nadu — open to opportunities.
                </p>
                <button
                  onClick={() => setIsBookModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-all shadow-sm group cursor-pointer"
                >
                  <span>Let&apos;s talk</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>

              {/* Links Grid: PAGES, CONNECT, REACH OUT */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10 md:gap-16 pt-8 border-t border-[#E0E0E0]/80">
                {/* Pages Navigation Col */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-notch font-bold text-xs tracking-wider text-[#A3A3A3] uppercase">
                    PAGES
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      { name: "Home", href: "/" },
                      { name: "About", href: "/about" },
                      { name: "Works", href: "/works" },
                      { name: "Resume", href: "/resume" },
                      { name: "Useful Assets", href: "/useful-assets" },
                    ].map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="text-base md:text-lg text-[#171717] hover:text-[#E8342A] transition-colors duration-150 font-light"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Connect Social Links Col */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-notch font-bold text-xs tracking-wider text-[#A3A3A3] uppercase">
                    CONNECT
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {[
                      { name: "LinkedIn", href: "https://www.linkedin.com/in/saravana-selvaraju/" },
                      { name: "Instagram", href: "https://www.instagram.com/hey_.saroo/?hl=en" },
                      { name: "GitHub", href: "https://github.com/Saravanaofficialpmv" },
                      { name: "WhatsApp", href: "https://wa.me/919080407021?text=Hi%20Saravana,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect." },
                    ].map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base md:text-lg text-[#171717] hover:text-[#E8342A] transition-colors duration-150 font-light"
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Reach Out & Visitor Count Col */}
                <div className="flex flex-col gap-3 col-span-2 md:col-span-1 pt-4 md:pt-0 border-t md:border-t-0 border-[#E0E0E0]/60">
                  <h3 className="font-notch font-bold text-xs tracking-wider text-[#A3A3A3] uppercase">
                    REACH OUT
                  </h3>
                  <a
                    href="mailto:saravanapmvofficial@gmail.com"
                    className="text-base md:text-lg text-[#171717] hover:text-[#E8342A] font-light break-all transition-colors"
                  >
                    saravanapmvofficial@gmail.com
                  </a>

                  <div className="flex flex-col gap-1 pt-4 mt-2">
                    <span className="text-sm text-[#5C5C5C] font-light">
                      You&apos;re visitor number:
                    </span>
                    <span className="font-notch font-bold text-3xl sm:text-4xl text-[#E8342A] tracking-tight">
                      {visitorCount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Red Decorative Section */}
        <div className="w-full flex flex-col items-center gap-12 py-12 md:py-16 text-white">
          {/* Full-Width Edge-to-Edge Geometric Shapes Row */}
          <div className="w-full overflow-hidden flex items-center justify-center">
            <div className="flex items-center justify-center gap-9 md:gap-11 shrink-0 opacity-[0.22]">
              {Array.from({ length: 33 }, (_, i) => {
                const cycle = ["hourglass", "clover", "semicircles", "hexagon"] as const;
                const shape = cycle[(i + 2) % 4];
                return (
                  <svg
                    key={i}
                    className="w-9 h-9 md:w-11 md:h-11 shrink-0 fill-current"
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                  >
                    {shape === "hourglass" && (
                      <>
                        <path d="M 0 0 L 100 0 A 50 50 0 0 1 0 0 Z" />
                        <path d="M 0 100 A 50 50 0 0 1 100 100 Z" />
                      </>
                    )}
                    {shape === "clover" && (
                      <path d="M 0 0 H 34 C 41 0 46 5 50 14 C 54 5 59 0 66 0 H 100 V 34 C 95 40 90 45 86 50 C 90 55 95 60 100 66 V 100 H 66 C 59 100 54 95 50 86 C 46 95 41 100 34 100 H 0 V 66 C 5 60 10 55 14 50 C 10 45 5 40 0 34 Z" />
                    )}
                    {shape === "semicircles" && (
                      <>
                        <path d="M 0 50 A 50 50 0 0 1 100 50 Z" />
                        <path d="M 0 100 A 50 50 0 0 1 100 100 Z" />
                      </>
                    )}
                    {shape === "hexagon" && (
                      <path d="M 42 2.5 C 47 0 53 0 58 2.5 L 95 21 C 98.5 22.8 100 25.5 100 30 L 100 70 C 100 74.5 98.5 77.2 95 79 L 58 97.5 C 53 100 47 100 42 97.5 L 5 79 C 1.5 77.2 0 74.5 0 70 L 0 30 C 0 25.5 1.5 22.8 5 21 Z" />
                    )}
                  </svg>
                );
              })}
            </div>
          </div>

          {/* Copyright Bar */}
          <div className="flex items-center gap-2 text-xs md:text-sm font-notch font-light">
            <span>© 2026 DESIGNED WITH</span>
            <button
              onClick={() => setShowHourglass(!showHourglass)}
              className="p-1 hover:scale-125 transition-transform duration-200 cursor-pointer"
              aria-label="Toggle Heart or Hourglass"
            >
              {showHourglass ? (
                <Hourglass className="w-4 h-4 text-white fill-white" />
              ) : (
                <Heart className="w-4 h-4 text-white fill-white" />
              )}
            </button>
            <span>BY SARAVANA S</span>
          </div>
        </div>
      </footer>
    </>
  );
}
