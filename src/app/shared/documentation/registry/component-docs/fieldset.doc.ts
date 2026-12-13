
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Fieldset',
  description: 'Group related content inside a fieldset with a legend.',
  preview: {
    type: 'fieldset',
    props: {
      legend: 'Personal Information',
      content: 'Enter your personal details in this section.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'basic-code',
          label: 'Basic usage',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset legend="Personal Information">
  Enter your personal details in this section.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
  ],
};

const subtitleExample: DocExample = {
  id: 'subtitle',
  title: 'Legend and Subtitle',
  description: 'Add supporting information below the fieldset legend.',
  preview: {
    type: 'fieldset',
    props: {
      legend: 'Account Settings',
      subtitle: 'Manage your account preferences',
      content: 'Configure the settings associated with your account.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'subtitle-code',
          label: 'Subtitle',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset
  legend="Account Settings"
  subtitle="Manage your account preferences"
>
  Configure the settings associated with your account.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
  ],
};

const iconExample: DocExample = {
  id: 'icon',
  title: 'With Icon',
  description: 'Display an icon alongside the legend.',
  preview: {
    type: 'fieldset',
    props: {
      legend: 'Security',
      content: 'Manage your security preferences here.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'icon-code',
          label: 'Icon',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset
  legend="Security"
  icon="shield-check"
>
  Manage your security preferences here.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
  ],
};

const toggleableExample: DocExample = {
  id: 'toggleable',
  title: 'Toggleable Fieldset',
  description: 'Allow users to expand and collapse the fieldset.',
  preview: {
    type: 'fieldset',
    props: {
      legend: 'Advanced Settings',
      toggleable: true,
      collapsed: false,
      content: 'These settings are available when the section is expanded.',
    },
  },
  variants: [
    {
      id: 'expanded',
      label: 'Expanded',
      codeGroups: [
        {
          id: 'expanded-code',
          label: 'Expanded',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset
  legend="Advanced Settings"
  toggleable
  [collapsed]="false"
>
  These settings are available when the section is expanded.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
    {
      id: 'collapsed',
      label: 'Collapsed',
      codeGroups: [
        {
          id: 'collapsed-code',
          label: 'Initially collapsed',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset
  legend="Advanced Settings"
  toggleable
  [collapsed]="true"
>
  These settings are available when the section is expanded.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
  ],
};

const paddingExample: DocExample = {
  id: 'padding',
  title: 'Padding',
  description: 'Choose the internal spacing of the fieldset.',
  preview: {
    type: 'fieldset',
    props: {
      legend: 'Medium Padding',
      padding: 'md',
      content: 'The fieldset content uses medium padding.',
    },
  },
  variants: [
    {
      id: 'none',
      label: 'None',
      codeGroups: [
        {
          id: 'none-code',
          label: 'No padding',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset legend="No Padding" padding="none">
  Fieldset content.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
    {
      id: 'sm',
      label: 'Small',
      codeGroups: [
        {
          id: 'sm-code',
          label: 'Small padding',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset legend="Small Padding" padding="sm">
  Fieldset content.
</suv-fieldset>`,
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
          id: 'lg-code',
          label: 'Large padding',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset legend="Large Padding" padding="lg">
  Fieldset content.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
  ],
};

const radiusExample: DocExample = {
  id: 'radius',
  title: 'Border Radius',
  description: 'Customize the fieldset corner radius.',
  preview: {
    type: 'fieldset',
    props: {
      legend: 'Rounded Fieldset',
      radius: 'lg',
      content: 'This fieldset uses a large corner radius.',
    },
  },
  variants: [
    {
      id: 'none',
      label: 'None',
      codeGroups: [
        {
          id: 'none-code',
          label: 'No radius',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset legend="Square Corners" radius="none">
  Fieldset content.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
    {
      id: 'sm',
      label: 'Small',
      codeGroups: [
        {
          id: 'sm-code',
          label: 'Small radius',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset legend="Small Radius" radius="sm">
  Fieldset content.
</suv-fieldset>`,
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
          id: 'lg-code',
          label: 'Large radius',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset legend="Large Radius" radius="lg">
  Fieldset content.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
  ],
};

const projectionExample: DocExample = {
  id: 'projection',
  title: 'Content Projection',
  description: 'Customize the legend, header, main content, and footer areas.',
  preview: {
    type: 'fieldset',
    props: {
      legend: 'Project Details',
      projectedLegend: 'Custom legend content',
      header: 'Project information',
      content: 'This is the main fieldset content.',
      footer: 'Last updated: Today',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'projection-code',
          label: 'Content projection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset legend="Project Details">
  <div suv-fieldset-legend>
    Custom legend content
  </div>

  <div suv-fieldset-header>
    Project information
  </div>

  <div>
    This is the main fieldset content.
  </div>

  <div suv-fieldset-footer>
    Last updated: Today
  </div>
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
  ],
};

const appearanceExample: DocExample = {
  id: 'appearance',
  title: 'Custom Border Color',
  description: 'Override the default fieldset border color.',
  preview: {
    type: 'fieldset',
    props: {
      legend: 'Custom Border',
      borderColor: '#6366f1',
      content: 'This fieldset uses a custom border color.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom color',
      codeGroups: [
        {
          id: 'border-code',
          label: 'Custom border color',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset
  legend="Custom Border"
  borderColor="#6366f1"
>
  This fieldset uses a custom border color.
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled Fieldset',
  description: 'Disable the fieldset and its form controls.',
  preview: {
    type: 'fieldset',
    props: {
      legend: 'Disabled Settings',
      disabled: true,
      content: 'The fieldset and its form controls are disabled.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Disabled',
      codeGroups: [
        {
          id: 'disabled-code',
          label: 'Disabled fieldset',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-fieldset legend="Disabled Settings" disabled>
  <input type="text" value="Disabled input" />
</suv-fieldset>`,
            },
          ],
        },
      ],
    },
  ],
};

export const FIELDSET_DOCS: DocPage = {
  title: 'Fieldset',
  description:
    'A semantic container for grouping related form controls and content, with optional legends, collapsible sections, and customizable appearance.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomFieldset } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        subtitleExample,
        iconExample,
        toggleableExample,
        paddingExample,
        radiusExample,
        projectionExample,
        appearanceExample,
        disabledExample,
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
              name: 'legend',
              type: 'string',
              defaultValue: "''",
              description: 'Text displayed in the fieldset legend.',
            },
            {
              name: 'subtitle',
              type: 'string',
              defaultValue: "''",
              description: 'Supporting text displayed alongside the legend.',
            },
            {
              name: 'icon',
              type: 'SuvyomIconName | null',
              defaultValue: 'null',
              description: 'Optional icon displayed beside the legend.',
            },
            {
              name: 'toggleable',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Enables expand and collapse behavior.',
            },
            {
              name: 'expandIcon',
              type: 'SuvyomIconName',
              defaultValue: "'chevron-down'",
              description: 'Icon displayed when the fieldset is collapsed.',
            },
            {
              name: 'collapseIcon',
              type: 'SuvyomIconName',
              defaultValue: "'chevron-up'",
              description: 'Icon displayed when the fieldset is expanded.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables the fieldset and its form controls.',
            },
            {
              name: 'padding',
              type: 'SuvyomFieldsetPadding',
              defaultValue: "'md'",
              description: 'Controls internal content spacing.',
            },
            {
              name: 'radius',
              type: 'SuvyomFieldsetRadius',
              defaultValue: "'md'",
              description: 'Controls the fieldset corner radius.',
            },
            {
              name: 'borderColor',
              type: 'string | null',
              defaultValue: 'null',
              description: 'Overrides the fieldset border color.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "''",
              description: 'Optional accessible label for the fieldset.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'collapsed',
              type: 'boolean',
              description: 'Two-way model controlling the collapsed state.',
            },
            {
              name: 'SuvyomFieldsetPadding',
              type: "'none' | 'sm' | 'md' | 'lg'",
              description: 'Available padding options.',
            },
            {
              name: 'SuvyomFieldsetRadius',
              type: "'none' | 'sm' | 'md' | 'lg'",
              description: 'Available border radius options.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'toggle',
              type: '() => void',
              description: 'Toggles the collapsed state when toggleable and enabled.',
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
- Uses the native \`fieldset\` and \`legend\` elements to group related controls.
- The toggle button exposes its expanded state through \`aria-expanded\`.
- The toggle button is disabled when the fieldset is disabled.
- Use descriptive legend text to explain the purpose of the grouped controls.
- Ensure projected content maintains logical heading order and accessible labels.
`,
    },
  ],
};
