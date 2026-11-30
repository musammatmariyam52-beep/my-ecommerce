"use client";
import { useState } from "react";
import Link from "next/link";

/* ---------- Input / Textarea (red * shoho placeholder) ---------- */
function Field({ label, name, type = "text", value, onChange, textarea = false }) {
  const baseClass =
    "peer w-full rounded bg-[#F5F5F5] px-5 text-base outline-none";

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder=" "
          required
          className={`${baseClass} h-[207px] resize-none py-4 focus:ring-2 focus:ring-[#DB4444]/50`}
        />
      ) : (
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder=" "
          required
          className={`${baseClass} h-[50px] focus:ring-2 focus:ring-[#DB4444]/50`}
        />
      )}

      <label
        htmlFor={name}
        className={`absolute left-5 text-base text-black/50 peer-[:not(:placeholder-shown)]:hidden ${
          textarea ? "top-4" : "top-1/2 -translate-y-1/2"
        }`}
      >
        {label}
        <span className="ml-1 text-[#DB4444]">*</span>
      </label>
    </div>
  );
}

/* ---------- Red circle icon ---------- */
function IconCircle({ children }) {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DB4444] text-white">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previousForm) => ({ ...previousForm, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent("Contact form message");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
    );

    // FIX: No contact API exists yet, so open a draft without claiming it was sent.
    window.location.href = `mailto:customer@exclusive.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="mx-auto max-w-[1170px] px-4 pb-20 pt-16 md:pt-20">
      {/* Breadcrumb */}
      <p className="text-sm">
        <Link href="/" className="text-black/50 hover:text-black">
          Home
        </Link>
        <span className="mx-3 text-black/50">/</span>
        <span>Contact</span>
      </p>

      <div className="mt-20 grid gap-8 lg:grid-cols-[340px_1fr]">
        {/* ---------- Left card ---------- */}
        <div className="rounded bg-white px-8 py-10 shadow-[0_1px_13px_rgba(0,0,0,0.1)]">
          {/* Call To Us */}
          <div className="flex items-center gap-4">
            <IconCircle>
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </IconCircle>
            <h2 className="text-base font-medium">Call To Us</h2>
          </div>

          <div className="mt-6 space-y-4 text-sm">
            <p>We are available 24/7, 7 days a week.</p>
            <p>Phone: +8801611112222</p>
          </div>

          <hr className="my-8 border-black" />

          {/* Write To US */}
          <div className="flex items-center gap-4">
            <IconCircle>
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <polyline points="2 6 12 13 22 6" />
            </IconCircle>
            <h2 className="text-base font-medium">Write To US</h2>
          </div>

          <div className="mt-6 space-y-4 text-sm">
            <p>Fill out our form and we will contact you within 24 hours.</p>
            <p>Emails: customer@exclusive.com</p>
            <p>Emails: support@exclusive.com</p>
          </div>
        </div>

        {/* ---------- Right form ---------- */}
        <form
          onSubmit={handleSubmit}
          className="rounded bg-white px-8 py-10 shadow-[0_1px_13px_rgba(0,0,0,0.1)]"
        >
          <div className="grid gap-4 md:grid-cols-3">
            <Field
              label="Your Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            <Field
              label="Your Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
            <Field
              label="Your Phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="mt-8">
            <Field
              label="Your Message"
              name="message"
              textarea
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <p role="status" className="mt-4 text-sm text-black/60">
            Submitting opens your email app. Send the draft there to complete
            your message.
          </p>

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white hover:bg-[#c23a3a]"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}