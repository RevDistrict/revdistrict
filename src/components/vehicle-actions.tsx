"use client";
import { useContent } from "@/content/provider";

import { useState } from "react";
import { Share2, Check, ArrowUpRight } from "lucide-react";
import { SaveVehicle } from "./vehicle-card";
export function VehicleActions({ id, name }: { id: string; name: string }) {
  const c = useContent();

  const [message, setMessage] = useState("");
  async function share() {
    try {
      if (navigator.share)
        await navigator.share({ title: name, url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        setMessage(c("vehicle-actions.copied", "Link copied"));
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError")
        setMessage(
          c(
            "vehicle-actions.copy_error",
            "Copy the URL from your address bar.",
          ),
        );
    }
  }
  return (
    <div className="vehicle-actions">
      <SaveVehicle id={id} />
      <button
        className="icon-button"
        onClick={share}
        aria-label={c("vehicle-actions.f3cd6eaf7c9", "Share vehicle")}
      >
        {message === c("vehicle-actions.copied", "Link copied") ? (
          <Check size={18} />
        ) : (
          <Share2 size={18} />
        )}
      </button>
      {message && (
        <span role="status" className="small">
          {message}
        </span>
      )}
      <a
        href={c("vehicle-actions.fd38242b304", "#inquire")}
        className="text-link"
      >
        {c("vehicle-actions.f55d04adfc5", "Make it yours ")}
        <ArrowUpRight size={18} />
      </a>
    </div>
  );
}
