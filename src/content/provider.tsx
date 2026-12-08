"use client";
import { createContext, useContext, useMemo } from "react";
import { contentReader, type ContentValues } from "./values";
const ContentContext = createContext<ContentValues>({});
export function ContentProvider({
  values,
  children,
}: {
  values: ContentValues;
  children: React.ReactNode;
}) {
  return (
    <ContentContext.Provider value={values}>{children}</ContentContext.Provider>
  );
}
export function useContent() {
  const values = useContext(ContentContext);
  return useMemo(() => contentReader(values), [values]);
}
