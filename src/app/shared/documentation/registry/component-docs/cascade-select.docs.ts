import { DocExample, DocPage } from "../../models";


const locations = [
  {
    label: 'Asia',
    value: 'asia',
    children: [
      {
        label: 'India',
        value: 'india',
        children: [
          { label: 'Tamil Nadu', value: 'tamil-nadu' },
          { label: 'Karnataka', value: 'karnataka' },
          { label: 'Kerala', value: 'kerala' },
        ],
      },
      {
        label: 'Japan',
        value: 'japan',
        children: [
          { label: 'Tokyo', value: 'tokyo' },
          { label: 'Osaka', value: 'osaka' },
        ],
      },
    ],
  },
  {
    label: 'Europe',
    value: 'europe',
    children: [
      {
        label: 'Germany',
        value: 'germany',
        children: [
          { label: 'Berlin', value: 'berlin' },
          { label: 'Munich', value: 'munich' },
        ],
      },
      {
        label: 'France',
        value: 'france',
        children: [
          { label: 'Paris', value: 'paris' },
          { label: 'Lyon', value: 'lyon' },
        ],
      },
    ],
  },
];

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description:
    'Bind a hierarchical options list to Cascade Select and use ngModel to track the selected value.',
  preview: {
    type: 'cascade-select',
    props: {
      label: 'Select a location',
      placeholder: 'Choose a location...',
    },
    options: locations,
    showSelectedValue: true,
    selectedValueLabel: 'Selected location',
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
              fileName: 'cascade-select-basic.html',
              language: 'html',
              code: `<suv-cascade-select
  label="Select a location"
  [options]="locations"
  [(ngModel)]="selectedLocation"
  placeholder="Choose a location..."
/>

@if (selectedLocation) {
  <p>Selected location: {{ selectedLocation }}</p>
}`,
            },
            {
              fileName: 'cascade-select-basic.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomCascadeSelect,
  SuvyomCascadeOption,
} from 'suvyom';

@Component({
  selector: 'app-cascade-select-basic',
  standalone: true,
  imports: [SuvyomCascadeSelect, FormsModule],
  templateUrl: './cascade-select-basic.html',
})
export class CascadeSelectBasic {
  selectedLocation: string | null = null;

  locations: SuvyomCascadeOption[] = [
    {
      label: 'Asia',
      value: 'asia',
      children: [
        {
          label: 'India',
          value: 'india',
          children: [
            { label: 'Tamil Nadu', value: 'tamil-nadu' },
            { label: 'Karnataka', value: 'karnataka' },
          ],
        },
        {
          label: 'Japan',
          value: 'japan',
          children: [
            { label: 'Tokyo', value: 'tokyo' },
            { label: 'Osaka', value: 'osaka' },
          ],
        },
      ],
    },
    {
      label: 'Europe',
      value: 'europe',
      children: [
        {
          label: 'Germany',
          value: 'germany',
          children: [
            { label: 'Berlin', value: 'berlin' },
            { label: 'Munich', value: 'munich' },
          ],
        },
      ],
    },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const nestedOptionsExample: DocExample = {
  id: 'nested-options',
  title: 'Nested Options',
  description:
    'Organize options into multiple levels to represent hierarchical data such as regions, countries and states.',
  preview: {
    type: 'cascade-select',
    props: {
      label: 'Choose a region',
      placeholder: 'Select a region...',
    },
    options: locations,
    showSelectedValue: true,
    selectedValueLabel: 'Selected value',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'nested-options',
          label: 'Nested options',
          files: [
            {
              fileName: 'cascade-select-nested.html',
              language: 'html',
              code: `<suv-cascade-select
  label="Choose a region"
  [options]="regions"
  [(ngModel)]="selectedRegion"
  placeholder="Select a region..."
/>`,
            },
            {
              fileName: 'cascade-select-nested.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomCascadeSelect,
  SuvyomCascadeOption,
} from 'suvyom';

@Component({
  selector: 'app-cascade-select-nested',
  standalone: true,
  imports: [SuvyomCascadeSelect, FormsModule],
  templateUrl: './cascade-select-nested.html',
})
export class CascadeSelectNested {
  selectedRegion: string | null = null;

  regions: SuvyomCascadeOption[] = [
    {
      label: 'Asia',
      value: 'asia',
      children: [
        {
          label: 'India',
          value: 'india',
          children: [
            { label: 'Tamil Nadu', value: 'tamil-nadu' },
            { label: 'Karnataka', value: 'karnataka' },
          ],
        },
        {
          label: 'Japan',
          value: 'japan',
          children: [
            { label: 'Tokyo', value: 'tokyo' },
            { label: 'Osaka', value: 'osaka' },
          ],
        },
      ],
    },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const customPropertiesExample: DocExample = {
  id: 'custom-properties',
  title: 'Custom Option Properties',
  description:
    'Use optionLabel, optionValue and optionChildren to map your own property names to the component option structure.',
  preview: {
    type: 'cascade-select',
    props: {
      label: 'Select a department',
      placeholder: 'Choose a department...',
      optionLabel: 'name',
      optionValue: 'id',
      optionChildren: 'departments',
    },
    options: [
      {
        name: 'Engineering',
        id: 'engineering',
        departments: [
          {
            name: 'Frontend',
            id: 'frontend',
            departments: [
              { name: 'Angular', id: 'angular' },
              { name: 'React', id: 'react' },
            ],
          },
          {
            name: 'Backend',
            id: 'backend',
            departments: [
              { name: 'Node.js', id: 'node' },
              { name: 'Java', id: 'java' },
            ],
          },
        ],
      },
      {
        name: 'Design',
        id: 'design',
        departments: [
          {
            name: 'Product Design',
            id: 'product-design',
            departments: [
              { name: 'UX', id: 'ux' },
              { name: 'UI', id: 'ui' },
            ],
          },
        ],
      },
    ],
    showSelectedValue: true,
    selectedValueLabel: 'Selected department ID',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'custom-properties',
          label: 'Custom properties',
          files: [
            {
              fileName: 'cascade-select-custom.html',
              language: 'html',
              code: `<suv-cascade-select
  label="Select a department"
  [options]="departments"
  [(ngModel)]="selectedDepartment"
  optionLabel="name"
  optionValue="id"
  optionChildren="departments"
  placeholder="Choose a department..."
/>`,
            },
            {
              fileName: 'cascade-select-custom.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomCascadeSelect,
  SuvyomCascadeOption,
} from 'suvyom';

@Component({
  selector: 'app-cascade-select-custom',
  standalone: true,
  imports: [SuvyomCascadeSelect, FormsModule],
  templateUrl: './cascade-select-custom.html',
})
export class CascadeSelectCustom {
  selectedDepartment: string | null = null;

  departments: SuvyomCascadeOption[] = [
    {
      name: 'Engineering',
      id: 'engineering',
      departments: [
        {
          name: 'Frontend',
          id: 'frontend',
          departments: [
            { name: 'Angular', id: 'angular' },
            { name: 'React', id: 'react' },
          ],
        },
        {
          name: 'Backend',
          id: 'backend',
          departments: [
            { name: 'Node.js', id: 'node' },
            { name: 'Java', id: 'java' },
          ],
        },
      ],
    },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const floatLabelExample: DocExample = {
  id: 'float-label',
  title: 'Float Label',
  description:
    'Use floatLabel to control how the field label is displayed.',
  preview: {
    type: 'cascade-select',
    props: {
      label: 'Location',
      placeholder: 'Choose a location...',
      floatLabel: 'over',
    },
    options: locations,
    showSelectedValue: true,
    selectedValueLabel: 'Selected location',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'float-label',
          label: 'Float label',
          files: [
            {
              fileName: 'cascade-select-float-label.html',
              language: 'html',
              code: `<suv-cascade-select
  label="Location"
  [options]="locations"
  [(ngModel)]="selectedLocation"
  placeholder="Choose a location..."
  floatLabel="over"
/>`,
            },
            {
              fileName: 'cascade-select-float-label.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomCascadeSelect,
  SuvyomCascadeOption,
} from 'suvyom';

@Component({
  selector: 'app-cascade-select-float-label',
  standalone: true,
  imports: [SuvyomCascadeSelect, FormsModule],
  templateUrl: './cascade-select-float-label.html',
})
export class CascadeSelectFloatLabel {
  selectedLocation: string | null = null;

  locations: SuvyomCascadeOption[] = [
    {
      label: 'Asia',
      value: 'asia',
      children: [
        {
          label: 'India',
          value: 'india',
          children: [
            { label: 'Tamil Nadu', value: 'tamil-nadu' },
            { label: 'Karnataka', value: 'karnataka' },
          ],
        },
      ],
    },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const filledVariantExample: DocExample = {
  id: 'filled-variant',
  title: 'Filled Variant',
  description:
    'Use the filled variant to display the Cascade Select with a filled background style.',
  preview: {
    type: 'cascade-select',
    props: {
      label: 'Select a location',
      placeholder: 'Choose a location...',
      variant: 'filled',
    },
    options: locations,
    showSelectedValue: true,
    selectedValueLabel: 'Selected location',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'filled-variant',
          label: 'Filled variant',
          files: [
            {
              fileName: 'cascade-select-filled.html',
              language: 'html',
              code: `<suv-cascade-select
  label="Select a location"
  [options]="locations"
  [(ngModel)]="selectedLocation"
  placeholder="Choose a location..."
  variant="filled"
/>`,
            },
            {
              fileName: 'cascade-select-filled.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomCascadeSelect,
  SuvyomCascadeOption,
} from 'suvyom';

@Component({
  selector: 'app-cascade-select-filled',
  standalone: true,
  imports: [SuvyomCascadeSelect, FormsModule],
  templateUrl: './cascade-select-filled.html',
})
export class CascadeSelectFilled {
  selectedLocation: string | null = null;

  locations: SuvyomCascadeOption[] = [
    {
      label: 'Asia',
      value: 'asia',
      children: [
        {
          label: 'India',
          value: 'india',
          children: [
            { label: 'Tamil Nadu', value: 'tamil-nadu' },
            { label: 'Karnataka', value: 'karnataka' },
          ],
        },
      ],
    },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled State',
  description:
    'Disable the component to prevent users from opening the options panel or changing the selected value.',
  preview: {
    type: 'cascade-select',
    props: {
      label: 'Location',
      placeholder: 'Choose a location...',
      disabled: true,
    },
    options: locations,
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled state',
          files: [
            {
              fileName: 'cascade-select-disabled.html',
              language: 'html',
              code: `<suv-cascade-select
  label="Location"
  [options]="locations"
  [(ngModel)]="selectedLocation"
  placeholder="Choose a location..."
  [disabled]="true"
/>`,
            },
            {
              fileName: 'cascade-select-disabled.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomCascadeSelect,
  SuvyomCascadeOption,
} from 'suvyom';

@Component({
  selector: 'app-cascade-select-disabled',
  standalone: true,
  imports: [SuvyomCascadeSelect, FormsModule],
  templateUrl: './cascade-select-disabled.html',
})
export class CascadeSelectDisabled {
  selectedLocation: string | null = null;

  locations: SuvyomCascadeOption[] = [
    {
      label: 'Asia',
      value: 'asia',
      children: [
        {
          label: 'India',
          value: 'india',
          children: [
            { label: 'Tamil Nadu', value: 'tamil-nadu' },
            { label: 'Karnataka', value: 'karnataka' },
          ],
        },
      ],
    },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const loadingExample: DocExample = {
  id: 'loading',
  title: 'Loading State',
  description:
    'Display the loading state while options are being prepared or loaded.',
  preview: {
    type: 'cascade-select',
    props: {
      label: 'Location',
      placeholder: 'Loading locations...',
      loading: true,
    },
    options: locations,
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'loading',
          label: 'Loading state',
          files: [
            {
              fileName: 'cascade-select-loading.html',
              language: 'html',
              code: `<suv-cascade-select
  label="Location"
  [options]="locations"
  [(ngModel)]="selectedLocation"
  placeholder="Loading locations..."
  [loading]="isLoading"
/>`,
            },
            {
              fileName: 'cascade-select-loading.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomCascadeSelect,
  SuvyomCascadeOption,
} from 'suvyom';

@Component({
  selector: 'app-cascade-select-loading',
  standalone: true,
  imports: [SuvyomCascadeSelect, FormsModule],
  templateUrl: './cascade-select-loading.html',
})
export class CascadeSelectLoading {
  selectedLocation: string | null = null;
  isLoading = true;

  locations: SuvyomCascadeOption[] = [
    {
      label: 'Asia',
      value: 'asia',
      children: [
        {
          label: 'India',
          value: 'india',
          children: [
            { label: 'Tamil Nadu', value: 'tamil-nadu' },
            { label: 'Karnataka', value: 'karnataka' },
          ],
        },
      ],
    },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

const clearSelectionExample: DocExample = {
  id: 'clear-selection',
  title: 'Clear Selection',
  description:
    'Enable the clear control to allow users to remove the current selection.',
  preview: {
    type: 'cascade-select',
    props: {
      label: 'Location',
      placeholder: 'Choose a location...',
      showClear: true,
    },
    options: locations,
    showSelectedValue: true,
    selectedValueLabel: 'Selected location',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'clear-selection',
          label: 'Clear selection',
          files: [
            {
              fileName: 'cascade-select-clear.html',
              language: 'html',
              code: `<suv-cascade-select
  label="Location"
  [options]="locations"
  [(ngModel)]="selectedLocation"
  placeholder="Choose a location..."
  [showClear]="true"
/>`,
            },
            {
              fileName: 'cascade-select-clear.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomCascadeSelect,
  SuvyomCascadeOption,
} from 'suvyom';

@Component({
  selector: 'app-cascade-select-clear',
  standalone: true,
  imports: [SuvyomCascadeSelect, FormsModule],
  templateUrl: './cascade-select-clear.html',
})
export class CascadeSelectClear {
  selectedLocation: string | null = 'tamil-nadu';

  locations: SuvyomCascadeOption[] = [
    {
      label: 'Asia',
      value: 'asia',
      children: [
        {
          label: 'India',
          value: 'india',
          children: [
            { label: 'Tamil Nadu', value: 'tamil-nadu' },
            { label: 'Karnataka', value: 'karnataka' },
          ],
        },
      ],
    },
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
  title: 'Helper Text and Invalid State',
  description:
    'Use helper text to provide additional guidance and an error message to communicate validation feedback.',
  preview: {
    type: 'cascade-select',
    props: {
      label: 'Location',
      placeholder: 'Choose a location...',
      helperText: 'Select a region, country and location.',
      invalid: true,
      errorMessage: 'Please select a valid location.',
    },
    options: locations,
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'helper-invalid',
          label: 'Helper text and invalid state',
          files: [
            {
              fileName: 'cascade-select-helper.html',
              language: 'html',
              code: `<suv-cascade-select
  label="Location"
  [options]="locations"
  [(ngModel)]="selectedLocation"
  placeholder="Choose a location..."
  helperText="Select a region, country and location."
  [invalid]="true"
  errorMessage="Please select a valid location."
/>`,
            },
            {
              fileName: 'cascade-select-helper.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomCascadeSelect,
  SuvyomCascadeOption,
} from 'suvyom';

@Component({
  selector: 'app-cascade-select-helper',
  standalone: true,
  imports: [SuvyomCascadeSelect, FormsModule],
  templateUrl: './cascade-select-helper.html',
})
export class CascadeSelectHelper {
  selectedLocation: string | null = null;

  locations: SuvyomCascadeOption[] = [
    {
      label: 'Asia',
      value: 'asia',
      children: [
        {
          label: 'India',
          value: 'india',
          children: [
            { label: 'Tamil Nadu', value: 'tamil-nadu' },
            { label: 'Karnataka', value: 'karnataka' },
          ],
        },
      ],
    },
  ];
}`,
            },
          ],
        },
      ],
    },
  ],
};

export const CASCADE_SELECT_DOCS: DocPage = {

  title: 'Cascade Select',
  description:
    'A hierarchical selection component that allows users to navigate through nested options and select a value from the available levels.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomCascadeSelect } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'basic',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        nestedOptionsExample,
        customPropertiesExample,
        floatLabelExample,
        filledVariantExample,
        disabledExample,
        loadingExample,
        clearSelectionExample,
        helperTextExample,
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
            {
              name: 'options',
              type: 'SuvyomCascadeOption[]',
              description: 'Hierarchical options displayed in the component.',
              required: true,
              defaultValue: '[]',
            },
            {
              name: 'optionLabel',
              type: 'string',
              description: 'Property name used to read an option label.',
              defaultValue: "'label'",
            },
            {
              name: 'optionValue',
              type: 'string',
              description: 'Property name used to read an option value.',
              defaultValue: "'value'",
            },
            {
              name: 'optionChildren',
              type: 'string',
              description: 'Property name used to read nested child options.',
              defaultValue: "'children'",
            },
            {
              name: 'placeholder',
              type: 'string',
              description: 'Placeholder displayed when no value is selected.',
              defaultValue: "'Select an option'",
            },
            {
              name: 'label',
              type: 'string',
              description: 'Label displayed for the component.',
              defaultValue: "''",
            },
            {
              name: 'floatLabel',
              type: 'SuvyomFloatLabel',
              description: 'Controls the label presentation style.',
              defaultValue: "'none'",
            },
            {
              name: 'size',
              type: "'sm' | 'md' | 'lg'",
              description: 'Controls the component size.',
              defaultValue: "'md'",
            },
            {
              name: 'variant',
              type: "'outlined' | 'filled'",
              description: 'Controls the visual variant.',
              defaultValue: "'outlined'",
            },
            {
              name: 'fluid',
              type: 'boolean',
              description: 'Makes the component take the available width.',
              defaultValue: 'false',
            },
            {
              name: 'disabled',
              type: 'boolean',
              description: 'Disables user interaction.',
              defaultValue: 'false',
            },
            {
              name: 'invalid',
              type: 'boolean',
              description: 'Displays the invalid state.',
              defaultValue: 'false',
            },
            {
              name: 'required',
              type: 'boolean',
              description: 'Marks the field as required.',
              defaultValue: 'false',
            },
            {
              name: 'loading',
              type: 'boolean',
              description: 'Displays the loading state and disables the trigger.',
              defaultValue: 'false',
            },
            {
              name: 'showClear',
              type: 'boolean',
              description: 'Displays a control to clear the selected value.',
              defaultValue: 'false',
            },
            {
              name: 'helperText',
              type: 'string',
              description: 'Helper text displayed below the component.',
              defaultValue: "''",
            },
            {
              name: 'errorMessage',
              type: 'string',
              description: 'Validation message displayed for an invalid field.',
              defaultValue: "''",
            },
            {
              name: 'emptyMessage',
              type: 'string',
              description: 'Message displayed when there are no options.',
              defaultValue: "'No options available'",
            },
            {
              name: 'inputId',
              type: 'string',
              description: 'ID used to associate the label with the component.',
              defaultValue: "'suvyom-cascade-select'",
            },
            {
              name: 'ariaLabel',
              type: 'string',
              description: 'Accessible label for the trigger.',
              defaultValue: "''",
            },
            {
              name: 'name',
              type: 'string',
              description: 'Name assigned to the form control.',
              defaultValue: "''",
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'valueChange',
              type: 'OutputEmitterRef<unknown>',
              description: 'Emits when the selected value changes.',
            },
            {
              name: 'opened',
              type: 'OutputEmitterRef<void>',
              description: 'Emits when the options panel opens.',
            },
            {
              name: 'closed',
              type: 'OutputEmitterRef<void>',
              description: 'Emits when the options panel closes.',
            },
            {
              name: 'cleared',
              type: 'OutputEmitterRef<void>',
              description: 'Emits when the selected value is cleared.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomCascadeOption',
              type: 'interface',
              description: 'An option record supporting configurable label, value and child properties.',
            },
            {
              name: 'SuvyomCascadeSelectSize',
              type: 'type',
              description: "Supported sizes: 'sm', 'md' and 'lg'.",
            },
            {
              name: 'SuvyomCascadeSelectVariant',
              type: 'type',
              description: "Supported variants: 'outlined' and 'filled'.",
            },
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

Cascade Select uses button and tree semantics to communicate its hierarchical options and selection state.

- **Trigger button:** The component trigger is a button with an accessible name derived from \`ariaLabel\`, \`label\` or \`placeholder\`.
- **Expanded state:** \`aria-expanded\` communicates whether the options panel is open.
- **Popup relationship:** \`aria-haspopup="tree"\` identifies the popup type, while \`aria-controls\` references the panel.
- **Tree:** The options panel uses the \`tree\` role.
- **Tree items:** Options use the \`treeitem\` role.
- **Hierarchy:** \`aria-level\` communicates the current option level.
- **Expanded state:** Group options expose \`aria-expanded\`.
- **Selection state:** \`aria-selected\` communicates the selected state.
- **Disabled options:** Disabled options use the native disabled attribute.
- **Invalid state:** \`aria-invalid\` communicates validation state.
- **Required state:** \`aria-required\` communicates whether a selection is required.
- **Error message:** The error message uses the \`alert\` role.

Associate a visible label with the component using \`inputId\`. When a visible label is not available, provide \`ariaLabel\`.

Example:

\`\`\`html
<suv-cascade-select
  label="Location"
  inputId="location"
  [options]="locations"
  [(ngModel)]="selectedLocation"
  placeholder="Choose a location..."
/>

<suv-cascade-select
  ariaLabel="Select a department"
  [options]="departments"
  [(ngModel)]="selectedDepartment"
/>
\`\`\`

### Keyboard Support

| Key | Function                                             |
| --- | --- |
| **Enter** | Opens the panel or selects the focused option. |
| **Space** | Opens the panel or selects the focused option. |
| **Arrow Down** | Opens the panel or moves focus to the next option. |
| **Arrow Up** | Moves focus to the previous option. |
| **Arrow Right** | Enters a nested option or selects a leaf option. |
| **Arrow Left** | Navigates back to the previous option level. |
| **Escape** | Closes the options panel. |
| **Tab** | Closes the options panel and allows normal focus navigation. |

### Accessibility Recommendations

- Provide a meaningful visible label or an appropriate \`ariaLabel\`.
- Use descriptive option labels that clearly communicate each hierarchy level.
- Keep nested option structures logical and predictable.
- Use the disabled state for options that cannot be selected.
- Provide helper text when users need additional instructions.
- Use the invalid state and error message to communicate validation feedback.
- Avoid relying exclusively on color to communicate validation states.
`,
    },
  ],
};
