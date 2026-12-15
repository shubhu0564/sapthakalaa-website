
import { Instagram, Linkedin, Youtube, Mail, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/sapthakalaa/",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sapthakalaa/",
    icon: Instagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UC5ahbS6HcySAQgvpaBWK4mA",
    icon: Youtube,
  },
  {
    label: "Email",
    href: "mailto:connect.sapthakalaa@gmail.com",
    icon: Mail,
  },
];

const footerLinks = [
  { label: "Careers", href: "/practice/careers" },
  { label: "Contact", href: "/practice/contact" },
  { label: "Terms and Conditions", href: "/terms" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-10 w-full bg-[#A79C73]">
      <div className="mx-auto max-w-7xl px-6 py-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">

          {/* Social icons */}
          <div className="flex items-center gap-6">
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Email" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="text-black transition-opacity hover:opacity-60"
                >
                  <Icon size={21} strokeWidth={2} />
                </a>
              );
            })}
          </div>

          {/* Footer links and single Top button */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8 lg:gap-x-10">
            {footerLinks.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-sm text-black transition-opacity hover:opacity-60"
              >
                {item.label}
              </Link>
            ))}

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-sm text-black transition-opacity hover:opacity-60"
              aria-label="Back to top"
            >
              Top <ArrowUp size={16} />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
