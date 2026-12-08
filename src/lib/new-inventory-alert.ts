import "server-only";
import { z } from "zod";
import { resendConfig, sendEmail } from "./email";

// Emails EMERGENCY_EMAIL the VINs that newly appeared in the import so CARFAX display can be switched on.
// Never throws: a failed notice must not fail the import.
export async function alertNewVehicles(
  vehicles: { vin: string; name: string }[],
  capturedAt: string,
) {
  const withVin = vehicles.filter((v) => v.vin);
  if (!withVin.length) return;
  try {
    const to = z.email().safeParse(process.env.EMERGENCY_EMAIL);
    const config = resendConfig();
    if (!to.success || !config) {
      console.error(
        "New inventory notice not sent: EMERGENCY_EMAIL or Resend is not configured.",
      );
      return;
    }
    await sendEmail(config, {
      to: to.data,
      subject: `New inventory: ${withVin.length} VIN${withVin.length === 1 ? "" : "s"} to turn on in CARFAX`,
      text: [
        "These vehicles just appeared in the inventory feed. Please turn on",
        '"Display CARFAX in Online Listings" for them at https://www.carfaxonline.com/reports',
        "",
        ...withVin.map((v) => `${v.vin}  ${v.name}`),
      ].join("\n"),
      idempotencyKey: `new-vehicles-${capturedAt}`,
    });
  } catch {
    console.error("New inventory notice could not be sent.");
  }
}
