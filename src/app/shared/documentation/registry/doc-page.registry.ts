
import { DocPage } from '../models/doc-page.model';
import { PASSWORD_DOCS } from './component-docs/password.docs';
import { RADIO_GROUP_DOCS } from './component-docs/radio-group.docs';

const DOC_PAGE_LOADERS: Record<string, () => Promise<DocPage>> = {
  autocomplete: async () => {
    const module = await import('./component-docs/autocomplete/autocomplete.docs');
    return module.AUTOCOMPLETE_DOCS;
  },

  'cascade-select': async () => {
    const module = await import('./component-docs/cascade-select.docs');
    return module.CASCADE_SELECT_DOCS;
  },
  checkbox: async () => {
  const module = await import('./component-docs/checkbox.docs');
  return module.CHECKBOX_DOCS;
},
'color-picker': async () => {
  const module = await import('./component-docs/color-picker.docs');
  return module.COLOR_PICKER_DOCS;
},
'date-picker': async () => {
  const module = await import('./component-docs/date-picker.docs');
  return module.DATE_PICKER_DOCS;
},
'file-upload': async () => {
  const module = await import('./component-docs/file-upload.docs');
  return module.FILE_UPLOAD_DOCS;
},
'form-field': async () => {
  const module = await import('./component-docs/form-field.docs');
  return module.FORM_FIELD_DOCS;
},
'input': async () => {
  const module = await import('./component-docs/input.docs');
  return module.INPUT_DOCS;
},
'input-number': async () => {
  const module = await import('./component-docs/input-number.docs');
  return module.INPUT_NUMBER_DOCS;
},
'input-otp': async () => {
  const module = await import('./component-docs/input-otp.docs');
  return module.INPUT_OTP_DOCS;
},
'input-tags': async () => {
  const module = await import('./component-docs/input-tags.docs');
  return module.INPUT_TAGS_DOCS;
},
'multi-select': () => import('./component-docs/multi-select.docs')
  .then(m => m.MULTI_SELECT_DOCS),

  'password': () => import('./component-docs/password.docs')
  .then(m => m.PASSWORD_DOCS),

  'radio': () => import('./component-docs/radio.docs')
  .then(m => m.RADIO_DOCS),

  'rating': () => import('./component-docs/rating.docs')
  .then((m) => m.RATING_DOCS),

  select: () =>
  import('./component-docs/select.docs').then((m) => m.SELECT_DOCS),

  slider: () =>
  import('./component-docs/slider.doc').then(m => m.SLIDER_DOCS),
  textarea: () =>
  import('./component-docs/textarea.doc').then(
    (m) => m.TEXTAREA_DOCS,
  ),
  'toggle-switch': () =>
    import('./component-docs/toggle-switch.doc').then(
      (m) => m.TOGGLE_SWITCH_DOCS,
    ),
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
