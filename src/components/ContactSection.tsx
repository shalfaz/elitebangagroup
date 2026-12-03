"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Handshake,
  Mail,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type InquiryCategory =
  | "General Inquiry"
  | "Distribution & Supply"
  | "Brand Partnership"
  | "Investor Relations";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  category: InquiryCategory;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  category: "General Inquiry",
  subject: "",
  message: "",
};

export function ContactSection() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Column: Corporate Office & Partnership Details */}
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="corporate-badge-gold">
                {isBn ? "যোগাযোগ করুন" : "Get In Touch"}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240]">
                {isBn
                  ? "কর্পোরেট কার্যালয় ও অংশীদারিত্ব"
                  : "Corporate Office & Partnerships"}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                {isBn
                  ? "সাধারণ যোগাযোগ, আঞ্চলিক ডিস্ট্রিবিউশন, ব্র্যান্ড অংশীদারিত্ব বা বিনিয়োগ সংক্রান্ত বিষয়ে আমাদের ঢাকা প্রধান কার্যালয়ে যোগাযোগ করুন।"
                  : "Reach our Dhaka corporate office for general communications, regional distribution, strategic brand alliances, or investor relations across Elitebanga Group's operating concerns."}
              </p>
            </div>

            <div className="mt-8 flex flex-1 flex-col justify-between gap-4">
              {/* Corporate Headquarters */}
              <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-[#F4F7FA] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                    {isBn ? "প্রধান কার্যালয়" : "Corporate Headquarters"}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                    {isBn ? (
                      <>
                        এলিটবঙ্গ গ্রুপ কর্পোরেট হাউস
                        <br />
                        ঢাকা, বাংলাদেশ
                      </>
                    ) : (
                      <>
                        Elitebanga Group Corporate House
                        <br />
                        Dhaka, Bangladesh
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* General & Corporate Inquiries */}
              <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-[#F4F7FA] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                    {isBn
                      ? "সাধারণ ও কর্পোরেট অনুসন্ধান"
                      : "General & Corporate Inquiries"}
                  </h3>
                  <div className="mt-1 space-y-1 text-sm text-[#334155]">
                    <p>
                      <a
                        href="mailto:info@elitebangagroup.com"
                        className="font-medium transition-colors hover:text-[#C59B27]"
                      >
                        info@elitebangagroup.com
                      </a>
                    </p>
                    <p>
                      <a
                        href="mailto:partnerships@elitebangagroup.com"
                        className="font-medium transition-colors hover:text-[#C59B27]"
                      >
                        partnerships@elitebangagroup.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Investor, Distribution & Strategic Partnerships */}
              <div className="flex items-start gap-4 rounded-xl border border-[#C59B27]/35 bg-[#F4F7FA] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                  <Handshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                    {isBn
                      ? "বিনিয়োগ, ডিস্ট্রিবিউশন ও কর্পোরেট পার্টনারশিপ"
                      : "Investor, Distribution & Corporate Partnerships"}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#334155] text-justify">
                    {isBn
                      ? "জমিদারের আঞ্চলিক ডিস্ট্রিবিউশন, শিল্পালয়ের রিটেইল অংশীদারিত্ব, Looklify ক্রস-বর্ডার বাণিজ্য এবং প্রাতিষ্ঠানিক বিনিয়োগ বিষয়ে বিশেষায়িত সহায়তা।"
                      : "Dedicated commercial support for Jomidar regional distribution, Shilpalay retail partnerships, Looklify cross-border trade, and institutional investor inquiries."}
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-[#F4F7FA] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                    {isBn ? "অফিস সময়সূচি" : "Business Hours"}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                    {isBn
                      ? "রবিবার – বৃহস্পতিবার, সকাল ৯:০০ – সন্ধ্যা ৬:০০ (BST)"
                      : "Sunday – Thursday, 9:00 AM – 6:00 PM (BST)"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Universal "Send Us a Message" Form */}
          <div className="flex h-full flex-col">
            <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
              <div>
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="font-heading text-xl font-extrabold text-[#0B2240]">
                    {isBn ? "আমাদের বার্তা পাঠান" : "Send Us a Message"}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {isBn
                      ? "নিচের ফর্মটি পূরণ করুন, আমাদের টিম ১–২ কর্মদিবসের মধ্যে আপনার সাথে যোগাযোগ করবে।"
                      : "Select an inquiry category below and our corporate desk will respond within 1–2 business days."}
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="my-auto py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C59B27]/15 text-[#9A7611]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-heading text-xl font-bold text-[#0B2240]">
                    {isBn ? "বার্তা গৃহীত হয়েছে" : "Message Received"}
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#334155]">
                    {isBn
                      ? `ধন্যবাদ, ${form.fullName}। আপনার বার্তা সফলভাবে আমাদের কর্পোরেট ডেস্কে পৌঁছেছে। আমরা শীঘ্রই ${form.email} ঠিকানায় উত্তর পাঠাব।`
                      : `Thank you, ${form.fullName}. Your ${form.category} submission has been routed to the appropriate Elitebanga Group desk. We will reply to ${form.email} shortly.`}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#C59B27] hover:text-[#9A7611]"
                  >
                    {isBn ? "আরেকটি বার্তা পাঠান" : "Send Another Message"}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 flex flex-1 flex-col justify-between space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                      >
                        {isBn ? "পূর্ণ নাম" : "Full Name"}
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        placeholder={isBn ? "আপনার নাম" : "Your full name"}
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            fullName: e.target.value,
                          }))
                        }
                        className="mt-2 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B2240] placeholder:text-slate-400 focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                      >
                        {isBn ? "ইমেইল ঠিকানা" : "Email Address"}
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="mt-2 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B2240] placeholder:text-slate-400 focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                      >
                        {isBn ? "ফোন নম্বর" : "Phone Number"}
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+880 1XXX-XXXXXX"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        className="mt-2 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B2240] placeholder:text-slate-400 focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="category"
                        className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                      >
                        {isBn ? "বিষয়ের ধরন" : "Inquiry Category"}
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={form.category}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            category: e.target.value as InquiryCategory,
                          }))
                        }
                        className="mt-2 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B2240] focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                      >
                        <option value="General Inquiry">
                          {isBn ? "সাধারণ অনুসন্ধান" : "General Inquiry"}
                        </option>
                        <option value="Distribution & Supply">
                          {isBn
                            ? "ডিস্ট্রিবিউশন ও সরবরাহ"
                            : "Distribution & Supply"}
                        </option>
                        <option value="Brand Partnership">
                          {isBn ? "ব্র্যান্ড পার্টনারশিপ" : "Brand Partnership"}
                        </option>
                        <option value="Investor Relations">
                          {isBn ? "বিনিয়োগ সম্পর্ক" : "Investor Relations"}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                    >
                      {isBn ? "বিষয়" : "Subject"}
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      placeholder={
                        isBn
                          ? "আপনার বার্তার সংক্ষিপ্ত বিষয়"
                          : "Brief subject of your inquiry"
                      }
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          subject: e.target.value,
                        }))
                      }
                      className="mt-2 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B2240] placeholder:text-slate-400 focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                    >
                      {isBn ? "বার্তা" : "Message"}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder={
                        isBn
                          ? "আপনার বার্তা, ডিস্ট্রিবিউশন এলাকা বা অংশীদারিত্বের বিস্তারিত লিখুন..."
                          : "Share your message, distribution region, partnership scope, or investment inquiry..."
                      }
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2240] placeholder:text-slate-400 focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B2240] px-7 py-3.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] focus-visible:ring-offset-2 sm:w-auto"
                    >
                      <span>{isBn ? "বার্তা পাঠান" : "Submit Message"}</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#E5C158]"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
