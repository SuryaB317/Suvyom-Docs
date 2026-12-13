
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Panel',
  description: 'A panel with a header and projected content.',
  preview: {
    type: 'panel',
    props: {
      header: 'Account Information',
      subtitle: 'Manage your account details',
      content: 'Update your profile information and account preferences here.',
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
              code: `<suv-panel
  header="Account Information"
  subtitle="Manage your account details"
>
  <p>Update your profile information and account preferences here.</p>
</suv-panel>`,
            },
          ],
        },
      ],
    },
  ],
};

const toggleableExample: DocExample = {
  id: 'toggleable',
  title: 'Toggleable Panel',
  description: 'Allow users to collapse and expand the panel body.',
  preview: {
    type: 'panel',
    props: {
      header: 'Notifications',
      subtitle: 'Manage notification preferences',
      toggleable: true,
      content: 'Choose how and when you want to receive notifications.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'toggleable-usage',
          label: 'Toggleable panel',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-panel
  header="Notifications"
  subtitle="Manage notification preferences"
  [toggleable]="true"
>
  <p>Choose how and when you want to receive notifications.</p>
</suv-panel>`,
            },
          ],
        },
        {
          id: 'initially-collapsed',
          label: 'Initially collapsed',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-panel
  header="Advanced Settings"
  [toggleable]="true"
  [collapsed]="true"
>
  <p>Advanced configuration options.</p>
</suv-panel>`,
            },
          ],
        },
      ],
    },
  ],
};

const appearanceExample: DocExample = {
  id: 'appearance',
  title: 'Panel Appearance',
  description: 'Customize borders, shadows, padding and corner radius.',
  preview: {
    type: 'panel',
    props: {
      header: 'Appearance Options',
      bordered: true,
      shadow: true,
      padding: 'lg',
      radius: 'lg',
      content: 'This panel uses a larger padding, rounded corners and a shadow.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'appearance-usage',
          label: 'Appearance options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-panel
  header="Appearance Options"
  [bordered]="true"
  [shadow]="true"
  padding="lg"
  radius="lg"
>
  <p>Customize the appearance of your panel.</p>
</suv-panel>`,
            },
          ],
        },
        {
          id: 'borderless',
          label: 'Borderless panel',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-panel
  header="Borderless Panel"
  [bordered]="false"
>
  <p>This panel does not display a border.</p>
</suv-panel>`,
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
  description: 'Choose the body padding that fits your content.',
  preview: {
    type: 'panel',
    props: {
      header: 'Large Padding',
      padding: 'lg',
      content: 'The panel body uses large padding.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'padding-usage',
          label: 'Padding options',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-panel header="No Padding" padding="none">
  <p>No body padding.</p>
</suv-panel>

<suv-panel header="Small Padding" padding="sm">
  <p>Small body padding.</p>
</suv-panel>

<suv-panel header="Medium Padding" padding="md">
  <p>Medium body padding.</p>
</suv-panel>

<suv-panel header="Large Padding" padding="lg">
  <p>Large body padding.</p>
</suv-panel>`,
            },
          ],
        },
      ],
    },
  ],
};

const headerActionsExample: DocExample = {
  id: 'header-actions',
  title: 'Header Actions',
  description: 'Project additional actions into the panel header.',
  preview: {
    type: 'panel',
    props: {
      header: 'Project Overview',
      subtitle: 'Current project information',
      headerAction: 'Edit',
      content: 'View project details and manage its configuration.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'header-actions-usage',
          label: 'Header actions',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-panel header="Project Overview">
  <button suv-panel-actions type="button">
    Edit
  </button>

  <p>View project details and manage its configuration.</p>
</suv-panel>`,
            },
          ],
        },
      ],
    },
  ],
};

const footerExample: DocExample = {
  id: 'footer',
  title: 'Footer Content',
  description: 'Add supplementary content below the panel body.',
  preview: {
    type: 'panel',
    props: {
      header: 'Subscription',
      content: 'Your current plan is the Pro subscription.',
      footer: 'Next billing date: January 1, 2027',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'footer-usage',
          label: 'Footer projection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-panel header="Subscription">
  <p>Your current plan is the Pro subscription.</p>

  <div suv-panel-footer>
    Next billing date: January 1, 2027
  </div>
</suv-panel>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled Panel',
  description: 'Display a panel in its disabled state.',
  preview: {
    type: 'panel',
    props: {
      header: 'Disabled Settings',
      toggleable: true,
      disabled: true,
      content: 'This panel is currently disabled.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-usage',
          label: 'Disabled panel',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-panel
  header="Disabled Settings"
  [toggleable]="true"
  [disabled]="true"
>
  <p>This panel is currently disabled.</p>
</suv-panel>`,
            },
          ],
        },
      ],
    },
  ],
};

export const PANEL_DOCS: DocPage = {
  title: 'Panel',
  description:
    'A flexible content container with optional headers, subtitles, collapsible content, header actions and footer projection.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomPanel } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        toggleableExample,
        appearanceExample,
        paddingExample,
        headerActionsExample,
        footerExample,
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
              name: 'header',
              type: 'string',
              defaultValue: "''",
              description: 'The panel heading text.',
            },
            {
              name: 'subtitle',
              type: 'string',
              defaultValue: "''",
              description: 'Optional text displayed below the heading.',
            },
            {
              name: 'icon',
              type: 'SuvyomIconName | null',
              defaultValue: 'null',
              description: 'Optional leading icon displayed in the header.',
            },
            {
              name: 'toggleable',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Enables the expand and collapse control.',
            },
            {
              name: 'expandIcon',
              type: 'SuvyomIconName',
              defaultValue: "'chevron-down'",
              description: 'Icon displayed when the panel is collapsed.',
            },
            {
              name: 'collapseIcon',
              type: 'SuvyomIconName',
              defaultValue: "'chevron-up'",
              description: 'Icon displayed when the panel is expanded.',
            },
            {
              name: 'togglePosition',
              type: 'SuvyomPanelTogglePosition',
              defaultValue: "'end'",
              description: 'Declared toggle-position configuration. The current template does not yet apply this input to the layout.',
            },
            {
              name: 'padding',
              type: 'SuvyomPanelPadding',
              defaultValue: "'md'",
              description: 'Controls the panel body padding: none, sm, md or lg.',
            },
            {
              name: 'radius',
              type: 'SuvyomPanelRadius',
              defaultValue: "'md'",
              description: 'Controls the panel corner radius: none, sm, md or lg.',
            },
            {
              name: 'bordered',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Displays the panel border when enabled.',
            },
            {
              name: 'shadow',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Displays a panel shadow when enabled.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Applies the disabled appearance and disables the toggle control.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "''",
              description: 'Optional accessible label for the panel section.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'collapsed',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Controls whether the panel body is collapsed. Supports two-way binding.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomPanelPadding',
              type: "'none' | 'sm' | 'md' | 'lg'",
              description: 'Available panel body padding values.',
            },
            {
              name: 'SuvyomPanelRadius',
              type: "'none' | 'sm' | 'md' | 'lg'",
              description: 'Available panel radius values.',
            },
            {
              name: 'SuvyomPanelTogglePosition',
              type: "'start' | 'end'",
              description: 'Declared toggle-position values.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'toggle()',
              type: 'void',
              description: 'Toggles the collapsed state when the panel is toggleable and not disabled.',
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
- The panel uses a semantic \`section\` element.
- Use \`ariaLabel\` to provide an accessible label when the panel needs one.
- The toggle control exposes its expanded state through \`aria-expanded\`.
- The toggle button has an accessible name that changes between Expand panel and Collapse panel.
- The toggle control is disabled when the panel is disabled.
`,
    },
  ],
};
