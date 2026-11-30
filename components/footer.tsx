import { ArrowUpRight } from "lucide-react";
import { SocialMedia } from "@/components/social-media";
import { email, emailLink } from "@/lib/portfolio";

export function Footer() {
  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-title">
      <div className="wrap footer-content">
        <h2 id="contact-title">Get in touch</h2>
        <p className="contact-intro">Have a project in mind or a role you’d like to discuss?</p>
        <a className="text-link contact-email" href={emailLink}>
          {email} <ArrowUpRight aria-hidden="true" />
        </a>
        <SocialMedia />
      </div>
    </footer>
  );
}
