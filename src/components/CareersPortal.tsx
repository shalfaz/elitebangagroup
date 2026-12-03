"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  MapPin,
  Send,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CAREER_ROLES, type CareerRole } from "@/data/corporate";

interface ApplicationForm {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  portfolioLink: string;
  coverNote: string;
}

const ROLES_BN: Record<
  string,
  { title: string; subsidiary: string; department: string; location: string; type: string }
> = {
  "role-1": {
    title: "রিজিওনাল ডিস্ট্রিবিউশন ম্যানেজার",
    subsidiary: "এলিটবঙ্গ ফুড অ্যান্ড বেভারেজ লিমিটেড (জমিদার)",
    department: "সেলস ও ডিস্ট্রিবিউশন",
    location: "ঢাকা / দেশব্যাপী",
    type: "পূর্ণকালীন",
  },
  "role-2": {
    title: "ক্রস-বর্ডার ট্রেড অপারেশনস স্পেশালিস্ট",
    subsidiary: "এলিটবঙ্গ গ্লোবাল ট্রেড লিমিটেড (Looklify)",
    department: "সাপ্লাই চেইন",
    location: "ঢাকা / রিমোট",
    type: "পূর্ণকালীন",
  },
  "role-3": {
    title: "টেক্সটাইল প্রোডাকশন ও কোয়ালিটি লিড",
    subsidiary: "এলিটবঙ্গ ফ্যাশনস লিমিটেড (শিল্পালয়)",
    department: "প্রোডাকশন",
    location: "ঢাকা",
    type: "পূর্ণকালীন",
  },
  "role-4": {
    title: "ফুড কোয়ালিটি অ্যাসিউরেন্স ও কমপ্লায়েন্স অফিসার",
    subsidiary: "এলিটবঙ্গ ফুড অ্যান্ড বেভারেজ লিমিটেড (জমিদার)",
    department: "কোয়ালিটি অ্যাসিউরেন্স",
    location: "ঢাকা",
    type: "পূর্ণকালীন",
  },
  "role-5": {
    title: "কমিউনিটি প্রোগ্রামস কো-অর্ডিনেটর",
    subsidiary: "One World Hands (সিএসআর)",
    department: "সামাজিক অবদান",
    location: "ঢাকা / মাঠ পর্যায়",
    type: "পূর্ণকালীন",
  },
  "role-6": {
    title: "কর্পোরেট ফাইন্যান্স ও অডিট অ্যানালিস্ট",
    subsidiary: "এলিটবঙ্গ গ্রুপ প্রধান কার্যালয়",
    department: "ফাইন্যান্স",
    location: "ঢাকা",
    type: "পূর্ণকালীন",
  },
};

export function CareersPortal() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<ApplicationForm>({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    portfolioLink: "",
    coverNote: "",
  });

  const openModal = (role?: CareerRole) => {
    setSelectedRole(role ?? null);
    setForm({
      fullName: "",
      email: "",
      phone: "",
      position: role ? `${role.title} — ${role.subsidiary}` : "General Application",
      portfolioLink: "",
      coverNote: "",
    });
    setSubmitted(false);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-[#F4F7FA] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="corporate-badge-gold">
                {isBn ? "খালি পদসমূহ" : "Open Positions"}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                {isBn ? "বর্তমান চাকরির সুযোগসমূহ" : "Current Opportunities"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openModal()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B2240] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#102A43] sm:w-auto"
            >
              <span>
                {isBn ? "সাধারণ আবেদন জমা দিন" : "Submit General Application"}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E5C158]" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            {CAREER_ROLES.map((role) => {
              const roleBn = ROLES_BN[role.id];
              return (
                <div
                  key={role.id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="corporate-badge">
                        {isBn && roleBn ? roleBn.department : role.department}
                      </span>
                      <span className="corporate-badge-gold shrink-0">
                        {isBn && roleBn ? roleBn.type : role.type}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0B2240]">
                      {isBn && roleBn ? roleBn.title : role.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold text-[#9A7611]">
                      {isBn && roleBn ? roleBn.subsidiary : role.subsidiary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {isBn && roleBn ? roleBn.location : role.location}
                    </span>
                    <button
                      type="button"
                      onClick={() => openModal(role)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2240] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#102A43]"
                    >
                      <Briefcase className="h-3.5 w-3.5 text-[#E5C158]" />
                      <span>{isBn ? "আবেদন করুন →" : "Apply Now →"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accessible Careers Application Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2240]/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="careers-modal-title"
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="corporate-badge-gold">
                  {isBn ? "ক্যারিয়ার আবেদন" : "Career Application"}
                </span>
                <h3
                  id="careers-modal-title"
                  className="mt-2 font-heading text-xl font-extrabold text-[#0B2240]"
                >
                  {selectedRole
                    ? selectedRole.title
                    : isBn
                    ? "সাধারণ ক্যারিয়ার আবেদন"
                    : "General Application"}
                </h3>
                {selectedRole && (
                  <p className="mt-0.5 text-xs font-semibold text-[#9A7611]">
                    {selectedRole.subsidiary} · {selectedRole.location}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close application form"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-[#C59B27] hover:text-[#0B2240]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C59B27]/15 text-[#9A7611]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h4 className="mt-4 font-heading text-xl font-bold text-[#0B2240]">
                  {isBn ? "আবেদন সফলভাবে গৃহীত হয়েছে" : "Application Submitted"}
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#334155]">
                  {isBn
                    ? `ধন্যবাদ, ${form.fullName}। "${form.position}" পদের জন্য আপনার আবেদন আমাদের এইচআর টিমের কাছে পৌঁছেছে।`
                    : `Thank you, ${form.fullName}. Your application for "${form.position}" has been logged with Elitebanga Group Talent Acquisition. We will contact you at ${form.email} if shortlisted.`}
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#0B2240] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#102A43]"
                >
                  {isBn ? "বন্ধ করুন" : "Done"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="app-fullName"
                      className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                    >
                      {isBn ? "পূর্ণ নাম" : "Full Name"}
                    </label>
                    <input
                      id="app-fullName"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, fullName: e.target.value }))
                      }
                      className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 px-3.5 text-sm text-[#0B2240] focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="app-email"
                      className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                    >
                      {isBn ? "ইমেইল" : "Email Address"}
                    </label>
                    <input
                      id="app-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 px-3.5 text-sm text-[#0B2240] focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="app-phone"
                      className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                    >
                      {isBn ? "ফোন নম্বর" : "Phone Number"}
                    </label>
                    <input
                      id="app-phone"
                      type="tel"
                      required
                      placeholder="+880 1XXX-XXXXXX"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 px-3.5 text-sm text-[#0B2240] focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="app-position"
                      className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                    >
                      {isBn ? "আবেদনের পদ" : "Position Applied For"}
                    </label>
                    <input
                      id="app-position"
                      type="text"
                      required
                      value={form.position}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, position: e.target.value }))
                      }
                      className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 bg-[#F4F7FA] px-3.5 text-sm font-medium text-[#0B2240] focus:border-[#C59B27] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="app-link"
                    className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                  >
                    {isBn
                      ? "পোর্টফোলিও / লিংকডইন / সিভি ড্রাইভ লিংক"
                      : "Portfolio / LinkedIn / CV Drive Link"}
                  </label>
                  <input
                    id="app-link"
                    type="url"
                    required
                    placeholder="https://drive.google.com/... or https://linkedin.com/in/..."
                    value={form.portfolioLink}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, portfolioLink: e.target.value }))
                    }
                    className="mt-1.5 block h-11 w-full rounded-lg border border-slate-300 px-3.5 text-sm text-[#0B2240] focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="app-cover"
                    className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                  >
                    {isBn ? "সংক্ষিপ্ত পরিচিতি" : "Cover Note"}
                  </label>
                  <textarea
                    id="app-cover"
                    rows={4}
                    required
                    placeholder={
                      isBn
                        ? "আপনার অভিজ্ঞতা এবং কেন আপনি এলিটবঙ্গ গ্রুপে যুক্ত হতে চান তা সংক্ষেপে লিখুন..."
                        : "Briefly highlight your relevant experience and why you want to join Elitebanga Group..."
                    }
                    value={form.coverNote}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, coverNote: e.target.value }))
                    }
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                  />
                </div>

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {isBn ? "বাতিল" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B2240] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#102A43]"
                  >
                    <span>{isBn ? "আবেদন পাঠান" : "Submit Application"}</span>
                    <Send className="h-4 w-4 text-[#E5C158]" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
