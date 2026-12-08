"use client";
import { useContent } from "@/content/provider";
import { editableDriveModes } from "@/content/shared";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowRight,
  ArrowLeft,
  Heart,
  ChevronDown,
} from "lucide-react";
import { type Vehicle, matchesMode } from "@/lib/vehicle";
import { VehicleCard } from "./vehicle-card";
export function InventoryBrowser({ vehicles }: { vehicles: Vehicle[] }) {
  const c = useContent();
  const driveModes = editableDriveModes(c);

  const params = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    const update = () => {
      try {
        setSaved(JSON.parse(localStorage.getItem("revdistrict-saved") || "[]"));
      } catch {
        setSaved([]);
      }
    };
    update();
    window.addEventListener("revdistrict-saved", update);
    return () => window.removeEventListener("revdistrict-saved", update);
  }, []);
  const query = params.get("q") || "",
    makes = params.getAll("make"),
    models = params.getAll("model"),
    body = params.get("body") || "",
    budget = Number(params.get("budget")) || 0,
    mileage = Number(params.get("mileage")) || 0,
    mode = params.get("mode") || "all",
    sort = params.get("sort") || "featured",
    onlySaved = params.get("saved") === "true";
  function change(values: Record<string, string | string[]>) {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(values)) {
      next.delete(key);
      for (const item of Array.isArray(value) ? value : [value]) {
        if (item) next.append(key, item);
      }
    }
    if (!("page" in values)) next.delete("page");
    window.history.replaceState(
      null,
      "",
      `/inventory${next.size ? "?" + next.toString() : ""}`,
    );
  }
  const filtered = vehicles.filter(
    (v) =>
      (!query ||
        `${v.name} ${v.stock} ${v.vin}`
          .toLowerCase()
          .includes(query.toLowerCase())) &&
      (!makes.length || makes.includes(v.make)) &&
      (!models.length || models.includes(v.model)) &&
      (!body || v.body === body) &&
      (!budget || (v.price > 0 && v.price <= budget)) &&
      (!mileage || (v.mileage > 0 && v.mileage <= mileage)) &&
      matchesMode(v, mode) &&
      (!onlySaved || saved.includes(v.id)),
  );
  filtered.sort((a, b) =>
    sort === "price-low"
      ? (a.price || Infinity) - (b.price || Infinity)
      : sort === "price-high"
        ? b.price - a.price
        : sort === "mileage"
          ? (a.mileage || Infinity) - (b.mileage || Infinity)
          : sort === "year"
            ? b.year - a.year
            : Number(b.id) - Number(a.id),
  );
  const totalPages = Math.ceil(filtered.length / 12),
    page = Math.min(
      Math.max(1, Number(params.get("page")) || 1),
      Math.max(1, totalPages),
    );
  const shown = filtered.slice((page - 1) * 12, page * 12);
  const active =
    query ||
    makes.length ||
    models.length ||
    body ||
    budget ||
    mileage ||
    mode !== "all" ||
    onlySaved;
  const [resetCount, setResetCount] = useState(0);
  function reset() {
    window.history.replaceState(null, "", "/inventory");
    setResetCount((count) => count + 1);
  }
  return (
    <div className="inventory-browser">
      <form
        className="inventory-search"
        id="inventory-search"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          change({
            q: String(form.get("q") || "").trim(),
            make: form.getAll("make").map(String),
            model: form.getAll("model").map(String),
            body: String(form.get("body") || ""),
            budget: String(form.get("budget") || ""),
            mileage: String(form.get("mileage") || ""),
          });
          setFiltersOpen(false);
        }}
      >
        <Search size={20} />
        <input
          key={`${query}-${resetCount}`}
          name="q"
          type="search"
          defaultValue={query}
          aria-label={c("inventory-browser.f83994b1ada", "Search inventory")}
          placeholder={c(
            "inventory-browser.f99c5b01c23",
            "Make, model, or that car you can’t stop thinking about...",
          )}
        />
        <button className="button button--gold" type="submit">
          {c("inventory-browser.f7284536690", "Find your car ")}
          <ArrowRight size={18} />
        </button>
      </form>
      <div className="inventory-layout">
        <aside className={`inventory-filters ${filtersOpen ? "is-open" : ""}`}>
          <div className="filter-heading">
            <span className="mono">
              {c("inventory-browser.f661f9425d5", "REFINE YOUR DRIVE")}
            </span>
            <button
              className="icon-button filter-close"
              aria-label={c("inventory-browser.f74357ebeea", "Close filters")}
              onClick={() => setFiltersOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
          <InventoryFilterFields
            key={`${JSON.stringify({ makes, models, budget, body, mileage })}-${resetCount}`}
            vehicles={vehicles}
            initialMakes={makes}
            initialModels={models}
            budget={budget}
            body={body}
            mileage={mileage}
            onReset={reset}
          />
          {mode !== "all" && (
            <button
              className="reset-filters"
              onClick={() => change({ mode: "" })}
            >
              {driveModes.find((item) => item.id === mode)?.label || mode}{" "}
              <X size={14} />
              <span className="sr-only">
                {c("inventory-browser.f130b6146f7", "Remove drive style")}
              </span>
            </button>
          )}
          <button
            className={`saved-filter ${onlySaved ? "is-active" : ""}`}
            aria-pressed={onlySaved}
            onClick={() => change({ saved: onlySaved ? "" : "true" })}
          >
            <Heart size={16} />{" "}
            {c("inventory-browser.f48d20c4e67", " Saved vehicles ")}
            <span>{saved.length}</span>
          </button>
          <p className="saved-help">
            {c(
              "inventory-browser.fb919480816",
              "No account needed. Saved on this browser only. Clearing site data clears your saved vehicles.",
            )}
          </p>
          {active && (
            <button className="reset-filters" onClick={reset}>
              {c("inventory-browser.f3d2d51e0d1", "Reset all filters ")}
              <X size={14} />
            </button>
          )}
          <div className="filter-help">
            <span className="mono">
              {c("inventory-browser.fc2fa0a3b11", "NOT SEEING THE ONE?")}
            </span>
            <p>
              {c(
                "inventory-browser.fdade49bb3a",
                "Tell us what’s on your mind.",
              )}
              <br />
              {c("inventory-browser.fcb6bca1416", "We’ll help you find it.")}
            </p>
            <a
              href={c("inventory-browser.f8a13d5e66d", "/contact-us")}
              className="text-link"
            >
              {c("inventory-browser.fe1c72abc6c", "Let’s talk ")}
              <ArrowRight size={16} />
            </a>
          </div>
        </aside>
        <div className="inventory-results">
          <div className="results-toolbar">
            <button
              className="mobile-filter-toggle"
              onClick={() => setFiltersOpen(!filtersOpen)}
              aria-expanded={filtersOpen}
            >
              <SlidersHorizontal size={16} />{" "}
              {c("inventory-browser.fcc76d51b00", " Filters")}
            </button>
            <p className="mono" aria-live="polite">
              {filtered.length}{" "}
              {c("inventory-browser.fcfeb825ee8", " VEHICLES")}{" "}
              <span className="muted">
                {c("inventory-browser.f7bb1979a0a", "/ YOUR NEXT CHAPTER")}
              </span>
            </p>
            <label className="sort-label">
              <span className="sr-only">
                {c("inventory-browser.f0e33f0492a", "Sort vehicles")}
              </span>
              <select
                value={sort}
                onChange={(e) => change({ sort: e.target.value })}
              >
                <option value="featured">
                  {c("inventory-browser.f4f844be78a", "Recently listed")}
                </option>
                <option value="price-low">
                  {c("inventory-browser.ff370d688e9", "Price: low to high")}
                </option>
                <option value="price-high">
                  {c("inventory-browser.f3d4e346f83", "Price: high to low")}
                </option>
                <option value="mileage">
                  {c("inventory-browser.f6995715ff6", "Lowest mileage")}
                </option>
                <option value="year">
                  {c("inventory-browser.fae11951551", "Newest model year")}
                </option>
              </select>
            </label>
          </div>
          {shown.length ? (
            <>
              <div className="vehicle-grid inventory-grid">
                {shown.map((v) => (
                  <VehicleCard vehicle={v} key={v.id} />
                ))}
              </div>
              <nav
                className="pagination"
                aria-label={c(
                  "inventory-browser.f9c93fe095b",
                  "Inventory pages",
                )}
              >
                <button
                  disabled={page === 1}
                  onClick={() => change({ page: String(page - 1) })}
                  aria-label={c(
                    "inventory-browser.f4c8dedb84f",
                    "Previous page",
                  )}
                >
                  <ArrowLeft size={18} />
                </button>
                <span className="mono">
                  {c("inventory-browser.f02c6e4e188", "PAGE ")}
                  {page} {c("inventory-browser.fca2d7c0760", " OF ")}
                  {totalPages}
                </span>
                <button
                  disabled={page === totalPages}
                  onClick={() => change({ page: String(page + 1) })}
                  aria-label={c("inventory-browser.f7329aaeb59", "Next page")}
                >
                  <ArrowRight size={18} />
                </button>
              </nav>
            </>
          ) : (
            <div className="empty-results">
              <Search size={36} />
              <h2>
                {c("inventory-browser.f38ba84fbb4", "A little too specific?")}
              </h2>
              <p>
                {c(
                  "inventory-browser.fd83e67b873",
                  "Try a different make, model, price, or mileage. Your next car might be one filter away.",
                )}
              </p>
              <button className="button button--gold" onClick={reset}>
                {c("inventory-browser.f98e2733d02", "Clear filters ")}
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InventoryFilterFields({
  vehicles,
  initialMakes,
  initialModels,
  budget,
  body,
  mileage,
  onReset,
}: {
  vehicles: Vehicle[];
  initialMakes: string[];
  initialModels: string[];
  budget: number;
  body: string;
  mileage: number;
  onReset: () => void;
}) {
  const c = useContent();

  const [makes, setMakes] = useState(initialMakes);
  const [models, setModels] = useState(initialModels);
  const availableMakes = [...new Set(vehicles.map((v) => v.make))].sort();
  const availableModels = [
    ...new Set(
      vehicles
        .filter((v) => !makes.length || makes.includes(v.make))
        .map((v) => v.model),
    ),
  ].sort();
  function toggleMake(make: string) {
    const next = makes.includes(make)
      ? makes.filter((item) => item !== make)
      : [...makes, make];
    setMakes(next);
    setModels((current) =>
      current.filter((model) =>
        vehicles.some(
          (v) => v.model === model && (!next.length || next.includes(v.make)),
        ),
      ),
    );
  }
  return (
    <div className="filter-fields">
      <label>
        {c("inventory-browser.f5dbea5376f", "Max price")}
        <select
          name="budget"
          form="inventory-search"
          defaultValue={budget || ""}
        >
          <option value="">
            {c("inventory-browser.f274e344099", "Any budget")}
          </option>
          {[10000, 15000, 20000, 30000, 40000, 50000, 75000].map((price) => (
            <option value={price} key={price}>
              {c("inventory-browser.f25ad86ab70", "Up to $")}
              {price.toLocaleString()}
            </option>
          ))}
        </select>
      </label>
      <CheckboxFilter
        label={c("inventory-browser.f91dca5c62f", "Make")}
        name="make"
        options={availableMakes}
        selected={makes}
        onToggle={toggleMake}
      />
      <CheckboxFilter
        label={c("inventory-browser.f90ccaed383", "Model")}
        name="model"
        options={availableModels}
        selected={models}
        onToggle={(model) =>
          setModels((current) =>
            current.includes(model)
              ? current.filter((item) => item !== model)
              : [...current, model],
          )
        }
      />
      <label>
        {c("inventory-browser.f2cc8f502c7", "Body style")}
        <select name="body" form="inventory-search" defaultValue={body}>
          <option value="">
            {c("inventory-browser.f8a93667fb1", "All body styles")}
          </option>
          {[
            { value: "Car", label: c("inventory-browser.fe957573b60", "Car") },
            { value: "SUV", label: c("inventory-browser.f41f119767a", "SUV") },
            {
              value: "Truck",
              label: c("inventory-browser.f68a01bee5d", "Truck"),
            },
            { value: "Van", label: c("inventory-browser.f695705859a", "Van") },
            {
              value: "Other",
              label: c("inventory-browser.f7750951194", "Other"),
            },
          ].map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label>
        {c("inventory-browser.f3f53d7039b", "Max mileage")}
        <select
          name="mileage"
          form="inventory-search"
          defaultValue={mileage || ""}
        >
          <option value="">
            {c("inventory-browser.f210e55590b", "Any mileage")}
          </option>
          {[25000, 50000, 75000, 100000, 150000, 200000].map((value) => (
            <option value={value} key={value}>
              {c("inventory-browser.f2f856447fc", "Up to ")}
              {value.toLocaleString()}{" "}
              {c("inventory-browser.f940b47a1da", " mi")}
            </option>
          ))}
        </select>
      </label>
      <button
        className="button button--gold filter-search"
        type="submit"
        form="inventory-search"
      >
        {c("inventory-browser.f128ea44da8", "Search ")}
        <Search size={16} />
      </button>
      <button className="filter-clear" type="button" onClick={onReset}>
        {c("inventory-browser.f8c526e8404", "Clear selections")}
      </button>
    </div>
  );
}

function CheckboxFilter({
  label,
  name,
  options,
  selected,
  onToggle,
}: {
  label: string;
  name: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  const c = useContent();
  return (
    <details className="checkbox-filter">
      <summary>
        <span>
          {label}
          <strong>
            {selected.length
              ? c("inventory-browser.selected_count", "{0} selected", [
                  selected.length,
                ])
              : c("inventory-browser.all_options", "All {0}s", [name])}
          </strong>
        </span>
        <ChevronDown size={15} aria-hidden="true" />
      </summary>
      <fieldset>
        <legend className="sr-only">{label}</legend>
        {options.map((option) => (
          <label key={option}>
            <input
              type="checkbox"
              name={name}
              form="inventory-search"
              value={option}
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>
    </details>
  );
}
