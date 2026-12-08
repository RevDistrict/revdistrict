export type ContentValues = Record<string, string>;
export type ContentReader = (
  key: string,
  fallback: string,
  slots?: Array<string | number>,
) => string;
export const contentReader =
  (values: ContentValues): ContentReader =>
  (key, fallback, slots = []) =>
    (values[key] ?? fallback).replace(/\{(\d+)\}/g, (token, index) =>
      slots[Number(index)] === undefined ? token : String(slots[Number(index)]),
    );

export function safeContentUrl(value: string, media = false): boolean {
  if (/^\/(?!\/)/.test(value) && !/[\\\r\n]/.test(value)) return true;
  if (
    !media &&
    /^(#[\w-]+|tel:\+?[\d ()-]+|sms:\+?[\d ()-]+|mailto:[^\s<>]+@[^\s<>]+)$/.test(
      value,
    )
  )
    return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}
