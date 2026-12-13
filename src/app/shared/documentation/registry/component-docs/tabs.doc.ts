import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Tabs',
  description: 'A simple tab group with three content panels.',
  preview: {
    type: 'tabs',
    props: {
      tabs: [
        { id: 'overview', label: 'Overview' },
        { id: 'details', label: 'Details' },
        { id: 'settings', label: 'Settings' },
      ],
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
              code: `
<suv-tabs [(activeIndex)]="activeIndex">
  <suv-tab label="Overview">
    <h3>Overview</h3>
    <p>View an overview of the application.</p>
  </suv-tab>

  <suv-tab label="Details">
    <h3>Details</h3>
    <p>View additional information.</p>
  </suv-tab>

  <suv-tab label="Settings">
    <h3>Settings</h3>
    <p>Manage your preferences.</p>
  </suv-tab>
</suv-tabs>
              `.trim(),
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `
activeIndex = 0;
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const verticalExample: DocExample = {
  id: 'vertical',
  title: 'Vertical Tabs',
  description: 'Arrange tab navigation vertically.',
  preview: {
    type: 'tabs',
    props: {
      orientation: 'vertical',
      tabs: [
        { id: 'profile', label: 'Profile' },
        { id: 'account', label: 'Account' },
        { id: 'security', label: 'Security' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'vertical',
          label: 'Vertical orientation',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-tabs orientation="vertical" [(activeIndex)]="activeIndex">
  <suv-tab label="Profile">
    <h3>Profile</h3>
    <p>Manage your profile information.</p>
  </suv-tab>

  <suv-tab label="Account">
    <h3>Account</h3>
    <p>Manage your account details.</p>
  </suv-tab>

  <suv-tab label="Security">
    <h3>Security</h3>
    <p>Manage security preferences.</p>
  </suv-tab>
</suv-tabs>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const iconExample: DocExample = {
  id: 'icons',
  title: 'Tabs with Icons',
  description: 'Display an icon alongside each tab label.',
  preview: {
    type: 'tabs',
    props: {
      tabs: [
        { id: 'home', label: 'Home', icon: 'house' },
        { id: 'user', label: 'Profile', icon: 'user' },
        { id: 'settings', label: 'Settings', icon: 'settings' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'icons',
          label: 'Tabs with icons',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-tabs>
  <suv-tab label="Home" icon="house">
    <p>Home content.</p>
  </suv-tab>

  <suv-tab label="Profile" icon="user">
    <p>Profile content.</p>
  </suv-tab>

  <suv-tab label="Settings" icon="settings">
    <p>Settings content.</p>
  </suv-tab>
</suv-tabs>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled Tab',
  description: 'Prevent users from selecting a particular tab.',
  preview: {
    type: 'tabs',
    props: {
      tabs: [
        { id: 'available', label: 'Available' },
        { id: 'disabled', label: 'Disabled', disabled: true },
        { id: 'another', label: 'Another Tab' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled tab',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-tabs>
  <suv-tab label="Available">
    <p>This tab is available.</p>
  </suv-tab>

  <suv-tab label="Disabled" [disabled]="true">
    <p>This tab cannot be selected.</p>
  </suv-tab>

  <suv-tab label="Another Tab">
    <p>This tab is also available.</p>
  </suv-tab>
</suv-tabs>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const controlledExample: DocExample = {
  id: 'controlled',
  title: 'Programmatic Selection',
  description: 'Control the selected tab using activeIndex.',
  preview: {
    type: 'tabs',
    props: {
      activeIndex: 1,
      tabs: [
        { id: 'first', label: 'First' },
        { id: 'second', label: 'Second' },
        { id: 'third', label: 'Third' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'controlled',
          label: 'Programmatic selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-tabs [(activeIndex)]="activeIndex">
  <suv-tab label="First">
    <p>First tab content.</p>
  </suv-tab>

  <suv-tab label="Second">
    <p>Second tab content.</p>
  </suv-tab>

  <suv-tab label="Third">
    <p>Third tab content.</p>
  </suv-tab>
</suv-tabs>

<button type="button" (click)="activeIndex = 2">
  Open third tab
</button>
              `.trim(),
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `
activeIndex = 1;
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

export const TABS_DOCS: DocPage = {
  title: 'Tabs',
  description:
    'Organize related content into selectable panels with horizontal or vertical tab navigation.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomTabs, SuvyomTab } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        verticalExample,
        iconExample,
        disabledExample,
        controlledExample,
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
              name: 'orientation',
              type: "'horizontal' | 'vertical'",
              defaultValue: "'horizontal'",
              description: 'Controls the orientation of the tab navigation.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Tabs'",
              description: 'Accessible label for the tab navigation.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'activeIndex',
              type: 'number',
              defaultValue: '0',
              description:
                'Index of the currently selected tab. Supports two-way binding.',
            },
          ],
        },
        {
          type: 'input',
          items: [
            {
              name: 'label',
              type: 'string',
              defaultValue: "'Tab'",
              description: 'Text displayed in the tab button.',
            },
            {
              name: 'icon',
              type: 'SuvyomIconName | null',
              defaultValue: 'null',
              description: 'Optional icon displayed alongside the tab label.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Prevents the tab from being selected.',
            },
            {
              name: 'id',
              type: 'string',
              defaultValue: "''",
              description:
                'Optional identifier used to associate the tab button and its panel.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'indexOf(tab)',
              type: 'number',
              description: 'Returns the index of a tab component.',
            },
            {
              name: 'isSelected(index)',
              type: 'boolean',
              description: 'Returns whether the specified tab is selected.',
            },
            {
              name: 'selectTab(index)',
              type: 'void',
              description: 'Selects the tab at the specified index if enabled.',
            },
            {
              name: 'onTabKeydown(event, currentIndex)',
              type: 'void',
              description: 'Handles keyboard navigation between enabled tabs.',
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
- The navigation container uses the \`tablist\` role.
- Each tab button uses the \`tab\` role and exposes its selected state through \`aria-selected\`.
- Each tab panel uses the \`tabpanel\` role.
- Use \`ariaLabel\` to provide an accessible name for the tab list.
- Horizontal tabs support Left and Right Arrow navigation.
- Vertical tabs support Up and Down Arrow navigation.
- Home moves focus to the first enabled tab; End moves focus to the last enabled tab.
- Disabled tabs cannot be selected through pointer or keyboard interaction.
- Provide an \`id\` for each tab when you want the tab button and panel to have explicit ARIA associations.
      `,
    },
  ],
};
