import { getContent } from "@/content/server";
import { editableSite } from "@/content/shared";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Phone,
  MessageSquare,
  Check,
} from "lucide-react";
import { getVehicle, getVehicleSummaries } from "@/lib/inventory";
import { vehicleHref } from "@/lib/vehicle";
import { money, number } from "@/lib/site";
import { VehicleGallery } from "@/components/vehicle-gallery";
import { VehicleActions } from "@/components/vehicle-actions";
import { LeadForm } from "@/components/lead-form";
import { VehicleCard } from "@/components/vehicle-card";
import { ButtonLink } from "@/components/ui";
type Props = { params: Promise<{ vehicle: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getContent();

  const { vehicle } = await params;
  const v = await getVehicle(vehicle.at(-1) ?? "");
  if (!v)
    return {
      title: c("inventory-vehicle-detail.f0c6374dc7f", "Vehicle not found"),
    };
  return {
    title: v.name,
    description: c(
      "inventory-vehicle-detail.seo_description",
      "Explore the {0} at RevDistrict, Midvale, Utah. {1}View photos, specifications, and request a test drive.",
      [v.name, v.mileage ? `${number(v.mileage)} miles. ` : ""],
    ),
    alternates: { canonical: vehicleHref(v) },
    openGraph: { images: v.images.slice(0, 1) },
  };
}
export default async function VehiclePage({ params }: Props) {
  const c = await getContent();
  const site = editableSite(c);

  const { vehicle } = await params;
  const v = await getVehicle(vehicle.at(-1) ?? "");
  if (!v) notFound();
  if (vehicle.join("/") !== v.slug + "/" + v.id)
    permanentRedirect(vehicleHref(v));
  const similar = (await getVehicleSummaries()).vehicles
    .filter((item) => item.id !== v.id && item.body === v.body)
    .sort((a, b) => Math.abs(a.price - v.price) - Math.abs(b.price - v.price))
    .slice(0, 3);
  const specs = [
    [
      c("inventory-vehicle-detail.f1ddcc24923", "MILEAGE"),
      v.mileage
        ? c("inventory-vehicle-detail.mileage_units", "{0} mi", [
            number(v.mileage),
          ])
        : c("inventory-vehicle-detail.on_request", "On request"),
    ],
    [
      c("inventory-vehicle-detail.f49a65990a6", "ENGINE"),
      v.engine || c("inventory-vehicle-detail.ask_team", "Ask the team"),
    ],
    [
      c("inventory-vehicle-detail.f09a3484f83", "TRANSMISSION"),
      v.transmission || c("inventory-vehicle-detail.ask_team", "Ask the team"),
    ],
    [
      c("inventory-vehicle-detail.f272b726c52", "DRIVETRAIN"),
      v.drivetrain || c("inventory-vehicle-detail.ask_team", "Ask the team"),
    ],
    [
      c("inventory-vehicle-detail.f5fdeac8489", "EXTERIOR"),
      v.exterior || c("inventory-vehicle-detail.ask_team", "Ask the team"),
    ],
    [
      c("inventory-vehicle-detail.f71b309b417", "INTERIOR"),
      v.interior || c("inventory-vehicle-detail.ask_team", "Ask the team"),
    ],
    [c("inventory-vehicle-detail.f901d991688", "STOCK NUMBER"), v.stock],
    [
      c("inventory-vehicle-detail.f1d6e652b5e", "VIN"),
      v.vin || c("inventory-vehicle-detail.ask_team", "Ask the team"),
    ],
  ];
  return (
    <>
      <div className="vehicle-breadcrumb">
        <Link href={c("inventory-vehicle-detail.faa7a1b0114", "/inventory")}>
          <ArrowLeft size={15} />{" "}
          {c("inventory-vehicle-detail.f7b20728e28", " Back to inventory")}
        </Link>
        <span className="mono">
          {v.year} / {v.make} / {v.model}
        </span>
      </div>
      <VehicleGallery images={v.images} name={v.name} />
      <div className="vehicle-title-band">
        <div>
          <p className="eyebrow">
            {v.year} {v.make.toUpperCase()}
          </p>
          <h1>
            {v.model}
            <span>{v.trim}</span>
          </h1>
        </div>
        <div className="vehicle-price">
          <span className="mono">
            {c("inventory-vehicle-detail.fed973d577b", "ASKING PRICE")}
          </span>
          <strong>
            {v.price
              ? money(v.price)
              : c("inventory-vehicle-detail.f5150a23eb6", "Call for price")}
          </strong>
          <span>
            {c(
              "inventory-vehicle-detail.f41d2ab3341",
              "Plus taxes, registration and applicable fees",
            )}
          </span>
        </div>
      </div>
      <div className="vehicle-jumpbar">
        <nav
          aria-label={c(
            "inventory-vehicle-detail.f34853e1b76",
            "Vehicle sections",
          )}
        >
          <a href={c("inventory-vehicle-detail.f9169ad5af5", "#overview")}>
            {c("inventory-vehicle-detail.f40e221f101", "Overview")}
          </a>
          <a href={c("inventory-vehicle-detail.f5d869e6928", "#details")}>
            {c("inventory-vehicle-detail.fa912d3b74d", "The details")}
          </a>
          <a href={c("inventory-vehicle-detail.f36fa891894", "#inquire")}>
            {c("inventory-vehicle-detail.f84e06fd240", "Make it yours")}
          </a>
        </nav>
        <VehicleActions id={v.id} name={v.name} />
      </div>
      <div className="vehicle-body section" data-motion-section>
        <div className="vehicle-content">
          <section id="overview" className="vehicle-overview">
            <p className="eyebrow">
              {c(
                "inventory-vehicle-detail.f4b13b4c021",
                "MEET YOUR NEXT CHAPTER",
              )}
            </p>
            <h2>
              {v.model}.<br />
              {c(
                "inventory-vehicle-detail.f279dc8a07a",
                "Worth a closer look.",
              )}
            </h2>
            {v.description.length ? (
              v.description.slice(0, 5).map((p, i) => <p key={i}>{p}</p>)
            ) : (
              <p>
                {c("inventory-vehicle-detail.f94ab3088b5", "Explore this ")}
                {v.year} {v.make} {v.model}{" "}
                {c(
                  "inventory-vehicle-detail.f15a30f2b0e",
                  " in person at our Midvale showroom. Ask our team about its condition, history, features, and availability.",
                )}
              </p>
            )}
            {v.carfaxUrl && (
              <a
                className="history-link"
                href={v.carfaxUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Check size={18} />
                <span>
                  {c("inventory-vehicle-detail.f199fedb993", "Know the story.")}
                  <strong>
                    {c(
                      "inventory-vehicle-detail.fb33556973b",
                      "View the CARFAX vehicle history report",
                    )}
                  </strong>
                </span>
                <ArrowUpRight size={20} />
              </a>
            )}
          </section>
          <section id="details" className="vehicle-specifications">
            <h2>
              {c("inventory-vehicle-detail.fa0554f5a24", "All in the details.")}
            </h2>
            <dl className="spec-grid">
              {specs.map(([label, value]) => (
                <div key={label}>
                  <dt className="mono">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="equipment-note">
              {c(
                "inventory-vehicle-detail.fb731ea0d68",
                "Equipment lists reflect original specifications. Confirm installed features, vehicle condition, and any remaining warranty with the team.",
              )}
            </p>
            {Object.entries(v.equipment).map(([group, items]) => (
              <details className="equipment-group" key={group}>
                <summary>
                  {group}
                  <span>+</span>
                </summary>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            ))}
          </section>
          <section id="inquire" className="vehicle-inquiry">
            <div id="test-drive" className="anchor-target" />
            <p className="eyebrow">
              {c(
                "inventory-vehicle-detail.f9d99a09e39",
                "LESS BACK AND FORTH. MORE BEHIND THE WHEEL.",
              )}
            </p>
            <h2>
              {c("inventory-vehicle-detail.f36a9d7d9a8", "Let’s make")}
              <br />
              {c("inventory-vehicle-detail.f79432bab15", "an introduction.")}
            </h2>
            <LeadForm
              kind="availability"
              vehicle={{ id: v.id, name: v.name }}
            />
          </section>
        </div>
        <aside className="vehicle-sidebar">
          <div className="purchase-panel">
            <span className="mono">
              {c("inventory-vehicle-detail.f511994a553", "YOUR NEXT MOVE")}
            </span>
            <h3>
              {c("inventory-vehicle-detail.fdb45c5cdaa", "Some things are")}
              <br />
              {c("inventory-vehicle-detail.f79b657b9b4", "better in person.")}
            </h3>
            <p>
              {c(
                "inventory-vehicle-detail.fa56d35443a",
                "Get a closer look. Ask every question. See how it feels from the driver’s seat.",
              )}
            </p>
            <ButtonLink
              href={c("inventory-vehicle-detail.fb05a6c1870", "#test-drive")}
            >
              {c(
                "inventory-vehicle-detail.f5bb03f0d3e",
                "Request a test drive",
              )}
            </ButtonLink>
            <div className="purchase-contact">
              <a href={site.phoneHref}>
                <Phone size={17} />
                {c("inventory-vehicle-detail.fc9bf1fae6f", "Call the team")}
              </a>
              <Link
                href={c(
                  "inventory-vehicle-detail.f015473269f",
                  "/contact-us/text",
                )}
              >
                <MessageSquare size={17} />
                {c("inventory-vehicle-detail.fe49adc617e", "Text us")}
              </Link>
            </div>
            <span className="small muted">
              {c(
                "inventory-vehicle-detail.f2f3d502f29",
                "MIDVALE, UTAH · MON–SAT 9AM–8PM",
              )}
            </span>
          </div>
          <Link
            href={c(
              "inventory-vehicle-detail.fc7fdb8d029",
              "/sell-your-vehicle",
            )}
            className="trade-prompt"
          >
            <div>
              <span className="mono">
                {c("inventory-vehicle-detail.f7f093622c3", "TRADING UP?")}
              </span>
              <h3>
                {c("inventory-vehicle-detail.f8c03d56dc1", "Your current car")}
                <br />
                {c("inventory-vehicle-detail.f76e7f66a6d", "is a great start.")}
              </h3>
            </div>
            <ArrowUpRight size={24} />
          </Link>
        </aside>
      </div>
      <section className="related-section section">
        <div className="section-heading">
          <h2>
            {c(
              "inventory-vehicle-detail.fe154ac7e31",
              "Keep the possibilities open.",
            )}
          </h2>
          <ButtonLink
            href={c("inventory-vehicle-detail.fa5513e461c", "/inventory")}
            variant="text"
          >
            {c("inventory-vehicle-detail.f965cb96cea", "Explore inventory")}
          </ButtonLink>
        </div>
        <div className="vehicle-grid">
          {similar.map((item) => (
            <VehicleCard key={item.id} vehicle={item} />
          ))}
        </div>
      </section>
      <div className="mobile-purchase-bar">
        <div>
          <span className="mono">{v.model}</span>
          <strong>
            {v.price
              ? money(v.price)
              : c("inventory-vehicle-detail.f039b07ff15", "Call for price")}
          </strong>
        </div>
        <a
          href={c("inventory-vehicle-detail.fcc58ee6df8", "#inquire")}
          className="button button--gold"
        >
          {c("inventory-vehicle-detail.f4543f91ea8", "Make it yours ")}
          <ArrowUpRight size={17} />
        </a>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Car",
            name: v.name,
            image: v.images,
            vehicleIdentificationNumber: v.vin,
            modelDate: String(v.year),
            ...(v.mileage > 0
              ? {
                  mileageFromOdometer: {
                    "@type": "QuantitativeValue",
                    value: v.mileage,
                    unitCode: "SMI",
                  },
                }
              : {}),
            ...(v.price > 0
              ? {
                  offers: {
                    "@type": "Offer",
                    price: v.price,
                    priceCurrency: "USD",
                    availability: "https://schema.org/InStock",
                    url: (process.env.SITE_URL || "") + vehicleHref(v),
                  },
                }
              : {}),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Motion />
    </>
  );
}
