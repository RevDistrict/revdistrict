import { getContent } from "@/content/server";
import { Motion } from "@/components/motion";
import type { Metadata } from "next";
import { AmbientFilm } from "@/components/ambient-film";
import { Suspense } from "react";
import { getVehicleSummaries } from "@/lib/inventory";
import { InventoryBrowser } from "@/components/inventory-browser";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: c("inventory.f9b633711e0", "Find your next drive"),
    description: c(
      "inventory.f1ffa1a8fde",
      "Explore used cars, trucks, SUVs and performance cars at RevDistrict in Midvale, Utah.",
    ),
  };
}
export default async function InventoryPage() {
  const c = await getContent();

  const data = await getVehicleSummaries();
  return (
    <>
      <section
        className="page-intro inventory-intro cinematic-intro"
        data-motion-section
      >
        <AmbientFilm
          src={c("inventory.f5c35ddb6a4", "/video/district-cabin-loop.mp4")}
          poster={c("inventory.fd3130dcf4a", "/images/district-bmw.webp")}
          label={c("inventory.fc698c807d5", "Inventory")}
        />
        <div>
          <p className="eyebrow">
            {c("inventory.f01f1faf881", "THE REVDISTRICT COLLECTION")}
          </p>
          <h1>
            {c("inventory.f68dc3fc5b0", "Find your")}
            <br />
            <span className="gold">
              {c("inventory.f6c78c655d2", "kind of drive.")}
            </span>
          </h1>
        </div>
        <p>
          {c(
            "inventory.f01578ccf55",
            "First car. Weekend escape. Everyday upgrade.",
          )}
          <br />
          {c("inventory.f75572a69d0", "There’s a next chapter for everyone.")}
        </p>
      </section>
      <section className="section inventory-section">
        <Suspense
          fallback={
            <p>{c("inventory.f10b5b3ae23", "Loading your collection...")}</p>
          }
        >
          <InventoryBrowser vehicles={data.vehicles} />
        </Suspense>
      </section>
      <Motion />
    </>
  );
}
