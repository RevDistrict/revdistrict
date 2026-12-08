import { getContent } from "@/content/server";
import { editableSite, editableNavigation } from "@/content/shared";
import Link from "next/link";
import { ArrowUpRight, Camera, Play } from "lucide-react";
export async function SiteFooter() {
  const c = await getContent();
  const site = editableSite(c);
  const navigation = editableNavigation(c);

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link
          href={c("site-footer.f0b739a8498", "/")}
          className="footer-brand"
          aria-label={c("site-footer.f6231fabf03", "RevDistrict home")}
        >
          <img
            src={c(
              "site-footer.ff436cfe67f",
              "/images/revdistrict-transparent.png",
            )}
            width="1536"
            height="1024"
            alt={c("site-footer.fe19cd8c726", "RevDistrict")}
            loading="lazy"
          />
        </Link>
        <div className="footer-links">
          {navigation.map((n) => (
            <Link href={n.href} key={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href={c("site-footer.fec357e8bb0", "/contact-us")}>
            {c("site-footer.fa1120ab55d", "Contact Us")}
          </Link>
        </div>
        <div className="footer-contact">
          <a href={site.phoneHref}>
            {site.phone}
            <ArrowUpRight size={16} />
          </a>
          <a href={site.maps} target="_blank" rel="noreferrer">
            {site.address}
            <br />
            {site.city}
          </a>
          <span className="mono">
            {c("site-footer.f32e03a4f3b", "MON–SAT 9AM–8PM · SUNDAY CLOSED")}
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()}{" "}
          {c("site-footer.f01dda2ec5a", " RevDistrict")}
        </span>
        <span className="rebrand-note">
          {c("site-footer.fcc7a9959f3", "Rooted in Midvale, Utah.")}
        </span>
        <Link href={c("site-footer.fb27e2e8110", "/terms")}>
          {c("site-footer.f5b2923a530", "Terms & Conditions")}
        </Link>
        <Link href={c("site-footer.f24cf2f9c1f", "/privacy-policy")}>
          {c("site-footer.f7b0ebefdc6", "Privacy Policy")}
        </Link>
        <a
          href={site.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label={c("site-footer.f49c74c049b", "RevDistrict on Instagram")}
        >
          <Camera size={18} />
        </a>
        <a
          href={site.youtube}
          target="_blank"
          rel="noreferrer"
          aria-label={c("site-footer.f425b601016", "RevDistrict on YouTube")}
        >
          <Play size={20} />
        </a>
      </div>
    </footer>
  );
}
