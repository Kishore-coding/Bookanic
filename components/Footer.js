import Link from "next/link";
import { siteInfo, footerQuickLinks } from "@/data/siteInfo";
import { services } from "@/data/services";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="section-container py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-xl font-bold text-white">{siteInfo.name}</h3>
            <p className="mt-3 text-sm leading-relaxed">{siteInfo.description}</p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-primary-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-sm transition-colors hover:text-primary-light"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li>{siteInfo.address}</li>
              <li>
                <a href={`mailto:${siteInfo.email}`} className="hover:text-primary-light">
                  {siteInfo.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteInfo.phone}`} className="hover:text-primary-light">
                  {siteInfo.phone}
                </a>
              </li>
            </ul>

            <div className="mt-4 flex gap-3">
              {Object.entries(siteInfo.social).map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-xs font-bold uppercase transition-colors hover:bg-primary"
                  aria-label={name}
                >
                  {name.charAt(0)}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm">
          © {currentYear} {siteInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
