"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageSquare,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  FileText,
  Calendar,
  Home as HomeIcon,
  Navigation,
  Globe,
  ArrowRight
} from "lucide-react";
import { BookingModal } from "@/components/booking/BookingModal";
import { Loader2, AlertCircle } from "lucide-react";
import { submitToWeb3Forms } from "@/lib/web3forms";
import { PHYSICAL_BRANCHES } from "@/data/locations";
import { validatePhoneNumber, validateEmailAddress } from "@/lib/formValidation";
import { trackConversionEvent } from "@/components/analytics/GoogleAnalytics";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "General Enquiry",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.name.trim()) {
      setSubmitError("Please enter your full name.");
      return;
    }
    const phoneCheck = validatePhoneNumber(formData.phone);
    if (!phoneCheck.valid) {
      setSubmitError(phoneCheck.error || "Please enter a valid 10-digit mobile number.");
      return;
    }
    const emailCheck = validateEmailAddress(formData.email, false);
    if (!emailCheck.valid) {
      setSubmitError(emailCheck.error || "Please enter a valid email address.");
      return;
    }
    if (!formData.message.trim()) {
      setSubmitError("Please enter your message.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    const result = await submitToWeb3Forms({
      subject: `New Enquiry: ${formData.subject} – ${formData.name}`,
      from_name: formData.name || "Website Visitor",
      "Customer Name": formData.name,
      "Phone Number": formData.phone,
      "Email Address": formData.email || "Not provided",
      "Enquiry Subject": formData.subject,
      "Message": formData.message,
    });

    setIsSubmitting(false);

    if (result.success) {
      trackConversionEvent("contact_form_submitted");
      setFormSubmitted(true);
    } else {
      setSubmitError(result.message || "Submission failed. Please try again or call us directly.");
    }
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO */}
      <section className="bg-gradient-to-b from-teal-950 via-slate-900 to-slate-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-950 px-3 py-1 rounded-full border border-teal-800">
            24/7 Patient Support & Contact Hub
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white">Contact Us</h1>
          <p className="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
            Have questions about test bookings, home collection, or results? Reach out to our customer care team — we're here to help.
          </p>
        </div>
      </section>


      {/* 4 CONFIRMED PHYSICAL BRANCH LOCATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200/60 px-3.5 py-1 rounded-full">
              Physical Walk-In Locations
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">
              Our 4 Confirmed Laboratory &amp; Hospital Branches
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Visit any of our physical centers for on-site diagnostic sample collection, urgent reports, and clinical consultations.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Need doorstep collection?</span>
            <Link
              href="/home-sample-collection#pincode"
              className="text-xs font-bold text-teal-700 hover:text-teal-800 underline"
            >
              Check Pincode Coverage →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PHYSICAL_BRANCHES.map((b, index) => (
            <div
              key={b.id}
              className={`rounded-3xl p-6 border transition-all shadow-sm hover:shadow-md flex flex-col justify-between space-y-4 ${
                b.isMainBranch
                  ? "bg-gradient-to-br from-teal-900 via-slate-900 to-cyan-950 text-white border-teal-700/50"
                  : "bg-white text-slate-800 border-slate-200"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-0.5 rounded-full inline-block ${
                        b.isMainBranch
                          ? "bg-teal-400 text-slate-950"
                          : "bg-teal-50 text-teal-700 border border-teal-200/60"
                      }`}
                    >
                      {b.isMainBranch ? "Main Reference Lab" : `Branch ${index + 1}`}
                    </span>
                    <h3 className={`text-lg font-black ${b.isMainBranch ? "text-white" : "text-slate-900"}`}>
                      {b.name}
                    </h3>
                  </div>
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      b.isMainBranch ? "bg-white/10 text-teal-300" : "bg-teal-50 text-teal-700"
                    }`}
                  >
                    <MapPin className="w-5 h-5" />
                  </div>
                </div>

                <p className={`text-xs leading-relaxed ${b.isMainBranch ? "text-slate-300" : "text-slate-600"}`}>
                  <strong className="block mb-0.5 font-bold">Address:</strong>
                  {b.address}
                </p>

                <div
                  className={`p-3 rounded-xl text-xs space-y-1.5 ${
                    b.isMainBranch ? "bg-white/5 border border-white/10" : "bg-slate-50 border border-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Clock className={`w-3.5 h-3.5 shrink-0 ${b.isMainBranch ? "text-teal-300" : "text-teal-700"}`} />
                    <span className={b.isMainBranch ? "text-slate-300" : "text-slate-600"}>
                      {b.timing}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className={`w-3.5 h-3.5 shrink-0 ${b.isMainBranch ? "text-teal-300" : "text-teal-700"}`} />
                    <a
                      href="tel:+919028284747"
                      className={`font-semibold hover:underline ${
                        b.isMainBranch ? "text-teal-300" : "text-teal-700"
                      }`}
                    >
                      +91 9028284747
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100/20">
                <span className={`text-[11px] font-mono ${b.isMainBranch ? "text-teal-300" : "text-slate-500"}`}>
                  Pincode: {b.pincode}
                </span>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(`${b.name}, ${b.address}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition ${
                    b.isMainBranch
                      ? "bg-teal-400 hover:bg-teal-300 text-slate-950"
                      : "bg-teal-700 hover:bg-teal-800 text-white"
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HELPLINE & WHATSAPP SUPPORT CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400">Phone Helpline</span>
              <p className="text-sm font-black text-slate-900 mt-0.5">+91 9028284747</p>
              <a href="tel:+919028284747" className="text-xs text-teal-700 font-bold hover:underline">Call Directly →</a>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400">WhatsApp Support</span>
              <p className="text-sm font-black text-slate-900 mt-0.5">+91 7391914555</p>
              <a href="https://wa.me/917391914555" target="_blank" rel="noreferrer" className="text-xs text-emerald-700 font-bold hover:underline">Chat on WhatsApp →</a>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400">Official Email</span>
              <p className="text-sm font-black text-slate-900 mt-0.5">rajgadhospitalkk@gmail.com</p>
              <a href="mailto:rajgadhospitalkk@gmail.com" className="text-xs text-teal-700 font-bold hover:underline">Send Email →</a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT / ENQUIRY FORM */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl space-y-6">
          
          <div className="text-center max-w-lg mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
              Send a Message
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-2">General Enquiry & Feedback</h2>
            <p className="text-xs text-slate-500 mt-1">Our support team will respond to your query within 2 hours.</p>
          </div>

          {!formSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-600 text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 9028284747"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-600 text-xs outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-600 text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Subject / Enquiry Type *</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-600 text-xs outline-none bg-white"
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Test Booking Inquiry">Test Booking Inquiry</option>
                    <option value="Home Collection Status">Home Collection Status</option>
                    <option value="Report Discrepancy / Inquiry">Report Discrepancy / Inquiry</option>
                    <option value="Corporate / Partnership">Corporate / Partnership</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Your Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can we assist you today?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-600 text-xs outline-none"
                />
              </div>

              {submitError && (
                <div className="flex items-start gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-700 to-cyan-700 hover:from-teal-800 hover:to-cyan-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Enquiry Message</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="p-8 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-slate-900">Message Received!</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you for contacting Shree Diagnostic Center. Our clinical care representative will get back to you shortly.
                </p>
              </div>

              {/* Related Promotion Underneath (Requirement 2 & 3) */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-900 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-teal-700/50 shadow-md text-left">
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-300 bg-teal-950 px-2.5 py-0.5 rounded-full border border-teal-800">
                    Complimentary Patient Offer
                  </span>
                  <h4 className="text-sm font-bold text-white">Full Body Health Checkup Package</h4>
                  <p className="text-xs text-slate-300">
                    Get up to 62% off on 78 vital organ screening parameters with doorstep home sample collection.
                  </p>
                </div>
                <a
                  href="/images/Posters/img1_v.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition whitespace-nowrap"
                >
                  <span>View Package PDF</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-teal-700 text-white font-bold text-xs hover:bg-teal-800 transition cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* QUICK BOOKING CTAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-800 to-cyan-950 text-white rounded-3xl p-8 text-center space-y-4">
          <h3 className="text-2xl font-black text-white">Need Urgent Diagnostic Testing?</h3>
          <p className="text-teal-100 text-xs">Book online or schedule doorstep sample collection now.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => setBookingModalOpen(true)}
              className="px-6 py-3 rounded-xl bg-teal-400 text-slate-950 font-black text-xs shadow-md"
            >
              Book a Test
            </button>
            <Link
              href="/home-sample-collection"
              className="px-6 py-3 rounded-xl bg-white/10 text-white border border-white/20 font-bold text-xs"
            >
              Book Home Collection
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
