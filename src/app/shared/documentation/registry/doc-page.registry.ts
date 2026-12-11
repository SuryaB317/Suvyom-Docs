import { DocPage } from '../models/doc-page.model';

const DOC_PAGE_LOADERS: Record<string, () => Promise<DocPage>> = {
  autocomplete: async () => {
    const module = await import('./component-docs/autocomplete/autocomplete.docs');
    return module.AUTOCOMPLETE_DOCS;
  },
};

export function loadDocPage(
  slug: string,
): Promise<DocPage | undefined> {
  const loader = DOC_PAGE_LOADERS[slug];

  return loader ? loader() : Promise.resolve(undefined);
}

export function hasDocPage(slug: string): boolean {
  return slug in DOC_PAGE_LOADERS;
}
