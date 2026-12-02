import { useEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

export function SeoHead({ title, description, canonicalPath }: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    const ensureMeta = (name: string, property = false) => {
      const attrName = property ? 'property' : 'name';
      let el = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, name);
        document.head.appendChild(el);
      }
      return el;
    };

    ensureMeta('description').setAttribute('content', description);
    ensureMeta('og:title', true).setAttribute('content', title);
    ensureMeta('og:description', true).setAttribute('content', description);
    setMeta('meta[name="twitter:title"]', 'content', title);

    const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalPath) {
      const canonical = existingCanonical ?? document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', `https://www.trivoraconsulting.com${canonicalPath}`);
      if (!existingCanonical) {
        document.head.appendChild(canonical);
      }
    } else if (existingCanonical) {
      existingCanonical.remove();
    }
  }, [title, description, canonicalPath]);

  return null;
}
