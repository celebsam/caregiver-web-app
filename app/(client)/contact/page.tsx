"use client";

import { useState } from "react";
import { Mail, Phone, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { useEnquiryStore } from "@/store/useEnquiryStore";

export default function ContactPage() {
  const { addEnquiry, isLoading } = useEnquiryStore();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    senderName: "",
    senderEmail: "",
    senderPhone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addEnquiry({
      type: "General Contact",
      ...form,
    });
    setSent(true);
    setForm({
      senderName: "",
      senderEmail: "",
      senderPhone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-tint/30 py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-ink">
              Contact Us
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Have questions about hiring domestic staff, ID verification, or
              updating your profile? Reach out to our team.
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-4">
                <Mail className="h-5 w-5 text-brand" />
                <div>
                  <p className="text-xs text-muted">Email</p>
                  <p className="font-semibold text-ink">hello@caregiver.ng</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-line bg-white p-4">
                <Phone className="h-5 w-5 text-brand" />
                <div>
                  <p className="text-xs text-muted">Phone</p>
                  <p className="font-semibold text-ink">+234 800 227 3448</p>
                </div>
              </div>
              <a
                href="https://wa.me/2348002273448"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 transition hover:bg-emerald-100"
              >
                <MessageCircle className="h-5 w-5 text-emerald-600" />
                <div>
                  <p className="text-xs text-emerald-700">WhatsApp Support</p>
                  <p className="font-semibold">Chat with us on WhatsApp →</p>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm md:col-span-3">
            {sent ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h2 className="mt-3 text-lg font-bold text-ink">
                  Message Received
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Thank you for contacting CaregiverNG. We will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-lg font-bold text-ink">
                  Send an Enquiry
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-ink">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.senderName}
                      onChange={(e) =>
                        setForm({ ...form, senderName: e.target.value })
                      }
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-ink">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.senderPhone}
                      onChange={(e) =>
                        setForm({ ...form, senderPhone: e.target.value })
                      }
                      className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-ink">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.senderEmail}
                    onChange={(e) =>
                      setForm({ ...form, senderEmail: e.target.value })
                    }
                    className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-ink">
                    Subject *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-ink">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-brand"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-dark"
                >
                  <Send className="h-4 w-4" />
                  {isLoading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
