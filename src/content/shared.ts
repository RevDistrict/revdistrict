import { site, navigation } from "@/lib/site";
import { films } from "@/lib/media";
import { driveModes } from "@/lib/vehicle";
import type { ContentReader } from "./values";
export function editableSite(c: ContentReader) {
  return {
    ...site,

    phone: c("settings.phone", site.phone),
    phoneHref: c("settings.phoneHref", site.phoneHref),
    smsHref: c("settings.smsHref", site.smsHref),
    email: c("settings.email", site.email),
    address: c("settings.address", site.address),
    city: c("settings.city", site.city),
    maps: c("settings.maps", site.maps),
    instagram: c("settings.instagram", site.instagram),
    youtube: c("settings.youtube", site.youtube),
  };
}
export function editableNavigation(c: ContentReader) {
  return navigation.map((item, i) => ({
    ...item,
    label: c(`navigation.label${i}`, item.label),
    href: c(`navigation.href${i}`, item.href),
  }));
}
export function editableFilms(c: ContentReader) {
  return Object.fromEntries(
    Object.entries(films).map(([key, film]) => [
      key,
      Object.fromEntries(
        Object.entries(film).map(([field, value]) => [
          field,
          field === "subtitle" ? value : c(`films.${key}_${field}`, value),
        ]),
      ),
    ]),
  ) as typeof films;
}
export function editableDriveModes(c: ContentReader) {
  return driveModes.map((item) => ({
    ...item,
    label: c(`drive-modes.${item.id}`, item.label),
  }));
}
