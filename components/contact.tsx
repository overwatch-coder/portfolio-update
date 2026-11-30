"use client";

import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { SocialMedia } from "@/components/social-media";
import { email, emailLink } from "@/lib/portfolio";

function openEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = String(data.get("subject")).trim() || "Contact from Portfolio";
  const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact() {
  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">Get in touch</h2>
          <p className="contact-intro">
            Have a project in mind or a role you’d like to discuss? Send me a note.
          </p>
          <a className="text-link contact-email" href={emailLink}>
            {email} <ArrowUpRight aria-hidden="true" />
          </a>
          <SocialMedia />
        </div>

        <form
          className="contact-form"
          action={`mailto:${email}`}
          method="post"
          encType="text/plain"
          onSubmit={openEmail}
          aria-label="Contact form"
          aria-describedby="email-handoff"
        >
          <div className="form-pair">
            <label htmlFor="name">
              Name
              <input id="name" name="name" type="text" autoComplete="name" required />
            </label>
            <label htmlFor="email">
              Email
              <input id="email" name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label htmlFor="subject">
            Subject <span className="optional">(optional)</span>
            <input id="subject" name="subject" type="text" />
          </label>
          <label htmlFor="message">
            Message
            <textarea id="message" name="message" rows={4} required />
          </label>
          <p id="email-handoff">Your email app opens with this message as a draft.</p>
          <div className="flex flex-wrap items-center gap-3">
            <button className="button button-primary" type="submit">
              Open email draft <ArrowUpRight aria-hidden="true" />
            </button>
            <button className="button button-outline" type="reset">Clear</button>
          </div>
        </form>
      </div>
    </section>
  );
}
