"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  CircleHelp,
  FileCheck2,
  FlaskConical,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  Timer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

type FaqCategory = "General FAQs" | "Appointments & tests" | "Results & billing";

const categories: FaqCategory[] = [
  "General FAQs",
  "Appointments & tests",
  "Results & billing",
];

const questions: {
  category: FaqCategory;
  question: string;
  answer: string;
  icon: LucideIcon;
}[] = [
  {
    category: "General FAQs",
    question: "Where is Inova Diagnostics located?",
    answer: "Inova Diagnostics is at No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. Call or WhatsApp 0903 526 1055 if you need help confirming directions.",
    icon: CircleHelp,
  },
  {
    category: "General FAQs",
    question: "Can I speak with someone before visiting?",
    answer: "Yes. Call or email with the name of the requested test and ask whether it is available, its current price, and any preparation instructions.",
    icon: Mail,
  },
  {
    category: "General FAQs",
    question: "Do I need a referral to use your services?",
    answer: "Referral requirements have not been confirmed for the test list. Ask the clinician who recommended the test or contact Inova before visiting.",
    icon: ShieldCheck,
  },
  {
    category: "General FAQs",
    question: "What should I bring to my appointment?",
    answer: "If you have a clinician’s request, keep the exact test name available. Contact Inova to ask whether any documents or other preparation are needed.",
    icon: FileCheck2,
  },
  {
    category: "General FAQs",
    question: "How can I contact the Inova team?",
    answer: "Email info@inovadiagnosticsng.com or call or WhatsApp 0903 526 1055.",
    icon: Mail,
  },
  {
    category: "General FAQs",
    question: "Are the laboratory opening hours 24 hours?",
    answer: "The supplied hours for Inova Diagnostics are 24 hours every day. Confirm that your specific test is available at the time you plan to visit.",
    icon: ShieldCheck,
  },
  {
    category: "General FAQs",
    question: "Can I ask a question before I book?",
    answer: "Yes. Call or WhatsApp 0903 526 1055, or email info@inovadiagnosticsng.com, to confirm current service information.",
    icon: CircleHelp,
  },
  {
    category: "Appointments & tests",
    question: "How do I book an appointment?",
    answer: "Use the appointment enquiry form or call/WhatsApp 0903 526 1055. The website form prepares an email draft; it is sent only after you open and send it.",
    icon: CalendarDays,
  },
  {
    category: "Appointments & tests",
    question: "Do I need to fast before a test?",
    answer: "Preparation depends on the exact investigation. Follow your clinician’s instructions and confirm any fasting or medication questions with a qualified professional.",
    icon: Timer,
  },
  {
    category: "Appointments & tests",
    question: "Which laboratory and diagnostic services do you offer?",
    answer: "The official test list has not been supplied for this website. Contact Inova with a test name to confirm availability before travelling.",
    icon: FlaskConical,
  },
  {
    category: "Appointments & tests",
    question: "Can I change or cancel my appointment?",
    answer: "The website prepares an email request rather than reserving a time. Contact Inova directly if you need to update an enquiry or confirm a visit.",
    icon: CalendarDays,
  },
  {
    category: "Appointments & tests",
    question: "Can you help me choose the right test?",
    answer: "Share the test name or clinician’s request and ask whether the investigation is currently available and what preparation applies.",
    icon: FlaskConical,
  },
  {
    category: "Appointments & tests",
    question: "Do you offer home sample collection?",
    answer: "Home collection and coverage areas have not been confirmed. Contact Inova with your area and test to ask.",
    icon: MapPin,
  },
  {
    category: "Appointments & tests",
    question: "Can I book for a family member?",
    answer: "Ask Inova what information it needs for an enquiry on another person’s behalf, and share sensitive information only through a suitable channel.",
    icon: CalendarDays,
  },
  {
    category: "Results & billing",
    question: "When will my results be ready?",
    answer: "Result timing has not been supplied and varies by test. Ask Inova for the current estimate for the exact investigation.",
    icon: Timer,
  },
  {
    category: "Results & billing",
    question: "How will I receive my results?",
    answer: "The result-delivery process has not been supplied. Contact Inova to ask how you can access a report. CheckLab on this site is a fictional demo.",
    icon: FileCheck2,
  },
  {
    category: "Results & billing",
    question: "Do you accept health insurance?",
    answer: "Ask your insurer and Inova whether a particular test and plan are covered. The website cannot confirm your benefits.",
    icon: ShieldCheck,
  },
  {
    category: "Results & billing",
    question: "How can I ask about the cost of a test?",
    answer: "No prices were supplied for this site. Call or WhatsApp with the exact test name to request current pricing.",
    icon: CircleHelp,
  },
  {
    category: "Results & billing",
    question: "Can my clinician receive a copy of my results?",
    answer: "Contact Inova to ask what consent or documentation is needed and which report-delivery options are currently available.",
    icon: Mail,
  },
  {
    category: "Results & billing",
    question: "Who can explain my test results?",
    answer: "A qualified clinician should interpret results in context. Contact Inova if you need help asking about report access.",
    icon: CircleHelp,
  },
  {
    category: "Results & billing",
    question: "Can I confirm insurance coverage before my visit?",
    answer: "Contact your insurer to confirm benefits and ask Inova whether it can accept your specific plan for the requested investigation.",
    icon: ShieldCheck,
  },
];

export function FaqSection() {
  const [category, setCategory] = useState<FaqCategory>(categories[0]);
  const [search, setSearch] = useState("");

  const visibleQuestions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return questions.filter((item) => {
      const matchesCategory = item.category === category;
      const matchesQuery = !query || `${item.question} ${item.answer}`.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [category, search]);

  return (
    <section aria-labelledby="faq-heading" className="bg-white py-16 text-[#111827] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <h2 id="faq-heading" className="text-[27px] font-semibold tracking-[-0.04em] sm:text-[34px]">
          Frequently Asked Questions
        </h2>
        <p className="mt-2 text-[12px] text-[#737780]">
          Can’t find what you’re looking for? <Link className="underline underline-offset-2" href="/contact">Contact our team.</Link>
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter questions by category" className="flex w-full gap-1 overflow-x-auto rounded-lg bg-[#f5f6f7] p-1 sm:w-auto">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`shrink-0 rounded-md px-3 py-2 text-[10px] font-medium transition-colors sm:text-[11px] ${category === item ? "bg-white text-[#111827] shadow-sm" : "text-[#666b73] hover:text-[#111827]"}`}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="flex h-10 w-full items-center gap-2 rounded-md border border-[#e1e3e6] px-3 text-[#757b83] focus-within:border-[#949ba5] sm:max-w-[260px]">
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">Search questions</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search"
              className="min-w-0 flex-1 bg-transparent text-[11px] text-[#17191d] outline-none placeholder:text-[#92969d]"
            />
          </label>
        </div>

        {visibleQuestions.length ? (
          <div className="mt-9 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 sm:gap-y-9">
            {visibleQuestions.map(({ question, answer, icon: Icon }) => (
              <article key={question} className="flex gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#e4e6e9] text-[#505761]">
                  <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[12px] font-semibold leading-snug text-[#17191d] sm:text-[13px]">{question}</h3>
                  <p className="mt-1.5 text-[10px] leading-[1.65] text-[#777c84] sm:text-[11px]">{answer}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-lg border border-dashed border-[#dfe2e6] px-4 py-8 text-center text-[12px] text-[#737780]">
            No questions match that search. Try another term or contact our team.
          </p>
        )}
      </div>
    </section>
  );
}
