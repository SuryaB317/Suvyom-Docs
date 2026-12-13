
import { DocPage } from '../../../models/doc-page.model';
import { DocExample } from '../../../models/doc-example.model';

const countries = [
  { label: 'India', value: 'IN', description: 'South Asia' },
  { label: 'Japan', value: 'JP', description: 'East Asia' },
  { label: 'Singapore', value: 'SG', description: 'Southeast Asia' },
  { label: 'Germany', value: 'DE', description: 'Central Europe' },
  { label: 'France', value: 'FR', description: 'Western Europe' },
  { label: 'Australia', value: 'AU', description: 'Oceania' },
];

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description:
    'Bind an options list to AutoComplete and use ngModel to track the selected value.',
  preview: {
    type: 'autocomplete',
    props: {
      label: 'Select a country',
      placeholder: 'Search countries...',
    },
    options: countries,
    showSelectedValue: true,
    selectedValueLabel: 'Selected country code',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'basic-usage',
          label: 'Basic usage',
          files: [
            {
              fileName: 'autocomplete-basic-preview.html',
              language: 'html',
              code: `<suv-autocomplete
  label="Select a country"
  [options]="countries"
  [(ngModel)]="selectedCountry"
  placeholder="Search countries..."
/>

@if (selectedCountry) {
  <p>Selected country code: {{ selectedCountry }}</p>
}`,
            },
            {
              fileName: 'autocomplete-basic-preview.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomAutocomplete,
  SuvyomAutocompleteOption,
} from 'suvyom';

@Component({
  selector: 'app-autocomplete-basic',
  standalone: true,
  imports: [SuvyomAutocomplete, FormsModule],
  templateUrl: './autocomplete-basic-preview.html',
})
export class AutocompleteBasicPreview {
  selectedCountry: string | null = null;

  countries: SuvyomAutocompleteOption[] = [
    { label: 'India', value: 'IN', description: 'South Asia' },
    { label: 'Japan', value: 'JP', description: 'East Asia' },
    { label: 'Singapore', value: 'SG', description: 'Southeast Asia' },
    { label: 'Germany', value: 'DE', description: 'Central Europe' },
    { label: 'France', value: 'FR', description: 'Western Europe' },
    { label: 'Australia', value: 'AU', description: 'Oceania' },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const helperTextExample: DocExample = {
  id: 'helper-text',
  title: 'Helper Text',
  description:
    'Show a short instruction below the input to guide users.',
  preview: {
    type: 'autocomplete',
    props: {
      label: 'Country',
      placeholder: 'Search countries...',
      helperText: 'Start typing to see available countries.',
    },
    options: countries,
    showSelectedValue: true,
    selectedValueLabel: 'Selected country code',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'helper',
          label: 'Helper text',
          files: [
            {
              fileName: 'autocomplete-helper.html',
              language: 'html',
              code: `<suv-autocomplete
  label="Country"
  [options]="countries"
  [(ngModel)]="selectedCountry"
  placeholder="Search countries..."
  helperText="Start typing to see available countries."
/>

@if (selectedCountry) {
  <p>Selected country code: {{ selectedCountry }}</p>
}`,
            },
            {
              fileName: 'autocomplete-helper.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomAutocomplete,
  SuvyomAutocompleteOption,
} from 'suvyom';

@Component({
  selector: 'app-autocomplete-helper',
  standalone: true,
  imports: [SuvyomAutocomplete, FormsModule],
  templateUrl: './autocomplete-helper.html',
})
export class AutocompleteHelper {
  selectedCountry: string | null = null;

  countries: SuvyomAutocompleteOption[] = [
    { label: 'India', value: 'IN', description: 'South Asia' },
    { label: 'Japan', value: 'JP', description: 'East Asia' },
    { label: 'Singapore', value: 'SG', description: 'Southeast Asia' },
    { label: 'Germany', value: 'DE', description: 'Central Europe' },
    { label: 'France', value: 'FR', description: 'Western Europe' },
    { label: 'Australia', value: 'AU', description: 'Oceania' },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const minLengthExample: DocExample = {
  id: 'min-length',
  title: 'Minimum Search Length',
  description:
    'Set the minimum number of characters required before suggestions are displayed.',
  preview: {
    type: 'autocomplete',
    props: {
      label: 'Search countries',
      placeholder: 'Type at least 2 characters...',
      minLength: 2,
      helperText: 'Enter at least two characters to see suggestions.',
    },
    options: countries,
    showSelectedValue: true,
    selectedValueLabel: 'Selected country code',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'min-length',
          label: 'Minimum length',
          files: [
            {
              fileName: 'autocomplete-min-length.html',
              language: 'html',
              code: `<suv-autocomplete
  label="Search countries"
  [options]="countries"
  [(ngModel)]="selectedCountry"
  placeholder="Type at least 2 characters..."
  [minLength]="2"
  helperText="Enter at least two characters to see suggestions."
/>

@if (selectedCountry) {
  <p>Selected country code: {{ selectedCountry }}</p>
}`,
            },
            {
              fileName: 'autocomplete-min-length.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomAutocomplete,
  SuvyomAutocompleteOption,
} from 'suvyom';

@Component({
  selector: 'app-autocomplete-min-length',
  standalone: true,
  imports: [SuvyomAutocomplete, FormsModule],
  templateUrl: './autocomplete-min-length.html',
})
export class AutocompleteMinLength {
  selectedCountry: string | null = null;

  countries: SuvyomAutocompleteOption[] = [
    { label: 'India', value: 'IN', description: 'South Asia' },
    { label: 'Japan', value: 'JP', description: 'East Asia' },
    { label: 'Singapore', value: 'SG', description: 'Southeast Asia' },
    { label: 'Germany', value: 'DE', description: 'Central Europe' },
    { label: 'France', value: 'FR', description: 'Western Europe' },
    { label: 'Australia', value: 'AU', description: 'Oceania' },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const invalidExample: DocExample = {
  id: 'invalid',
  title: 'Invalid State',
  description:
    'Use the invalid state and error message to communicate validation feedback.',
  preview: {
    type: 'autocomplete',
    props: {
      label: 'Country',
      placeholder: 'Select a country...',
      invalid: true,
      errorMessage: 'Please select a valid country.',
    },
    options: countries,
    showSelectedValue: true,
    selectedValueLabel: 'Selected country code',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'invalid',
          label: 'Invalid state',
          files: [
            {
              fileName: 'autocomplete-invalid.html',
              language: 'html',
              code: `<suv-autocomplete
  label="Country"
  [options]="countries"
  [(ngModel)]="selectedCountry"
  placeholder="Select a country..."
  [invalid]="true"
  errorMessage="Please select a valid country."
/>

@if (selectedCountry) {
  <p>Selected country code: {{ selectedCountry }}</p>
}`,
            },
            {
              fileName: 'autocomplete-invalid.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomAutocomplete,
  SuvyomAutocompleteOption,
} from 'suvyom';

@Component({
  selector: 'app-autocomplete-invalid',
  standalone: true,
  imports: [SuvyomAutocomplete, FormsModule],
  templateUrl: './autocomplete-invalid.html',
})
export class AutocompleteInvalid {
  selectedCountry: string | null = null;

  countries: SuvyomAutocompleteOption[] = [
    { label: 'India', value: 'IN', description: 'South Asia' },
    { label: 'Japan', value: 'JP', description: 'East Asia' },
    { label: 'Singapore', value: 'SG', description: 'Southeast Asia' },
    { label: 'Germany', value: 'DE', description: 'Central Europe' },
    { label: 'France', value: 'FR', description: 'Western Europe' },
    { label: 'Australia', value: 'AU', description: 'Oceania' },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

export const AUTOCOMPLETE_DOCS: DocPage = {
  title: 'AutoComplete',
  description:
    'An input with a filtered suggestion panel. Users can search options by their label or description and select a matching value.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { FormsModule } from '@angular/forms';
import { SuvyomAutocomplete, SuvyomAutocompleteOption} from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'basic',
      title: 'Basic',
      type: 'examples',
      examples: [
        basicExample,
        helperTextExample,
        minLengthExample,
        invalidExample,
      ],
    },
    {
      id: 'api',
      title: 'API Reference',
      type: 'api',
      api: [
        {
          type: 'input',
          items: [
            { name: 'options', type: 'SuvyomAutocompleteOption[]', description: 'Options displayed in the suggestion panel.', required: true },
            { name: 'label', type: 'string', description: 'Label displayed above the input.' },
            { name: 'placeholder', type: 'string', description: 'Placeholder displayed when no value is entered.' },
            { name: 'size', type: "'sm' | 'md' | 'lg'", description: 'Controls the input size.', defaultValue: "'md'" },
            { name: 'disabled', type: 'boolean', description: 'Disables user interaction.', defaultValue: 'false' },
            { name: 'required', type: 'boolean', description: 'Marks the field as required.', defaultValue: 'false' },
            { name: 'invalid', type: 'boolean', description: 'Displays the invalid state.', defaultValue: 'false' },
            { name: 'loading', type: 'boolean', description: 'Displays the loading state.', defaultValue: 'false' },
            { name: 'showClear', type: 'boolean', description: 'Displays a control to clear the selected value.', defaultValue: 'false' },
            { name: 'minLength', type: 'number', description: 'Minimum number of characters before filtering.', defaultValue: '1' },
            { name: 'maxResults', type: 'number', description: 'Maximum number of suggestions displayed.' },
            { name: 'inputId', type: 'string', description: 'ID assigned to the input element.' },
            { name: 'name', type: 'string', description: 'Name assigned to the input control.' },
            { name: 'helperText', type: 'string', description: 'Helper text displayed below the input.' },
            { name: 'errorMessage', type: 'string', description: 'Validation message displayed for an invalid field.' },
            { name: 'emptyMessage', type: 'string', description: 'Message displayed when no options match.' },
            { name: 'ariaLabel', type: 'string', description: 'Accessible label for the input.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'valueChange', type: 'EventEmitter<string | number | null>', description: 'Emits when the selected value changes.' },
            { name: 'selected', type: 'EventEmitter<SuvyomAutocompleteOption>', description: 'Emits the selected option.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'SuvyomAutocompleteOption', type: 'interface', description: 'Option shape: label, value, optional description and disabled properties.' },
          ],
        },
      ],
    },

{
  id: 'accessibility',
  title: 'Accessibility',
  type: 'accessibility',
  content: `
### Screen Reader

AutoComplete includes ARIA attributes to communicate its role, state and available suggestions to assistive technologies.

- **Combobox role:** The input uses the \`combobox\` role.
- **Autocomplete:** The input uses \`aria-autocomplete="list"\` to identify its suggestion behavior.
- **Expanded state:** \`aria-expanded\` communicates whether the suggestion panel is open.
- **Popup relationship:** \`aria-controls\` associates the input with the suggestions list.
- **Active option:** \`aria-activedescendant\` identifies the currently highlighted suggestion.
- **Listbox:** The suggestions container uses the \`listbox\` role.
- **Options:** Each suggestion uses the \`option\` role.
- **Selection state:** \`aria-selected\` communicates whether an option is selected.
- **Disabled options:** \`aria-disabled\` identifies options that cannot be selected.
- **Invalid state:** \`aria-invalid\` communicates the input's validation state.
- **Loading status:** Loading indicators use the \`status\` role.

Provide an accessible name using a visible \`label\` or the \`ariaLabel\` input.

Example:

\`\`\`html
<suv-autocomplete
  label="Country"
  inputId="country"
  [options]="countries"
  placeholder="Select a country..."
/>

<suv-autocomplete
  ariaLabel="Search cities"
  [options]="cities"
  placeholder="Search cities..."
/>
\`\`\`

### Keyboard Support

| Key | Function |
| --- | --- |
| **Arrow Down** | Opens the suggestion panel and highlights the next option. |
| **Arrow Up** | Highlights the previous option. |
| **Enter** | Selects the highlighted option and closes the panel. |
| **Escape** | Closes the suggestion panel and clears the active highlight. |
| **Tab** | Closes the suggestion panel and allows normal focus navigation. |

### Accessibility Recommendations

- Provide a meaningful label for every autocomplete input.
- Use \`ariaLabel\` when a visible label is not provided.
- Use descriptive option labels to help users identify suggestions.
- Provide meaningful helper text when additional instructions are necessary.
- Use the invalid state and error message to communicate validation feedback.
- Avoid relying exclusively on color to communicate validation states.
- Ensure suggestion options have clear and understandable labels.
`,
},

  ],
};
