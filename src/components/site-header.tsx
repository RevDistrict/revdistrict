"use client";
import { useContent } from "@/content/provider";
import { editableSite, editableNavigation } from "@/content/shared";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X, Phone } from "lucide-react";
export function SiteHeader() {
  const c = useContent();
  const site = editableSite(c);
  const navigation = editableNavigation(c);

  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link
        href={c("site-header.fb1c3b55000", "/")}
        aria-label={c("site-header.ff1599ee6c9", "RevDistrict home")}
        className="brand"
      >
        <img
          src={c(
            "site-header.f650092be38",
            "/images/revdistrict-transparent.png",
          )}
          width="1536"
          height="1024"
          alt={c("site-header.f7927f56a3b", "RevDistrict")}
        />
      </Link>
      <nav
        className="desktop-nav"
        aria-label={c("site-header.fca6ee2f460", "Main navigation")}
      >
        {navigation.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            aria-current={pathname.startsWith(n.href) ? "page" : undefined}
          >
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <Link
          href={c("site-header.ff7e277e0c8", "/contact-us")}
          className="header-contact button button--gold"
        >
          {c("site-header.fc9a4c916f2", "Let’s Talk ")}
          <ArrowUpRight size={16} />
        </Link>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              className="icon-button menu-button"
              aria-label={c("site-header.f376f95cfc5", "Open menu")}
            >
              <Menu size={23} />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="dialog-overlay" />
            <Dialog.Content className="menu-panel">
              <Dialog.Title className="mono">
                {c("site-header.f5f912be99d", "EXPLORE THE DISTRICT")}
              </Dialog.Title>
              <Dialog.Description className="sr-only">
                {c(
                  "site-header.f5ffce81f9d",
                  "Navigate RevDistrict’s inventory and services.",
                )}
              </Dialog.Description>
              <Dialog.Close asChild>
                <button
                  className="icon-button dialog-close"
                  aria-label={c("site-header.f8ec7cb3b40", "Close menu")}
                >
                  <X />
                </button>
              </Dialog.Close>
              <nav
                aria-label={c("site-header.f1380894e14", "Expanded navigation")}
              >
                {[
                  {
                    href: c("site-header.f3cac28ffd9", "/"),
                    label: c("site-header.fe97d4f78fa", "Home"),
                  },
                  ...navigation,
                  {
                    href: c("site-header.f795e5a22d3", "/contact-us"),
                    label: c("site-header.f431b32b85c", "Contact Us"),
                  },
                ].map((n, i) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                  >
                    <span className="mono">
                      {c("site-header.ff845d10f88", "0")}
                      {i + 1}
                    </span>
                    {n.label}
                    <ArrowUpRight />
                  </Link>
                ))}
              </nav>
              <a href={site.phoneHref} className="menu-phone">
                <Phone size={18} />
                {site.phone}
              </a>
              <p className="muted">
                {site.address}
                <br />
                {site.city}
              </p>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
