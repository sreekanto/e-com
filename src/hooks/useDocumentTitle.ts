import { useEffect } from "react";

/** Sets the browser tab title. Pass undefined while the name is still loading. */
export function useDocumentTitle(title: string | undefined) {
  useEffect(() => {
    if (title) document.title = `${title} | e-com`;
  }, [title]);
}
