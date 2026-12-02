"use client";

import { useState, type FormEvent } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

type InquiryType = "Distribution" | "Supply" | "Investment" | "General";

interface FormState {
  companyName: string;
  inquiryType: InquiryType;
  targetConcern: string;
  email: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  companyName: "",
  inquiryType: "Distribution",
  targetConcern: "Elitebanga Food & Beverage Ltd. (Jomidar)",
  email: "",
  message: "",
};

export function ContactSection() {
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
    <section className="border-b border-slate-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Corporate Headquarters Info */}
          <div className="lg:col-span-5">
            <span className="corporate-badge-gold">Corporate Desk</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240]">
              Direct B2B &amp; Institutional Channels
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
              Connect with Elitebanga Group for regional distribution, FMCG
              supply partnerships, cross-border trade inquiries, careers, or
              strategic investment dialogue.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F4F7FA] p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-[#0B2240]">
                    Corporate Headquarters
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    Elitebanga Group Corporate House, Dhaka, Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F4F7FA] p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-[#0B2240]">
                    Central Partnerships Email
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    partnerships@elitebangagroup.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F4F7FA] p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-[#0B2240]">
                    Business Hours &amp; Response SLA
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    Sunday – Thursday, 9:00 AM – 6:00 PM BST. Dedicated
                    representatives respond within 1–2 business days.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive B2B Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-7 shadow-sm sm:p-9">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <Building2
                    className="h-5 w-5 text-[#C59B27]"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-lg font-bold text-[#0B2240]">
                    B2B &amp; Distribution Inquiry Form
                  </h3>
                </div>
                <span className="corporate-badge">Confidential</span>
              </div>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C59B27]/15 text-[#9A7611]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-heading text-xl font-bold text-[#0B2240]">
                    Corporate Inquiry Logged
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#334155]">
                    Thank you,{" "}
                    <strong className="font-semibold text-[#0B2240]">
                      {form.companyName}
                    </strong>
                    . Your{" "}
                    <strong className="font-semibold text-[#0B2240]">
                      {form.inquiryType}
                    </strong>{" "}
                    inquiry for{" "}
                    <strong className="font-semibold text-[#0B2240]">
                      {form.targetConcern}
                    </strong>{" "}
                    has been routed to the appropriate directorate. We will
                    reply to <span className="underline">{form.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2240] hover:border-[#C59B27]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                      >
                        Company / Organization Name
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        required
                        placeholder="e.g., Bengal Distribution Co."
                        value={form.companyName}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            companyName: e.target.value,
                          }))
                        }
                        className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2240] placeholder:text-slate-400 focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiryType"
                        className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={form.inquiryType}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            inquiryType: e.target.value as InquiryType,
                          }))
                        }
                        className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                      >
                        <option value="Distribution">Distribution</option>
                        <option value="Supply">Supply</option>
                        <option value="Investment">Investment</option>
                        <option value="General">General</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="targetConcern"
                        className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                      >
                        Target Concern / Subsidiary
                      </label>
                      <select
                        id="targetConcern"
                        name="targetConcern"
                        value={form.targetConcern}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            targetConcern: e.target.value,
                          }))
                        }
                        className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2240] focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                      >
                        <option value="Elitebanga Food & Beverage Ltd. (Jomidar)">
                          Elitebanga Food &amp; Beverage (Jomidar)
                        </option>
                        <option value="Elitebanga Fashions Limited (Shilpalay)">
                          Elitebanga Fashions (Shilpalay)
                        </option>
                        <option value="Elitebanga Toiletries Ltd.">
                          Elitebanga Toiletries Ltd.
                        </option>
                        <option value="Elitebanga Global Trade (Looklify)">
                          Elitebanga Global Trade (Looklify)
                        </option>
                        <option value="Elitebanga Tech Ecosystem (KoriKhata)">
                          Elitebanga Tech (KoriKhata)
                        </option>
                        <option value="One World Hands (CSR)">
                          One World Hands (CSR)
                        </option>
                        <option value="Group Corporate Headquarters">
                          Group Corporate Headquarters
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                      >
                        Corporate Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2240] placeholder:text-slate-400 focus:border-[#C59B27] focus:outline-none focus:ring-2 focus:ring-[#C59B27]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold tracking-wide text-[#0B2240] uppercase"
                    >
                      Proposal / Inquiry Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Share your target region, distribution volume, supply proposal, or partnership objectives..."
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

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Protected under Elitebanga Group confidentiality policy.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B2240] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#102A43]"
                    >
                      <span>Submit Corporate Inquiry</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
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
