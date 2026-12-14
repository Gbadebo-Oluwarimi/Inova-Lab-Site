"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone, X } from "lucide-react";
import { AppointmentWizard } from "./appointment-wizard";
import {
  businessPhone,
  businessPhoneDisplay,
  businessWhatsAppUrl,
} from "@/lib/seo/config";

export function AppointmentExperience() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const openDialog = () => {
    setIsOpen(true);
  };

  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 80);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const handleAppointmentLink = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link || new URL(link.href).pathname !== "/appointment") return;
      if (link.target === "_blank" || link.hasAttribute("download")) return;

      event.preventDefault();
      event.stopPropagation();
      openDialog();
    };

    document.addEventListener("click", handleAppointmentLink, true);
    return () => document.removeEventListener("click", handleAppointmentLink, true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-label="Chat with Inova"
        title="Chat with Inova"
        className="fixed bottom-5 right-5 z-[70] flex h-12 w-12 items-center justify-center rounded-full bg-[#dce0ff] text-[#071b50] shadow-[0_8px_24px_rgba(2,8,23,0.28)] transition-transform hover:scale-105 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071b50] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
      </button>

      <div className={`fixed bottom-5 left-4 z-[70] flex gap-2 transition-all duration-300 lg:hidden ${hasScrolled ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0 md:pointer-events-auto md:translate-y-0 md:opacity-100"}`}>
        <a
          href={`tel:${businessPhone}`}
          aria-label={`Call ${businessPhoneDisplay}`}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-[#10234b] shadow-[0_8px_24px_rgba(2,8,23,0.2)] ring-1 ring-slate-200 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071b50]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />Call
        </a>
        <a
          href={businessWhatsAppUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp ${businessPhoneDisplay}`}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#dce0ff] px-4 text-xs font-semibold text-[#071b50] shadow-[0_8px_24px_rgba(2,8,23,0.2)] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071b50]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp
        </a>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="appointment-dialog-title"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setIsOpen(false);
        }}
        className="appointment-dialog m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-[780px] overflow-y-auto border-0 bg-white p-0 text-[#111827] shadow-[0_28px_90px_rgba(3,10,30,0.4)] backdrop:bg-[#07152e]/65 backdrop:backdrop-blur-md sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)]"
      >
        <h2 id="appointment-dialog-title" className="sr-only">
          Book an appointment with Inova
        </h2>
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close appointment form"
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f4f8] text-[#14274e] transition-colors hover:bg-[#e5eaf1] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14274e] sm:right-5 sm:top-5"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="mx-auto flex min-h-[min(720px,calc(100dvh-16px))] max-w-[680px] flex-col px-5 pb-7 pt-7 sm:px-10 sm:pb-9 sm:pt-10 md:px-12 md:py-12">
            <div className="mb-7 flex items-center pr-11 md:mb-9">
              <Link href="/" aria-label="Inova Diagnostics home" className="flex items-center">
                <Image src="/inova-logo.svg" alt="Inova Diagnostics" width={151} height={51} priority unoptimized className="appointment-logo-dark h-auto w-[105px] sm:w-[118px]" />
              </Link>
            </div>
            {isOpen && <AppointmentWizard />}
          </div>
        </div>
      </dialog>
    </>
  );
}
