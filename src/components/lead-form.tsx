"use client";
import { useContent } from "@/content/provider";
import { editableSite } from "@/content/shared";

import { useState, useEffect } from "react";
import { ArrowRight, CheckCircle2, Phone, Mail } from "lucide-react";
import Link from "next/link";
import { leadSchema } from "@/lib/leads";
export function LeadForm({
  kind = "contact",
  vehicle,
}: {
  kind?: "contact" | "availability" | "trade" | "consignment" | "text";
  vehicle?: { id: string; name: string };
}) {
  const c = useContent();
  const site = editableSite(c);

  const vehicleSubmission = kind === "trade" || kind === "consignment";
  const [intent, setIntent] = useState<string>(kind),
    [state, setState] = useState<"idle" | "sending" | "success" | "error">(
      "idle",
    ),
    [message, setMessage] = useState("");
  useEffect(() => {
    if (kind !== "availability") return;
    const sync = () => {
      if (location.hash === "#test-drive") setIntent("test-drive");
    };
    const selectTestDrive = (event: MouseEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest('a[href="#test-drive"]')
      )
        setIntent("test-drive");
    };
    sync();
    window.addEventListener("hashchange", sync);
    document.addEventListener("click", selectTestDrive);
    return () => {
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("click", selectTestDrive);
    };
  }, [kind]);
  async function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setState("sending");
    setMessage("");
    const get = (key: string) => String(data.get(key) || "");
    const payload = {
      firstName: get("firstName"),
      lastName: get("lastName"),
      email: get("email"),
      phone: get("phone"),
      message: get("message"),
      intent,
      consent: data.get("consent") === "on",
      textConsent: data.get("textConsent") === "on",
      website: get("website"),
      ...(vehicle ? { vehicleId: vehicle.id, vehicleName: vehicle.name } : {}),
      ...(intent === "test-drive"
        ? {
            preferredDate: get("preferredDate"),
            preferredTime: get("preferredTime"),
          }
        : {}),
      ...(vehicleSubmission
        ? {
            trade: {
              year: Number(get("year")),
              make: get("make"),
              model: get("model"),
              trim: get("trim"),
              mileage: Number(get("mileage")),
              vin: get("vin"),
              condition: get("condition"),
              payoff: get("payoff"),
            },
          }
        : {}),
    };
    const validation = leadSchema.safeParse(payload);
    if (!validation.success) {
      for (const issue of validation.error.issues) {
        const name = String(issue.path.at(-1) || "");
        const field = form.elements.namedItem(name);
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement ||
          field instanceof HTMLSelectElement
        )
          field.setCustomValidity(issue.message);
      }
      setState("idle");
      form.reportValidity();
      return;
    }
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      setMessage(result.message);
      setState(response.ok ? "success" : "error");
      if (response.ok) form.reset();
    } catch {
      setState("error");
      setMessage(
        c(
          "lead-form.delivery_error",
          "We couldn’t confirm delivery. Please call or email the team before submitting again.",
        ),
      );
    }
  }
  if (state === "success")
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={40} />
        <h3>{c("lead-form.f2aec9f3a86", "You’re on our radar.")}</h3>
        <p>{message}</p>
        <button
          className="button button--outline"
          onClick={() => {
            setState("idle");
            setMessage("");
          }}
        >
          {c("lead-form.f0ccf750260", "Send another message ")}
          <ArrowRight size={18} />
        </button>
      </div>
    );
  return (
    <form
      className="lead-form"
      onSubmit={submit}
      onInput={(event) => {
        const field = event.target;
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement ||
          field instanceof HTMLSelectElement
        )
          field.setCustomValidity("");
      }}
      action="/api/leads"
      method="post"
    >
      <fieldset disabled={state === "sending"}>
        <legend className="sr-only">
          {vehicleSubmission
            ? c("lead-form.fb58038a85c", "Vehicle valuation request")
            : c("lead-form.fb5dcda0cc4", "Contact RevDistrict")}
        </legend>
        {vehicle && (
          <div className="inquiry-vehicle">
            <span className="mono">
              {c("lead-form.f2ea1ef27e8", "LET’S TALK ABOUT")}
            </span>
            <strong>{vehicle.name}</strong>
          </div>
        )}
        {kind === "availability" && (
          <div className="inquiry-tabs">
            <button
              type="button"
              aria-pressed={intent === "availability"}
              onClick={() => setIntent("availability")}
            >
              {c("lead-form.f0952214391", "Ask a question")}
            </button>
            <button
              type="button"
              aria-pressed={intent === "test-drive"}
              onClick={() => setIntent("test-drive")}
            >
              {c("lead-form.ff3940c3fbb", "Request a test drive")}
            </button>
          </div>
        )}
        {vehicleSubmission && (
          <>
            <div className="form-section-title">
              <span className="mono">
                {c("lead-form.f2ea9f2be43", "01 / YOUR VEHICLE")}
              </span>
              <h3>{c("lead-form.fec5a6cacbe", "What are you driving?")}</h3>
            </div>
            <div className="form-grid">
              <label>
                {c("lead-form.fa29a4c9a22", "Year *")}
                <input
                  name="year"
                  type="number"
                  min="1900"
                  max={new Date().getFullYear() + 2}
                  required
                  placeholder={c("lead-form.fc5019f3ec1", "2021")}
                />
              </label>
              <label>
                {c("lead-form.f9929470433", "Make *")}
                <input
                  name="make"
                  maxLength={80}
                  required
                  placeholder={c("lead-form.fd8e2a7e542", "Toyota")}
                />
              </label>
              <label>
                {c("lead-form.f40482a2daa", "Model *")}
                <input
                  name="model"
                  maxLength={100}
                  required
                  placeholder={c("lead-form.f624788344e", "Tacoma")}
                />
              </label>
              <label>
                {c("lead-form.fa436007f80", "Trim")}
                <input
                  name="trim"
                  maxLength={100}
                  placeholder={c("lead-form.f9e24975806", "TRD Off-Road")}
                />
              </label>
              <label>
                {c("lead-form.f21883d29ed", "Mileage *")}
                <input
                  name="mileage"
                  type="number"
                  min="0"
                  max="2000000"
                  required
                  placeholder={c("lead-form.f066203deac", "42000")}
                />
              </label>
              <label>
                {c("lead-form.f702cc14c2f", "Overall condition *")}
                <select name="condition" required defaultValue="">
                  <option value="" disabled>
                    {c("lead-form.f839d40d125", "Select condition")}
                  </option>
                  {[
                    {
                      value: "Excellent",
                      label: c("lead-form.f0782b28c29", "Excellent"),
                    },
                    {
                      value: "Good",
                      label: c("lead-form.f7bfbb411ff", "Good"),
                    },
                    {
                      value: "Fair",
                      label: c("lead-form.f3bfdc27e70", "Fair"),
                    },
                    {
                      value: "Needs work",
                      label: c("lead-form.f266345e960", "Needs work"),
                    },
                  ].map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {c("lead-form.f0008518667", "VIN (optional)")}
                <input
                  name="vin"
                  maxLength={17}
                  placeholder={c("lead-form.f0027153984", "17-character VIN")}
                />
              </label>
              <label>
                {c("lead-form.f00c038d897", "Loan balance (optional)")}
                <input
                  name="payoff"
                  maxLength={100}
                  placeholder={c("lead-form.f1e5f49f3e3", "Approximate payoff")}
                />
              </label>
            </div>
            <div className="form-section-title">
              <span className="mono">
                {c("lead-form.f6add9e3979", "02 / YOUR DETAILS")}
              </span>
              <h3>
                {c("lead-form.f995fcd694d", "Let’s make an introduction.")}
              </h3>
            </div>
          </>
        )}
        <div className="form-grid">
          <label>
            {c("lead-form.f496096f25a", "First name *")}
            <input
              name="firstName"
              autoComplete="given-name"
              required
              maxLength={100}
              placeholder={c("lead-form.fae3e73d3f2", "First name")}
            />
          </label>
          <label>
            {c("lead-form.fd8caccdff3", "Last name *")}
            <input
              name="lastName"
              autoComplete="family-name"
              required
              maxLength={100}
              placeholder={c("lead-form.f9b498882a8", "Last name")}
            />
          </label>
          {kind !== "text" && (
            <label>
              {c("lead-form.f0fa91b0d59", "Email *")}
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder={c("lead-form.fbf37ce7101", "you@email.com")}
              />
            </label>
          )}
          <label>
            {c("lead-form.f2e12a3ec35", "Phone *")}
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              minLength={10}
              maxLength={30}
              placeholder={c("lead-form.fb7a4b71a07", "(801) 555-0123")}
            />
          </label>
          {intent === "test-drive" && (
            <>
              <label>
                {c("lead-form.f671feff85c", "Preferred date *")}
                <input
                  name="preferredDate"
                  type="date"
                  required
                  min={new Date().toLocaleDateString("en-CA", {
                    timeZone: "America/Denver",
                  })}
                />
              </label>
              <label>
                {c("lead-form.f1f17ea2c12", "Preferred time *")}
                <select name="preferredTime" required defaultValue="">
                  <option value="" disabled>
                    {c("lead-form.f7bc40b1299", "Choose a time")}
                  </option>
                  {[
                    c("lead-form.f212455f93f", "10 AM–12 PM"),
                    c("lead-form.f1863cd2457", "12 PM–2 PM"),
                    c("lead-form.fc0a76d968b", "2 PM–4 PM"),
                    c("lead-form.fd2dffe668b", "4 PM–6 PM"),
                  ].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </>
          )}
        </div>
        <label>
          {vehicleSubmission
            ? c("lead-form.f8c22d38540", "Anything else we should know?")
            : c("lead-form.f3a8b1d0643", "Your message")}{" "}
          *
          <textarea
            name="message"
            required
            minLength={5}
            maxLength={4000}
            rows={4}
            defaultValue={
              vehicle
                ? c(
                    "lead-form.vehicle_message",
                    "Hi, I’m interested in the {0}. Is it still available?",
                    [vehicle.name],
                  )
                : ""
            }
            placeholder={
              vehicleSubmission
                ? kind === "consignment"
                  ? c(
                      "lead-form.f407eee0300",
                      "Condition, service history, your selling timeline and target price...",
                    )
                  : c(
                      "lead-form.f840d415b90",
                      "Condition, upgrades, service history, or what you’d like to trade into...",
                    )
                : c("lead-form.f01c7314a61", "What can we help you with?")
            }
          />
        </label>
        <div className="honeypot" aria-hidden="true">
          <label>
            {c("lead-form.f783e1e636c", "Website")}
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="checkbox-label">
          <input type="checkbox" name="consent" required />
          <span>
            {c(
              "lead-form.fa694760365",
              "I agree to be contacted about this request and have read the",
            )}{" "}
            <Link href={c("lead-form.fcc1c9dd8ff", "/privacy-policy")}>
              {c("lead-form.f08cd37d71b", "privacy policy")}
            </Link>
            . *
          </span>
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="textConsent"
            required={kind === "text"}
          />
          <span>
            {kind === "text"
              ? c(
                  "lead-form.f48426ebf65",
                  "I agree to receive text messages about this request.",
                )
              : c(
                  "lead-form.f17b11ada0c",
                  "You may also text me about this request.",
                )}{" "}
            {c(
              "lead-form.f5dd97ddd7e",
              "Message and data rates may apply. Reply STOP to opt out. Consent is not a condition of purchase.",
            )}
            {kind === "text" && " *"}
          </span>
        </label>
        {state === "error" && (
          <div className="form-error" role="alert">
            <p>{message}</p>
            <div>
              <a href={site.phoneHref}>
                <Phone size={16} /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`}>
                <Mail size={16} />{" "}
                {c("lead-form.f475b6300db", " Email the team")}
              </a>
            </div>
          </div>
        )}
        <button
          type="submit"
          className="button button--gold form-submit"
          disabled={state === "sending"}
        >
          <span>
            {state === "sending"
              ? c("lead-form.f292f2daab1", "Sending…")
              : vehicleSubmission
                ? kind === "consignment"
                  ? c(
                      "lead-form.f9824b6ca5a",
                      "Request a consignment consultation",
                    )
                  : c("lead-form.fd96e1493ca", "Request a valuation")
                : intent === "test-drive"
                  ? c("lead-form.f7c98f904bb", "Request a test drive")
                  : kind === "text"
                    ? c("lead-form.f79cd914a61", "Request a text back")
                    : c("lead-form.f143a74774f", "Send message")}
          </span>
          <ArrowRight size={18} />
        </button>
        <p className="small muted">
          {intent === "test-drive"
            ? c(
                "lead-form.f262f7d4a1b",
                "Your appointment is confirmed only after our team contacts you.",
              )
            : vehicleSubmission
              ? kind === "consignment"
                ? c(
                    "lead-form.f7c1bcdcb6f",
                    "A consultation request is not a consignment agreement. Vehicle acceptance, pricing and fees are agreed with the team.",
                  )
                : c(
                    "lead-form.f9ba4f027d4",
                    "A valuation request is not a binding offer. Final value is subject to inspection.",
                  )
              : c(
                  "lead-form.fd553cc15ee",
                  "Please don’t include Social Security numbers, bank details, or other sensitive information.",
                )}
        </p>
      </fieldset>
      <noscript>
        <p>
          {c("lead-form.f3fb61505b1", "Please call ")}
          <a href={site.phoneHref}>{site.phone}</a>{" "}
          {c(
            "lead-form.fabc4faf910",
            " or email the team to get in touch without JavaScript.",
          )}
        </p>
      </noscript>
    </form>
  );
}
