
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A simple toggle switch with two-way binding.',
  preview: {
    type: 'toggle-switch',
    props: {
      label: 'Enable notifications',
    },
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
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Enable notifications"
  [(ngModel)]="notificationsEnabled"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const sizesExample: DocExample = {
  id: 'sizes',
  title: 'Sizes',
  description: 'Choose between small, medium and large toggle switches.',
  preview: {
    type: 'toggle-switch',
    props: {
      label: 'Large switch',
      size: 'lg',
    },
  },
  variants: [
    {
      id: 'sm',
      label: 'Small',
      codeGroups: [
        {
          id: 'small',
          label: 'Small',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Small switch"
  size="sm"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'md',
      label: 'Medium',
      codeGroups: [
        {
          id: 'medium',
          label: 'Medium',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Medium switch"
  size="md"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'lg',
      label: 'Large',
      codeGroups: [
        {
          id: 'large',
          label: 'Large',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Large switch"
  size="lg"
/>`,
            },
          ],
        },
      ],
    },
  ],
  defaultVariant: 'md',
};

const descriptionExample: DocExample = {
  id: 'description',
  title: 'Description',
  description: 'Provide additional information alongside the switch label.',
  preview: {
    type: 'toggle-switch',
    props: {
      label: 'Email updates',
      description: 'Receive product announcements and updates.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'description',
          label: 'Description',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Email updates"
  description="Receive product announcements and updates."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const stateLabelsExample: DocExample = {
  id: 'state-labels',
  title: 'State Labels',
  description: 'Customize the text displayed for the enabled and disabled states.',
  preview: {
    type: 'toggle-switch',
    props: {
      label: 'Dark mode',
      onLabel: 'Enabled',
      offLabel: 'Disabled',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'state-labels',
          label: 'State labels',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Dark mode"
  onLabel="Enabled"
  offLabel="Disabled"
  [(ngModel)]="darkMode"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled',
  description: 'Prevent interaction with the toggle switch.',
  preview: {
    type: 'toggle-switch',
    props: {
      label: 'Unavailable option',
      disabled: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Unavailable option"
  [disabled]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const readonlyExample: DocExample = {
  id: 'readonly',
  title: 'Readonly',
  description: 'Display the current state without allowing users to change it.',
  preview: {
    type: 'toggle-switch',
    props: {
      label: 'Account verified',
      readonly: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'readonly',
          label: 'Readonly',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Account verified"
  [checked]="true"
  [readonly]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const requiredExample: DocExample = {
  id: 'required',
  title: 'Required',
  description: 'Mark the toggle switch as required.',
  preview: {
    type: 'toggle-switch',
    props: {
      label: 'Accept terms and conditions',
      required: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'required',
          label: 'Required',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Accept terms and conditions"
  [required]="true"
  [(ngModel)]="termsAccepted"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const invalidExample: DocExample = {
  id: 'invalid',
  title: 'Invalid',
  description: 'Apply the invalid visual state to indicate an issue.',
  preview: {
    type: 'toggle-switch',
    props: {
      label: 'Enable security settings',
      invalid: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'invalid',
          label: 'Invalid',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  label="Enable security settings"
  [invalid]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const customAccessibilityExample: DocExample = {
  id: 'accessibility',
  title: 'Accessible Name',
  description: 'Provide an accessible name when a visible label is not used.',
  preview: {
    type: 'toggle-switch',
    props: {
      ariaLabel: 'Enable location services',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'accessibility',
          label: 'Accessible name',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-toggle-switch
  ariaLabel="Enable location services"
  [(ngModel)]="locationEnabled"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const TOGGLE_SWITCH_DOCS: DocPage = {
  title: 'Toggle Switch',
  description:
    'A switch component for toggling between enabled and disabled states, with support for forms, custom labels, sizes and accessibility.',

  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { FormsModule } from '@angular/forms';
import { SuvyomToggleSwitch } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        sizesExample,
        descriptionExample,
        stateLabelsExample,
        disabledExample,
        readonlyExample,
        requiredExample,
        invalidExample,
        customAccessibilityExample,
      ],
    },
    {
      id: 'api',
      title: 'API Reference',
      type: 'api',
      api: [
        {
          type: 'model',
          items: [
            {
              name: 'checked',
              type: 'model<boolean>',
              defaultValue: 'false',
              description: 'Controls the checked state and supports two-way binding.',
            },
          ],
        },
        {
          type: 'input',
          items: [
            {
              name: 'size',
              type: "'sm' | 'md' | 'lg'",
              defaultValue: "'md'",
              description: 'Controls the size of the toggle switch.',
            },
            {
              name: 'label',
              type: 'string',
              defaultValue: "''",
              description: 'Visible label displayed alongside the switch.',
            },
            {
              name: 'description',
              type: 'string',
              defaultValue: "''",
              description: 'Additional descriptive text displayed below the label.',
            },
            {
              name: 'onLabel',
              type: 'string',
              defaultValue: "'On'",
              description: 'Text displayed when the switch is checked.',
            },
            {
              name: 'offLabel',
              type: 'string',
              defaultValue: "'Off'",
              description: 'Text displayed when the switch is unchecked.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables user interaction with the switch.',
            },
            {
              name: 'readonly',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Prevents changing the checked state while keeping the switch focusable.',
            },
            {
              name: 'required',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Marks the switch as required and sets its accessible required state.',
            },
            {
              name: 'invalid',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Applies the invalid visual state and accessible invalid state.',
            },
            {
              name: 'inputId',
              type: 'string',
              defaultValue: 'Generated ID',
              description: 'ID assigned to the switch control and used by its associated label.',
            },
            {
              name: 'name',
              type: 'string',
              defaultValue: "''",
              description: 'Name attribute assigned to the switch button.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "''",
              description: 'Accessible name used when a visible label is not provided.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'changed',
              type: 'output<boolean>',
              description: 'Emits the new checked state when the switch is toggled.',
            },
            {
              name: 'focusedChange',
              type: 'output<boolean>',
              description: 'Emits true when focused and false when blurred.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'ControlValueAccessor',
              type: 'Angular Forms',
              description: 'Supports reactive forms and template-driven forms through Angular form directives.',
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
- **Switch semantics:** The control uses \`role="switch"\` and exposes its current state through \`aria-checked\`.
- **Accessible name:** Use the visible \`label\` or provide an \`ariaLabel\` when no visible label is available.
- **Description:** Use the \`description\` input to display additional information alongside the label.
- **Required state:** The \`required\` input exposes the required state through \`aria-required\`.
- **Invalid state:** The \`invalid\` input exposes the invalid state through \`aria-invalid\`.
- **Disabled state:** The \`disabled\` input disables the native button and prevents interaction.
- **Readonly state:** The \`readonly\` input prevents toggling and exposes \`aria-disabled="true"\` while keeping the control focusable.
- **Keyboard interaction:** The native button supports keyboard activation and focus using standard button behavior.
- **Focus indication:** A visible focus indicator is provided for keyboard navigation.
- **Forms:** The component implements \`ControlValueAccessor\`, allowing it to work with Angular template-driven and reactive forms.
      `,
    },
  ],
};
