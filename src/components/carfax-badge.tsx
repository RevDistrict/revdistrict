import { ArrowUpRight } from "lucide-react";

export function CarfaxBadge({
  vin,
  variant = "card",
}: {
  vin: string;
  variant?: "card" | "button";
}) {
  if (!vin) return null;
  return (
    <a
      className={
        variant === "button"
          ? "button button--outline carfax-link carfax-link--button"
          : "mono carfax-link"
      }
      href={`https://www.carfax.com/VehicleHistory/p/Report.cfx?partner=DVW_1&vin=${encodeURIComponent(vin)}`}
      target="_blank"
      rel="noreferrer"
    >
      <span>Show me the</span>
      <img src="/images/carfax.svg" alt="CARFAX" width={366} height={71} />
      <ArrowUpRight size={variant === "button" ? 17 : 13} />
    </a>
  );
}
