"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import Link from "next/link";
import { BOOKING_URL } from "@/data/site";
import { WEBSITE_STARTING_PRICE } from "@/data/pricing";
import { productSchema } from "./product-schema";


export default function OfferPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    websiteType: "",
    sections: "",
    domain: "",
    referenceLink: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        websiteType: "",
        sections: "",
        domain: "",
        referenceLink: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  const features = [
    "Up to 5-7 pages",
    "Custom design (standard)",
    "Complete design and development",
    "Looks right on every phone",
    "6 revisions",
    "Direct contact with the developer",
    "100% satisfaction guarantee",
  ];

  return (
    <main className="mx-auto grid max-w-7xl items-start gap-12 px-5 pb-20 pt-10 md:px-8 md:pb-28 md:pt-16 lg:grid-cols-12">
      <div className="lg:sticky lg:top-28 lg:col-span-5">
        <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
          A professional business website for <span className="text-brand">{WEBSITE_STARTING_PRICE}</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
          Designed around your business, built properly, and ready for customers on any device.
        </p>
        <h2 className="mt-10 text-xl font-semibold tracking-tight">What&apos;s included</h2>
        <ul className="mt-4 grid gap-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-lg">
              <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-5 sm:p-8 lg:col-span-7">
        {status === "success" ? (
          <div role="status" className="py-10">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">We have your details</h2>
            <p className="mt-3 max-w-md leading-relaxed text-body">
              Now choose a time on the calendar so we can go through the project together.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Choose a time</a>
              <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary">Start a new request</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Start your website</h2>
              <p className="mt-2 text-body">Fill this in, then pick a time to talk it through.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="grid content-start gap-2">
                <label htmlFor="offer-name" className="font-semibold">Full name</label>
                <input id="offer-name" required type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} className="field" />
              </div>
              <div className="grid content-start gap-2">
                <label htmlFor="offer-email" className="font-semibold">Email</label>
                <input id="offer-email" required type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} className="field" />
              </div>
              <div className="grid content-start gap-2">
                <label htmlFor="offer-phone" className="font-semibold">Phone or WhatsApp</label>
                <input id="offer-phone" required type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} className="field" />
              </div>
              <div className="grid content-start gap-2">
                <label htmlFor="offer-type" className="font-semibold">Kind of website</label>
                <select id="offer-type" required name="websiteType" value={formData.websiteType} onChange={handleChange} className="field">
                  <option value="" disabled>Choose one</option>
                  <option value="Corporate / Business">Corporate / Business</option>
                  <option value="E-commerce (Basic)">E-commerce (Basic)</option>
                  <option value="Portfolio">Portfolio</option>
                  <option value="Agency / Services">Agency / Services</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid gap-2">
              <label htmlFor="offer-sections" className="font-semibold">Which pages or sections do you need?</label>
              <input id="offer-sections" required type="text" name="sections" value={formData.sections} onChange={handleChange} className="field" placeholder="Home, About, Services, Contact" />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="grid content-start gap-2">
                <label htmlFor="offer-domain" className="font-semibold">
                  Domain name <span className="font-normal text-quiet">(optional)</span>
                </label>
                <input id="offer-domain" type="text" name="domain" value={formData.domain} onChange={handleChange} className="field" placeholder="mybusiness.com" />
              </div>
              <div className="grid content-start gap-2">
                <label htmlFor="offer-reference" className="font-semibold">
                  A site you like <span className="font-normal text-quiet">(optional)</span>
                </label>
                <input id="offer-reference" type="text" inputMode="url" name="referenceLink" value={formData.referenceLink} onChange={handleChange} className="field" />
              </div>
            </div>

            {status === "error" && (
              <div role="alert" className="rounded-[10px] bg-danger-soft p-4 leading-relaxed">
                <p className="font-semibold text-danger">Your details were not sent.</p>
                <p className="mt-1">
                  Nothing you typed is lost. Please try again, or{" "}
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link">book a call directly</a>.
                </p>
              </div>
            )}

            <div>
              <button type="submit" disabled={status === "loading"} className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-80">
                {status === "loading" ? "Sending..." : "Send details"}
              </button>
              <p className="mt-3 text-sm text-quiet">
                We only use these details to reply to you. See our{" "}
                <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-brand">Privacy Policy</Link>.
              </p>
            </div>
          </form>
        )}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
    </main>
  );
}
