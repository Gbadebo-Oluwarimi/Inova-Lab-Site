
"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";

import {
  LayoutDashboard,
  Search,
  MessageCircle,
  FileText,
  UserRound,
  Pill,
  CalendarDays,
  History,
  Settings,
  CircleHelp,
  ChevronDown,
  ChevronRight,
  Clock,
  MapPin,
  RefreshCw,
  MoreVertical,
  Share,
  Download,
  Stethoscope,
  Menu,
  X,
} from "lucide-react";

/* --------------------------------
   SAMPLE DATA
--------------------------------- */

const medications = [
  {
    name: "Acebutolol 400mg",
    dosage: "2 Pill(s), Daily",
  },
  {
    name: "Aluminum hydroxide (OTC) 320mg",
    dosage: "2 Pill(s), Daily",
  },
  {
    name: "Warfarin 2mg",
    dosage: "1 Pill(s), Daily",
    remaining: "5 LEFT",
  },
];

const claims = [
  {
    doctor: "Dr Perry Dorian",
    specialty: "Otolaryngologist · Edgecliff",
    date: "Jan 03, 2020",
    cost: "$0.00",
    benefit: "$234.00",
    total: "$234.00",
  },
  {
    doctor: "Dr Jasper Stone",
    specialty: "General Practitioner · Darlinghurst",
    date: "Dec 11, 2019",
    cost: "$46.80",
    benefit: "$145.00",
    total: "$85.00",
  },
  {
    doctor: "Dr Larry Cox",
    specialty: "General Practitioner · Darlinghurst",
    date: "Sep 24, 2019",
    cost: "$23.00",
    benefit: "$195.00",
    total: "$55.00",
  },
  {
    doctor: "Dr Blaire Jordan",
    specialty: "Otolaryngologist · Bondi",
    date: "Sep 03, 2019",
    cost: "$120.00",
    benefit: "$150.00",
    total: "$75.00",
  },
];

const messages = [
  {
    name: "Dr Alexander Kalish",
    time: "10:35am, 30 Apr",
    message:
      "Hi Damien. I have the results back from the blood culture we ran to see if you were pre",
  },
  {
    name: "Dr Alexander Kalish",
    time: "10:35am, 30 Apr",
    message:
      "Hi Damien. Could you send my your most updated email? so i can send the records to ...",
    attachment: true,
  },
  {
    name: "Samantha Kleizar",
    time: "10:35am, 30 Apr",
    message:
      "Hi Damien. Just a reminder of your appointment with @alexander kalish in around",
  },
  {
    name: "Dr Fariz Moulaks",
    time: "10:35am, 30 Apr",
    message:
      "Hi Damien. I have the results back from the blood culture we ran to see if you were pre",
  },
];

const navigation = [
  { name: "Health Snapshot", icon: LayoutDashboard },
  { name: "Search", icon: Search },
  { name: "Messages", icon: MessageCircle },
  { name: "Reports", icon: FileText },
  { name: "Profile", icon: UserRound },
  { name: "Medications", icon: Pill },
  { name: "Schedule", icon: CalendarDays },
  { name: "Health Record", icon: History },
];

/* --------------------------------
   AVATAR
--------------------------------- */

function Avatar({
  name,
  size = "h-8 w-8",
}: {
  name: string;
  size?: string;
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <span aria-hidden="true" className={`${size} inline-flex shrink-0 items-center justify-center rounded-full border border-gray-200 bg-[#e7ebf7] text-[9px] font-semibold text-[#34476c]`}>
      {initials}
    </span>
  );
}

/* --------------------------------
   SIDEBAR
--------------------------------- */

function Sidebar() {
  const [active, setActive] = useState("Health Snapshot");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed left-3 top-3 z-50 rounded-md border border-gray-200 bg-white p-2 md:hidden"
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X size={19} /> : <Menu size={19} />}
      </button>

      <aside
        className={`
          fixed inset-y-0 left-0 z-40
          flex w-[240px] shrink-0 flex-col
          border-r border-gray-200 bg-white
          transition-transform duration-200
          md:sticky md:top-0 md:h-screen md:translate-x-0
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        {/* BRAND */}

        <div className="flex h-18 shrink-0 items-center border-b border-gray-100 px-5">
          <Image
            src="/inova-logo.svg"
            alt="Inova Diagnostics"
            width={151}
            height={51}
            className="h-10 w-auto brightness-0"
            priority
          />
        </div>

        {/* NAVIGATION */}

        <nav className="mt-4 flex flex-1 flex-col gap-1.5 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            const selected = active === item.name;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name);
                  setMobileOpen(false);
                }}
                className={`
                  relative flex h-10 shrink-0 items-center
                  gap-3 px-5 text-left text-sm
                  transition-colors
                  ${
                    selected
                      ? "font-medium text-slate-900"
                      : "text-slate-800 hover:bg-slate-50"
                  }
                `}
              >
                {selected && (
                  <span className="absolute right-0 top-0 h-full w-[2px] bg-blue-600" />
                )}

                <Icon size={16} strokeWidth={1.8} />

                {item.name}
              </button>
            );
          })}
        </nav>

        {/* BOTTOM NAVIGATION */}

        <div className="flex shrink-0 flex-col gap-1 pb-7">
          <button className="flex h-9 items-center gap-3 px-5 text-xs text-slate-800 hover:bg-slate-50">
            <Settings size={16} />
            Settings
          </button>

          <button className="flex h-9 items-center gap-3 px-5 text-xs text-slate-800 hover:bg-slate-50">
            <CircleHelp size={16} />
            Help
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}

/* --------------------------------
   REUSABLE CARD
--------------------------------- */

function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`
        min-w-0 rounded-[5px]
        border border-gray-100 bg-white
        shadow-[0_2px_5px_rgba(0,0,0,0.045)]
        ${className}
      `}
    >
      {children}
    </div>
  );
}

/* --------------------------------
   HEADER
--------------------------------- */

function Header() {
  return (
    <header className="mb-7 flex items-start justify-between gap-4 pl-10 md:pl-0">
      <div className="min-w-0">
        <h1 className="text-[28px] font-semibold tracking-tight text-[#414653]">
          CheckLab demonstration
        </h1>

        <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
          You have 3 new messages and 1 RX request that needs attention
          <Stethoscope size={12} />
        </p>
      </div>

      <button className="flex shrink-0 items-center gap-2 pt-1">
        <Avatar
          name="Damien Green"
          size="h-9 w-9"
        />

        <div className="hidden text-left sm:block">
          <p className="text-xs font-semibold text-slate-800">
            Damien Green
          </p>

          <p className="text-[10px] text-gray-400">
            No. 4453 4567 1
          </p>
        </div>

        <ChevronDown size={13} className="text-slate-700" />
      </button>
    </header>
  );
}

/* --------------------------------
   MEDICATIONS CARD
--------------------------------- */

function MedicationsCard() {
  return (
    <Card className="flex min-h-55 flex-col p-4">
      <h3 className="mb-3 shrink-0 text-sm font-semibold text-slate-800">
        Current Medications (3)
      </h3>

      <div className="min-h-0 flex-1 divide-y divide-gray-100">
        {medications.map((med) => (
          <div
            key={med.name}
            className="flex items-center justify-between gap-2 py-2.5"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-800">
                <Pill size={13} className="shrink-0" />

                <span className="truncate">{med.name}</span>
              </div>

              <p className="mt-1 pl-5 text-[11px] text-gray-500">
                {med.dosage}

                {med.remaining && (
                  <span className="ml-1 rounded-sm bg-red-100 px-1.5 py-0.5 text-[9px] font-semibold text-red-500">
                    {med.remaining}
                  </span>
                )}
              </p>
            </div>

            <ChevronRight
              size={13}
              className="shrink-0 text-gray-600"
            />
          </div>
        ))}
      </div>

      <div className="mt-2 flex shrink-0 items-center justify-between gap-1">
        <button className="text-[11px] font-medium text-slate-700 hover:text-blue-600">
          See all interactions
        </button>

        <button className="flex items-center gap-1.5 text-[11px] text-slate-600 hover:text-blue-600">
          <RefreshCw size={13} />
          Request Refill
        </button>
      </div>
    </Card>
  );
}

/* --------------------------------
   APPOINTMENT CARD
--------------------------------- */

function AppointmentCard() {
  return (
    <Card className="flex min-h-55 flex-col p-4">
      <h3 className="mb-4 shrink-0 text-sm font-semibold text-slate-800">
        Next appointment
      </h3>

      <h2 className="text-base font-semibold text-slate-800">
        Thursday, 07 May
      </h2>

      <div className="mt-3 flex items-center gap-2 text-[11px] text-gray-500">
        <Clock size={13} />
        10:30 - 11:00 - 30 mins
      </div>

      <div className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-gray-500">
        <MapPin size={14} className="mt-0.5 shrink-0" />

        <span>
          213-219 Darlinghurst Rd, Darlinghurst
          <br />
          NSW 2010
        </span>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <Avatar
          name="Dr Alexander Kalish"
          size="h-8 w-8"
        />

        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-slate-800">
            Dr Alexander Kalish
          </p>

          <p className="text-[10px] text-gray-500">
            Endocrinologist
          </p>
        </div>
      </div>

      <div className="mt-auto border-t border-gray-100 pt-2 text-center">
        <button className="text-[11px] font-medium text-blue-600 hover:underline">
          Manage Appointment
        </button>
      </div>
    </Card>
  );
}

/* --------------------------------
   CLAIMS CARD
--------------------------------- */

function ClaimsCard() {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 pb-3 pt-4">
        <h3 className="text-sm font-semibold text-slate-800">
          My paid claims
        </h3>

        <button className="whitespace-nowrap text-[11px] text-gray-500 underline hover:text-blue-600">
          View claims history
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] text-gray-400">
              <th className="whitespace-nowrap px-4 pb-3 font-normal">
                Provider Details
              </th>

              <th className="whitespace-nowrap px-3 pb-3 font-normal">
                Date
              </th>

              <th className="whitespace-nowrap px-3 pb-3 font-normal">
                Cost to claimant
              </th>

              <th className="whitespace-nowrap px-3 pb-3 font-normal">
                Benefit paid
              </th>

              <th className="whitespace-nowrap px-4 pb-3 text-right font-normal">
                Total cost
              </th>
            </tr>
          </thead>

          <tbody>
            {claims.map((claim) => (
              <tr
                key={claim.doctor}
                className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50"
              >
                <td className="whitespace-nowrap px-4 py-3">
                  <p className="text-[11px] font-semibold text-slate-800">
                    {claim.doctor}
                  </p>

                  <p className="mt-1 text-[10px] text-gray-400">
                    {claim.specialty}
                  </p>
                </td>

                <td className="whitespace-nowrap px-3 text-[10px] text-gray-600">
                  {claim.date}
                </td>

                <td className="whitespace-nowrap px-3 text-[10px] text-gray-600">
                  {claim.cost}
                </td>

                <td className="whitespace-nowrap px-3 text-[10px] text-gray-600">
                  {claim.benefit}
                </td>

                <td className="whitespace-nowrap px-4 text-right text-[11px] font-semibold text-slate-800">
                  {claim.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

/* --------------------------------
   MESSAGES CARD
--------------------------------- */

function MessagesCard() {
  return (
    <div className="flex min-h-0 flex-col">
      <div className="mb-3 flex items-center gap-2">
        <h3 className="text-sm font-semibold text-slate-800">
          New messages
        </h3>

        <span className="flex h-5 min-w-5 items-center justify-center rounded-[2px] bg-blue-600 px-1.5 text-[10px] font-medium text-white">
          4
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {messages.map((message, index) => (
          <Card key={index} className="overflow-hidden">
            <div className="p-4">
              <div className="flex items-center gap-2">
                <Avatar
                  name={message.name}
                  size="h-8 w-8"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-800">
                    {message.name}
                  </p>

                  <p className="text-[10px] text-gray-400">
                    {message.time}
                  </p>
                </div>

                <button aria-label="More message options">
                  <MoreVertical
                    size={13}
                    className="text-gray-400"
                  />
                </button>
              </div>

              <p className="mt-3 line-clamp-2 text-[11px] leading-5 text-gray-500">
                {message.message}
              </p>
            </div>

            {message.attachment && (
              <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
                <div className="flex items-center gap-2">
                  <FileText
                    size={14}
                    className="text-slate-700"
                  />

                  <div>
                    <p className="text-[11px] font-medium text-slate-800">
                      Fasting_Results.pdf
                    </p>

                    <p className="text-[10px] text-gray-400">
                      345kb
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-500">
                  <button aria-label="Share attachment">
                    <Share size={12} />
                  </button>

                  <button aria-label="Download attachment">
                    <Download size={12} />
                  </button>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------
   MAIN DASHBOARD
--------------------------------- */

export default function HealthDashboard() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f1f1f1]">
      <div role="note" className="border-b border-amber-300 bg-amber-50 px-5 py-3 text-center text-sm font-medium text-amber-950">
        Demonstration only: all patient names, records, messages, and results shown here are fictional. Do not use this screen for real health information or care decisions.
      </div>

      <div className="flex min-h-screen w-full bg-white">

        {/* SIDEBAR */}

        <Sidebar />

        {/* MAIN CONTENT */}

        <section className="flex min-h-screen min-w-0 flex-1 flex-col bg-[#fdfdff] p-5 sm:p-8 lg:p-10">

          {/* HEADER */}

          <Header />

          {/* DASHBOARD GRID */}

          <div className="
            grid min-w-0 flex-1
            grid-cols-1
            content-start
            gap-4
            lg:gap-5
            sm:grid-cols-2
            lg:grid-cols-[1fr_1fr_1.13fr]
            lg:content-start
          ">

            {/* MEDICATIONS */}

            <div className="min-w-0">
              <MedicationsCard />
            </div>

            {/* APPOINTMENT */}

            <div className="min-w-0">
              <AppointmentCard />
            </div>

            {/* MESSAGES */}

            <div className="min-w-0 sm:col-span-2 lg:col-span-1 lg:row-span-2">
              <MessagesCard />
            </div>

            {/* CLAIMS */}

            <div className="min-w-0 sm:col-span-2 lg:col-span-2">
              <ClaimsCard />
            </div>

          </div>

        </section>
      </div>
    </main>
  );
}
