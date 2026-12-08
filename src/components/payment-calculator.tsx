"use client";
import { useContent } from "@/content/provider";

import { useState } from "react";
import { money } from "@/lib/site";
import { monthlyPayment } from "@/lib/vehicle";
import { ButtonLink } from "./ui";
export function PaymentCalculator({
  price = 30000,
  compact = false,
  vehicleId,
}: {
  price?: number;
  compact?: boolean;
  vehicleId?: string;
}) {
  const c = useContent();

  const [amount, setAmount] = useState(price),
    [down, setDown] = useState(Math.round(price * 0.15)),
    [apr, setApr] = useState(8.9),
    [term, setTerm] = useState(60);
  return (
    <div className={`payment-calculator ${compact ? "is-compact" : ""}`}>
      <div className="calculator-top">
        <span className="mono">
          {c("payment-calculator.f0001db4851", "EXPLORE YOUR BUDGET")}
        </span>
        <h3>
          {c("payment-calculator.ff5406f7b6a", "A little closer")}
          <br />
          {c("payment-calculator.f41b93bf450", "than you think.")}
        </h3>
        <p className="payment-result">
          <strong>
            {money(monthlyPayment(amount, Math.min(down, amount), apr, term))}
          </strong>
          <span>
            {c("payment-calculator.f3c926bf482", "/ month, estimated")}
          </span>
        </p>
      </div>
      <div className="calculator-fields">
        {!compact && (
          <label>
            {c("payment-calculator.f6254542b65", "Vehicle price")}
            <div className="input-prefix">
              <span>$</span>
              <input
                type="number"
                min="0"
                max="1000000"
                value={amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
              />
            </div>
          </label>
        )}
        <label>
          {c("payment-calculator.f7fe93c49fb", "Down payment")}
          <div className="input-prefix">
            <span>$</span>
            <input
              type="number"
              min="0"
              max={amount}
              value={down}
              onChange={(e) =>
                setDown(Math.max(0, Math.min(amount, Number(e.target.value))))
              }
            />
          </div>
        </label>
        <label>
          {c("payment-calculator.f601dfa1fda", "APR ")}
          <span>{apr.toFixed(1)}%</span>
          <input
            aria-label={c("payment-calculator.f9cf4918033", "APR")}
            type="range"
            min="0"
            max="25"
            step="0.1"
            value={apr}
            onChange={(e) => setApr(Number(e.target.value))}
          />
        </label>
        <label>
          {c("payment-calculator.f6150d203b9", "Loan term")}
          <select
            value={term}
            onChange={(e) => setTerm(Number(e.target.value))}
          >
            {[36, 48, 60, 72, 84].map((n) => (
              <option key={n} value={n}>
                {n} {c("payment-calculator.f522d79150d", " months")}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="calculator-disclosure">
        {c(
          "payment-calculator.f635d1c176a",
          "Illustration only, not a financing offer or approval. Excludes taxes, title, registration, dealer fees and optional products. Actual terms depend on lender approval.",
        )}
      </p>
      {compact && (
        <ButtonLink
          href={
            vehicleId
              ? `/financing/apply?entry_id=${encodeURIComponent(vehicleId)}`
              : "/financing/apply"
          }
          variant="text"
        >
          {c("payment-calculator.f2376d2277b", "Apply for financing")}
        </ButtonLink>
      )}
    </div>
  );
}
