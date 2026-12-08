/** Only the isolated CMS preview may use sample inventory and disabled submissions. */
export function cmsDemoEnabled(
  env: Record<string, string | undefined> = process.env,
) {
  return env.RD_CMS_DEMO === "true" && env.VERCEL_ENV !== "production";
}

export function summarizeDemoVehicle<
  T extends {
    images: string[];
    description: string[];
    equipment: Record<string, string[]>;
  },
>(vehicle: T) {
  return {
    ...vehicle,
    images: vehicle.images.slice(0, 1),
    description: [],
    equipment: {},
    photoCount: vehicle.images.length,
  };
}
