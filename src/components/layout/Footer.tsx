"use client";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { useShell } from "@/lib/shell";

export function Footer() {
  const { city } = useShell();
  const cols = [
    {
      title: "Company",
      links: [
        ["About us", "/about"],
        ["Investor relations", "/investor-relations"],
        ["Terms & conditions", "/terms"],
        ["Privacy policy", "/privacy"],
        ["Anti-discrimination policy", "/anti-discrimination"],
        ["Careers", "/careers"],
      ],
    },
    {
      title: "For customers",
      links: [
        ["Reviews", "/reviews"],
        ["Categories near you", `/${city}#categories`],
        ["Contact us", "/contact"],
      ],
    },
    { title: "For professionals", links: [["Register as a professional", "/register-professional"]] },
  ];
  const social = [
    ["X", "https://x.com", Twitter],
    ["Facebook", "https://facebook.com", Facebook],
    ["Instagram", "https://instagram.com", Instagram],
    ["LinkedIn", "https://linkedin.com", Linkedin],
  ] as const;

  return (
    <footer className="mt-16 bg-tile pb-32">
      <div className="container-page py-12">
        <Link href={`/${city}`}>
          <Logo />
        </Link>
        <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <ul className="mt-4 space-y-3">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-muted transition hover:text-ink hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-lg font-semibold">Social links</h3>
            <div className="mt-4 flex gap-3">
              {social.map(([label, href, Icon]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`FixIn on ${label}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition hover:bg-ink hover:text-white">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2">
              {[
                ["Download on the", "App Store", "https://www.apple.com/app-store/"],
                ["Get it on", "Google Play", "https://play.google.com/store"],
              ].map(([small, big, href]) => (
                <a key={big} href={href} target="_blank" rel="noopener noreferrer" className="flex w-36 flex-col rounded-btn bg-ink px-3 py-1.5 text-white transition hover:opacity-85">
                  <span className="text-[9px] leading-tight opacity-80">{small}</span>
                  <span className="text-sm font-semibold leading-tight">{big}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-xs text-muted">© Copyright {new Date().getFullYear()} FixIn Technologies. All rights reserved. | Demo project with mock data.</p>
      </div>
    </footer>
  );
}
