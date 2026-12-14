"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Status = "idle" | "sending" | "success" | "error";

const projectTypes = ["Business website", "E-commerce store", "Web app", "Something else"];

const fieldStyle =
  "w-full rounded-xl border border-leaf/20 bg-ink/60 px-4 py-3 outline-none transition placeholder:text-mist/30 focus:border-leaf focus:ring-2 focus:ring-leaf/30";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setErrorMessage("");

    // Collect everything the client typed into one object
    const data = Object.fromEntries(new FormData(form));

    try {
      // Sends the message to our own API route: src/app/api/contact/route.ts
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();

      if (!res.ok) throw new Error(result.error || "Something went wrong.");

      form.reset();
      setStatus("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <div className="rounded-3xl border border-leaf/20 bg-forest/50 p-8">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            className="flex min-h-[26rem] flex-col items-center justify-center text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="flex size-16 items-center justify-center rounded-full bg-leaf text-3xl text-ink"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              ✓
            </motion.div>
            <h3 className="font-display mt-6 text-2xl font-bold">Message sent</h3>
            <p className="mt-2 max-w-xs text-mist/70">Thank you. I will get back to you as soon as I can.</p>
            <button onClick={() => setStatus("idle")} className="mt-6 text-leaf underline underline-offset-4">
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="space-y-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-mist/70">
                  Your name
                </label>
                <input id="name" name="name" required placeholder="Your name" className={fieldStyle} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-mist/70">
                  Your email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className={fieldStyle}
                />
              </div>
            </div>

            <div>
              <label htmlFor="projectType" className="mb-2 block text-sm text-mist/70">
                What do you need?
              </label>
              <select id="projectType" name="projectType" className={fieldStyle} defaultValue={projectTypes[0]}>
                {projectTypes.map((type) => (
                  <option key={type} value={type} className="bg-ink">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-mist/70">
                Tell me about your project
              </label>
              <textarea
                id="message"
                name="message"
                required
                minLength={10}
                rows={5}
                placeholder="What do you want to build?"
                className={`${fieldStyle} resize-none`}
              />
            </div>

            {/* Hidden trap for spam bots. Real people never see or fill this. */}
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            {status === "error" && <p className="text-red-400">{errorMessage}</p>}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-full bg-leaf px-8 py-3.5 font-semibold text-ink shadow-[0_0_30px] shadow-leaf/20 transition-colors hover:bg-mint disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}