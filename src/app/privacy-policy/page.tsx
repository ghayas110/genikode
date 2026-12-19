import type { Metadata } from "next";
import { withOg } from "@/data/site";
import React from 'react';

const description =
  "How Genikode collects, uses and protects client, project and end-user data across our web development, mobile app and custom software services.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "https://genikode.com/privacy-policy" },
  openGraph: withOg({ title: "Privacy Policy | Genikode", description, url: "https://genikode.com/privacy-policy" }),
};

export default function PrivacyPolicyPage() {
  return (
    <main className="py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">
            Privacy Policy
          </h1>
          <p className="text-body text-lg md:text-xl">
            Effective Date: December 12, 2026
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">1. Introduction</h2>
            <p className="text-body leading-relaxed">
              At Genikode, we are committed to protecting the privacy and security of our clients and their users. This Privacy Policy outlines how we collect, use, and safeguard personal information across all our services, specifically detailing our procedures for Web Development, App Development, Mobile App Development, and related digital solutions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">2. Information We Collect</h2>
            <p className="text-body leading-relaxed">
              When you engage with our agency for development services, we may collect the following types of information:
            </p>
            <ul className="list-disc pl-6 text-body space-y-2 mt-4">
              <li><strong>Client Data:</strong> Name, business name, contact details (email, phone number), and billing information necessary to execute contracts and deliver services.</li>
              <li><strong>Project Assets:</strong> Codebases, server credentials, API keys, intellectual property, and proprietary data required for web and mobile app development.</li>
              <li><strong>End-User Data:</strong> If we manage databases, analytics, or user authentication for your mobile or web applications, we may process end-user data on your behalf, strictly adhering to our service agreements.</li>
              <li><strong>Technical Data:</strong> Information from deploying, maintaining, and logging your web and app architectures, including IP addresses, device identifiers, and usage metrics for debugging purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">3. How We Use and Process Your Information</h2>
            <p className="text-body leading-relaxed">
              Our core objective is to deliver high-quality, scalable digital products. We use the collected data exclusively to:
            </p>
            <ul className="list-disc pl-6 text-body space-y-2 mt-4">
              <li><strong>Deliver Development Services:</strong> To design, build, test, and deploy web platforms, iOS/Android mobile apps, and custom software solutions tailored to your requirements.</li>
              <li><strong>Project Management & Communication:</strong> To maintain clear communication throughout the development lifecycle, schedule meetings, and provide progress updates.</li>
              <li><strong>Maintenance & Support:</strong> To monitor application performance, troubleshoot bugs, deploy security patches, and ensure the ongoing stability of the delivered software.</li>
              <li><strong>Compliance & Legal Obligations:</strong> To adhere to applicable laws and regulations regarding digital data processing and contract fulfillment.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">4. Data Sharing and Third Parties</h2>
            <p className="text-body leading-relaxed">
              We do not sell, rent, or trade your project or personal data. We may share necessary information with trusted third-party service providers (such as cloud hosting providers like AWS, Vercel, or database services like Supabase) strictly for the purpose of hosting and running your web and mobile applications. All third parties are vetted to ensure they meet stringent security and privacy standards.
            </p>
            <p className="text-body leading-relaxed mt-4">
              Some pages show content from Google Maps, such as our office map and Google reviews. When you view them, your browser may contact Google and share technical data such as your IP address. Your use of this content is covered by the{" "}
              <a href="https://maps.google.com/help/terms_maps/" target="_blank" rel="noopener noreferrer" className="link">Google Maps Terms of Service</a> and the{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="link">Google Privacy Policy</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">5. Security Measures</h2>
            <p className="text-body leading-relaxed">
              We implement robust technical and organizational security protocols to protect your data and the software we develop for you. This includes secure coding practices, encrypted data transmission, strict internal access controls to your project assets, and regular security audits of our development environments.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">6. Client and End-User Rights</h2>
            <p className="text-body leading-relaxed">
              Depending on your jurisdiction, you have the right to access, rectify, or request the deletion of the personal data we hold about you. If we are acting as a data processor for the users of the mobile or web apps we have developed for you, we will assist you in responding to end-user privacy requests in accordance with our data processing agreements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">7. Contact Us</h2>
            <p className="text-body leading-relaxed">
              If you have any questions or concerns regarding this Privacy Policy, our development practices, or how we handle your data, please contact us at:
            </p>
            <div className="mt-4 p-6 bg-mist border border-line rounded-xl">
              <p className="text-ink">
                <strong>Email:</strong> ghayas110@gmail.com<br />
                <strong>Website:</strong> genikode.com
              </p>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
