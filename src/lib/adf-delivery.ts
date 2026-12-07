import "server-only";
import { z } from "zod";
import { leadLabels } from "./adf";
import { resendConfig, safeOrigin, sendEmail } from "./email";
import type { Lead } from "./leads";
import type { Vehicle } from "./vehicle";

export function adfDeliveryConfig() {
  const email = resendConfig();
  const result = z.object({ to: z.email(), siteUrl: z.url() }).safeParse({
    to: process.env.ADF_LEAD_TO || "sales@revdistrictutah.com",
    siteUrl: process.env.SITE_URL,
  });
  if (!email || !result.success) return null;
  const site = safeOrigin(result.data.siteUrl);
  if (!site) return null;
  return { ...email, ...result.data, siteUrl: site.origin };
}

export async function deliverAdfLead(
  config: NonNullable<ReturnType<typeof adfDeliveryConfig>>,
  lead: Lead,
  reference: string,
  vehicle?: Vehicle,
) {
  const trade = ["trade", "consignment"].includes(lead.intent)
    ? lead.trade
    : undefined;
  const car = trade || vehicle;
  const lines = [
    `RevDistrict website: ${leadLabels[lead.intent]}`,
    `Reference: ${reference}`,
    `Submitted at: ${new Date().toISOString()}`,
    "",
    `Name: ${lead.firstName} ${lead.lastName}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email || "not provided"}`,
    car
      ? `${trade ? "Customer vehicle" : "Vehicle"}: ${[car.year, car.make, car.model, car.trim].filter(Boolean).join(" ")}`
      : undefined,
    car?.vin ? `VIN: ${car.vin}` : undefined,
    !trade && vehicle?.stock ? `Stock: ${vehicle.stock}` : undefined,
    car && (trade || car.mileage > 0) ? `Mileage: ${car.mileage}` : undefined,
    lead.vehicleId
      ? `Requested website vehicle ID: ${lead.vehicleId}`
      : undefined,
    lead.intent === "test-drive"
      ? `Requested appointment (not confirmed): ${lead.preferredDate}, ${lead.preferredTime}`
      : undefined,
    trade ? `Customer-reported condition: ${trade.condition}` : undefined,
    trade?.payoff ? `Customer-reported payoff: ${trade.payoff}` : undefined,
    "",
    "Message:",
    lead.message,
    "",
    "Permission to contact about this request: yes.",
    `Text-message consent: ${lead.textConsent ? "yes" : "no"}.`,
  ]
    .filter((line) => line !== undefined)
    .map((line) => line || "");
  // Customer input never controls the sender, recipient or headers.
  await sendEmail(config, {
    to: config.to,
    subject: `RevDistrict — ${leadLabels[lead.intent]}`,
    text: lines.join("\n"),
    // The lead reference makes a retry of the same submission idempotent.
    idempotencyKey: reference,
  });
}
