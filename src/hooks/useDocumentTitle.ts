import { useEffect } from 'react';

const BRAND_SUFFIX = 'Mộc Hoa Atelier';

export function useDocumentTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND_SUFFIX}` : BRAND_SUFFIX;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }
  }, [title, description]);
}
