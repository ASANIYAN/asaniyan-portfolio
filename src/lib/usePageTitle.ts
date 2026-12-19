import { useEffect } from "react";

const DEFAULT_TITLE = "Ayomide Asaniyan, software engineer in Lagos";

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Ayomide Asaniyan` : DEFAULT_TITLE;
  }, [title]);
}
