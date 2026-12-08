import { getContent } from "@/content/server";
import { ButtonLink } from "@/components/ui";
export default async function NotFound() {
  const c = await getContent();

  return (
    <section className="empty-page section">
      <p className="eyebrow">
        {c("not-found.f06a76e1d4b", "A DIFFERENT ROAD AWAITS")}
      </p>
      <h1>
        {c("not-found.fc65add6365", "This one’s")}
        <br />
        {c("not-found.f59e91dd771", "off the map.")}
      </h1>
      <p>
        {c(
          "not-found.f78987fdd64",
          "This page may have moved, or the vehicle may no longer be listed. Let’s find your next drive.",
        )}
      </p>
      <ButtonLink href={c("not-found.f90930e774c", "/inventory")}>
        {c("not-found.f3c1c6fd225", "Explore inventory")}
      </ButtonLink>
    </section>
  );
}
