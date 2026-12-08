"use client";
import { useContent } from "@/content/provider";
export default function Loading() {
  const c = useContent();

  return (
    <div className="loading-page" role="status">
      <span className="loading-mark">
        {c("loading.f7c87d141a3", "REV")}
        <span>{c("loading.fddd8ac9673", "DISTRICT")}</span>
      </span>
      <span className="mono">
        {c("loading.fc93093d306", "FINDING YOUR NEXT DRIVE")}
      </span>
    </div>
  );
}
