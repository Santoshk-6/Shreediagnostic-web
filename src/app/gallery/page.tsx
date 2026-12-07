"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { BookingModal } from "@/components/booking/BookingModal";

interface GalleryItem {
  id: number;
  title: string;
  section: "laboratory" | "team" | "activities";
  categoryName: string;
  tag: string;
  description: string;
  bgGradient: string;
  images?: string[];
}

function CardImageSlider({ images, title }: { images: string[]; title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (isPaused || images.length <= 1) return;
    const timer = setInterval(nextSlide, 3000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide, images.length]);

  return (
    <div
      className="absolute inset-0 z-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {images.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={`${title} - ${idx + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            idx === currentIndex ? "opacity-100 scale-105 group-hover:scale-110 transition-all duration-700" : "opacity-0 pointer-events-none"
          }`}
        />
      ))}

      {/* Readability gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-950/55" />

      {/* Subtle Prev / Next arrows on hover */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-white/15"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-white/15"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Slide indicator dots */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to image ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentIndex
                    ? "w-4 bg-teal-400"
                    : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "laboratory" | "team" | "activities">("all");
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const galleryItems: GalleryItem[] = [
    // Laboratory
    {
      id: 1,
      title: "Automated Roche Cobas Immunoassay Suite",
      section: "laboratory",
      categoryName: "Lab Equipment",
      tag: "500 Tests/Hr Automation",
      description: "State-of-the-art dual analyzer track running thyroid, cardiac markers, and oncology biomarkers.",
      bgGradient: "from-teal-800 to-slate-900",
      images: [
        "/images/gallery/image.png",
        "/images/gallery/image1.png",
        "/images/gallery/image2.png",
        "/images/gallery/image3.png",
        "/images/gallery/image4.png",
      ],
    },
    {
      id: 2,
      title: "Patient Welcoming & Reception Lounge",
      section: "laboratory",
      categoryName: "Reception",
      tag: "Zero-Wait Registration",
      description: "Air-conditioned ergonomic lounge with digital token dispatch and private consultation bays.",
      bgGradient: "from-cyan-800 to-teal-950"
    },
    {
      id: 3,
      title: "Sterile Cleanroom Phlebotomy Bays",
      section: "laboratory",
      categoryName: "Facilities",
      tag: "ISO Class 7 Cleanroom",
      description: "Ergonomic blood collection recliners equipped with positive patient barcoding systems.",
      bgGradient: "from-slate-800 to-slate-950"
    },
    {
      id: 4,
      title: "High-Throughput Sysmex Hematology Center",
      section: "laboratory",
      categoryName: "Lab Interior",
      tag: "Advanced Cell Counters",
      description: "Automated slide staining and 5-part differential laser flow cytometry for complete hemograms.",
      bgGradient: "from-indigo-900 to-teal-900"
    },

    // Team
    {
      id: 5,
      title: "Senior Medical Pathologists Review Panel",
      section: "team",
      categoryName: "Doctors",
      tag: "MD Clinical Pathologists",
      description: "Daily multi-headed microscope review sessions for complex peripheral blood smears and biopsies.",
      bgGradient: "from-emerald-800 to-teal-950"
    },
    {
      id: 6,
      title: "Certified Clinical Lab Technologists",
      section: "team",
      categoryName: "Technicians",
      tag: "NABL 15189 Trained",
      description: "Licensed medical laboratory technologists performing two-level calibrations and control runs.",
      bgGradient: "from-teal-900 to-slate-900"
    },
    {
      id: 7,
      title: "Patient Care & Phlebotomist Staff",
      section: "team",
      categoryName: "Staff",
      tag: "Certified Phlebotomists",
      description: "Our dedicated home dispatch phlebotomist force delivering punctual, painless sample draws.",
      bgGradient: "from-cyan-900 to-slate-900"
    },

    // Activities
    {
      id: 8,
      title: "Community Monsoon Preventive Health Camp",
      section: "activities",
      categoryName: "Health Camps",
      tag: "1,200+ Citizens Screened",
      description: "Free diabetes screening, BP checkups, and subsidized full body health panels for families.",
      bgGradient: "from-teal-800 to-emerald-950"
    },
    {
      id: 9,
      title: "Corporate Health & Wellness Drive at Tech Park",
      section: "activities",
      categoryName: "Events",
      tag: "Corporate Outreach",
      description: "On-site blood testing and doctor consultations conducted for over 450 corporate executives.",
      bgGradient: "from-slate-900 to-teal-950"
    },
    {
      id: 10,
      title: "Doorstep Phlebotomist Home Dispatch",
      section: "activities",
      categoryName: "Home Sample Collection",
      tag: "Temperature Cold-Chain",
      description: "Phlebotomist preparing cold-chain vaccine carrier box for temperature-sensitive diagnostic samples.",
      bgGradient: "from-cyan-800 to-indigo-950"
    }
  ];

  const filteredItems = galleryItems.filter(item =>
    activeCategory === "all" ? true : item.section === activeCategory
  );

  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO */}
      <section className="bg-gradient-to-b from-teal-950 via-slate-900 to-slate-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-950 px-3.5 py-1 rounded-full border border-teal-800 inline-flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Visual Tour of Shree Diagnostic Center Diagnostic Lab</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white">Laboratory & Facility Gallery</h1>
          <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
            Take a visual tour inside our automated reference laboratory, patient reception suites, medical team, and community health camp activities.
          </p>
        </div>
      </section>

      {/* FILTER TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-200/80 max-w-md mx-auto">
          {(["all", "laboratory", "team", "activities"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveCategory(tab)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold capitalize transition-all ${
                activeCategory === tab
                  ? "bg-teal-700 text-white shadow-md"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              {tab === "all" ? "All Photos" : tab}
            </button>
          ))}
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`h-72 rounded-3xl bg-gradient-to-br ${item.bgGradient} text-white p-6 sm:p-8 flex flex-col justify-between shadow-md hover:shadow-xl transition-all border border-white/10 relative overflow-hidden group`}
            >
              {item.images && item.images.length > 0 && (
                <CardImageSlider images={item.images} title={item.title} />
              )}

              <div className="flex items-center justify-between relative z-10">
                <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 text-teal-200 backdrop-blur-md border border-white/20">
                  {item.categoryName}
                </span>
                <span className="text-[10px] font-bold text-slate-300 bg-black/30 px-2 py-0.5 rounded">
                  {item.tag}
                </span>
              </div>

              <div className={`space-y-2 relative z-10 ${item.images?.length ? "pb-3" : ""}`}>
                <h3 className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-800 to-cyan-950 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <h2 className="text-3xl font-black text-white">Experience High-Tech Pathology in Person</h2>
          <p className="text-teal-100 text-xs sm:text-sm max-w-xl mx-auto">
            Visit our central reference laboratory or book a home phlebotomist visit to sample our world-class healthcare standards.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setBookingModalOpen(true)}
              className="px-8 py-3.5 rounded-2xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-black text-xs shadow-lg transition"
            >
              Book a Diagnostic Test
            </button>
            <Link
              href="/about"
              className="px-8 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition"
            >
              Read About Our Lab & Accreditations
            </Link>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

    </div>
  );
}
