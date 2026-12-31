"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, MessageSquarePlus, X } from "lucide-react";

type RequestType = "note_request" | "correction" | "general";

export function HeaderContactButton() {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<RequestType>("note_request");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function openModal() {
    setError(null);
    setSent(false);
    setOpen(true);
  }

  function closeModal() {
    setOpen(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, type, message }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Could not submit your request. Please try again.");
        return;
      }
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
      setType("note_request");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="hidden h-8 items-center gap-1.5 rounded-[4px] border border-[#b91c1c] bg-white px-3 text-[12px] font-semibold text-[#b91c1c] transition hover:bg-[#b91c1c] hover:text-white sm:inline-flex"
      >
        <MessageSquarePlus className="h-3.5 w-3.5" strokeWidth={2.1} />
        <span>Contact</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="header-contact-title"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={closeModal}
          />
          <div className="relative z-10 w-full max-w-[440px] border border-[#cbd5e1] border-t-[3px] border-t-[#1e3a8a] bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="header-contact-title"
                  className="text-[18px] font-bold tracking-[-0.01em] text-[#111827]"
                >
                  Request &amp; Contact
                </h2>
                <p className="mt-0.5 text-[12.5px] text-[#64748b]">
                  Request a new topic note, report an error, or send a message.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close contact form"
                className="rounded p-1 text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sent ? (
              <div className="mt-5 border border-[#bbf7d0] bg-[#f0fdf4] p-4 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-[#16a34a]" />
                <div className="mt-2 text-[14px] font-bold text-[#166534]">
                  Request received!
                </div>
                <p className="mt-1 text-[12.5px] text-[#15803d]">
                  Thank you for writing to us. We will review your message shortly.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-4 h-8 rounded bg-[#1e3a8a] px-4 text-[12px] font-semibold text-white hover:bg-[#172e6e]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div>
                  <label className="mb-1 block text-[11.5px] font-semibold text-[#334155]">
                    Request Type
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as RequestType)}
                    className="h-9 w-full rounded border border-[#cbd5e1] bg-white px-2.5 text-[13px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                  >
                    <option value="note_request">Request a Note / Chapter</option>
                    <option value="correction">Report Error / Correction</option>
                    <option value="general">General Contact</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11.5px] font-semibold text-[#334155]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="h-9 w-full rounded border border-[#cbd5e1] bg-white px-2.5 text-[13px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11.5px] font-semibold text-[#334155]">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-9 w-full rounded border border-[#cbd5e1] bg-white px-2.5 text-[13px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11.5px] font-semibold text-[#334155]">
                    Message / Topic Details
                  </label>
                  <textarea
                    required
                    minLength={8}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write the topic you want covered, chapter correction, or message..."
                    className="w-full resize-none rounded border border-[#cbd5e1] bg-white px-2.5 py-2 text-[13px] text-[#111827] focus:border-[#1e3a8a] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="rounded border border-[#fecaca] bg-[#fef2f2] px-3 py-2 text-[12px] text-[#b91c1c]">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="h-9 rounded border border-[#cbd5e1] bg-white px-3.5 text-[12.5px] font-semibold text-[#475569] hover:border-[#94a3b8]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-9 items-center gap-1.5 rounded bg-[#1e3a8a] px-4 text-[12.5px] font-semibold text-white transition hover:bg-[#172e6e] disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    Send Request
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
