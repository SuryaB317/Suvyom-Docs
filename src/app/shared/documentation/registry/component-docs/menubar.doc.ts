import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Menubar',
  description: 'A horizontal navigation bar with direct menu actions.',
  preview: {
    type: 'menubar',
    props: {
      items: [
        { label: 'Home' },
        { label: 'Products' },
        { label: 'Services' },
        { label: 'Contact' },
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
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomMenubar, SuvyomMenuItem } from 'suvyom';

export class Example {
  items: SuvyomMenuItem[] = [
    { label: 'Home' },
    { label: 'Products' },
    { label: 'Services' },
    { label: 'Contact' },
  ];
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-menubar [items]="items" />`,
            },
          ],
        },
      ],
    },
  ],
};

const dropdownExample: DocExample = {
  id: 'dropdown',
  title: 'Dropdown Menu',
  description: 'Organize related navigation actions inside dropdown sections.',
  preview: {
    type: 'menubar',
    props: {
      items: [
        { label: 'Home' },
        {
          label: 'Products',
          items: [
            { label: 'Overview' },
            { label: 'Features' },
            { label: 'Pricing' },
          ],
        },
        {
          label: 'Resources',
          items: [
            { label: 'Documentation' },
            { label: 'Guides' },
            { label: 'Support' },
          ],
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'dropdown',
          label: 'Dropdown sections',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  { label: 'Home' },
  {
    label: 'Products',
    items: [
      { label: 'Overview' },
      { label: 'Features' },
      { label: 'Pricing' },
    ],
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const nestedExample: DocExample = {
  id: 'nested',
  title: 'Nested Submenus',
  description: 'Add another submenu level inside a dropdown section.',
  preview: {
    type: 'menubar',
    props: {
      items: [
        {
          label: 'Products',
          items: [
            { label: 'Overview' },
            {
              label: 'Development',
              items: [
                { label: 'Web Development' },
                { label: 'Mobile Development' },
              ],
            },
          ],
        },
        { label: 'About' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'nested',
          label: 'Nested submenu',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  {
    label: 'Products',
    items: [
      { label: 'Overview' },
      {
        label: 'Development',
        items: [
          { label: 'Web Development' },
          { label: 'Mobile Development' },
        ],
      },
    ],
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const separatorExample: DocExample = {
  id: 'separator',
  title: 'Separators',
  description: 'Separate groups of top-level navigation actions.',
  preview: {
    type: 'menubar',
    props: {
      items: [
        { label: 'Home' },
        { label: 'Products' },
        { label: '', separator: true },
        { label: 'Account' },
        { label: 'Settings' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'separators',
          label: 'Menu separators',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  { label: 'Home' },
  { label: 'Products' },
  { label: '', separator: true },
  { label: 'Account' },
  { label: 'Settings' },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled Items',
  description: 'Disable individual actions and dropdown sections.',
  preview: {
    type: 'menubar',
    props: {
      items: [
        { label: 'Home' },
        { label: 'Unavailable', disabled: true },
        {
          label: 'Products',
          items: [
            { label: 'Overview' },
            { label: 'Restricted', disabled: true },
          ],
        },
        {
          label: 'Disabled Section',
          disabled: true,
          items: [{ label: 'Hidden action' }],
        },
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
          label: 'Disabled actions',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  { label: 'Home' },
  { label: 'Unavailable', disabled: true },
  {
    label: 'Products',
    items: [
      { label: 'Overview' },
      { label: 'Restricted', disabled: true },
    ],
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const urlExample: DocExample = {
  id: 'url',
  title: 'URL Items',
  description: 'Use URLs for navigation links inside dropdown menus.',
  preview: {
    type: 'menubar',
    props: {
      items: [
        {
          label: 'Resources',
          items: [
            { label: 'Angular Documentation', url: 'https://angular.dev' },
            { label: 'TypeScript', url: 'https://www.typescriptlang.org' },
          ],
        },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'url',
          label: 'URL navigation',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  {
    label: 'Resources',
    items: [
      {
        label: 'Angular Documentation',
        url: 'https://angular.dev',
      },
      {
        label: 'TypeScript',
        url: 'https://www.typescriptlang.org',
      },
    ],
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const eventsExample: DocExample = {
  id: 'events',
  title: 'Handling Selection',
  description: 'Listen for selected menu items and run custom commands.',
  preview: {
    type: 'menubar',
    props: {
      items: [
        { label: 'Save' },
        { label: 'Refresh' },
        { label: 'Settings' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'selection',
          label: 'Selection event',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomMenuItem } from 'suvyom';

onItemSelect(item: SuvyomMenuItem): void {
  console.log('Selected:', item.label);
}

items = [
  {
    label: 'Save',
    command: (event: Event) => {
      console.log('Save action', event);
    },
  },
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-menubar
  [items]="items"
  (itemSelect)="onItemSelect($event)"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const accessibilityExample: DocExample = {
  id: 'accessibility',
  title: 'Custom Accessible Label',
  description: 'Provide a descriptive label for the navigation landmark.',
  preview: {
    type: 'menubar',
    props: {
      ariaLabel: 'Primary website navigation',
      items: [
        { label: 'Home' },
        { label: 'Products' },
        { label: 'About' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'aria-label',
          label: 'Accessible label',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-menubar
  [items]="items"
  ariaLabel="Primary website navigation"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const MENUBAR_DOCS: DocPage = {
  title: 'Menubar',
  description:
    'Menubar is a horizontal navigation component that supports direct actions, dropdown sections, nested submenus, separators, and URL navigation.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomMenubar } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        dropdownExample,
        nestedExample,
        separatorExample,
        disabledExample,
        urlExample,
        eventsExample,
        accessibilityExample,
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
              name: 'items',
              type: 'SuvyomMenuItem[]',
              defaultValue: '[]',
              description: 'The menu items and nested submenu items.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Main menu'",
              description: 'Accessible label for the navigation landmark.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'itemSelect',
              type: 'SuvyomMenuItem',
              description: 'Emitted when a selectable menu item is activated.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomMenuItem',
              type: 'interface',
              description:
                'Defines a menu item with a label, optional URL, disabled state, separator, command callback, nested items, and icon.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'selectItem(item, event)',
              type: '(item: SuvyomMenuItem, event: Event) => void',
              description:
                'Executes the item command and emits itemSelect for selectable items.',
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
- The component renders a navigation landmark with a configurable accessible label.
- The root list uses the \`menubar\` role.
- Menu entries use native buttons or anchor elements.
- Dropdown sections use native \`details\` and \`summary\` elements.
- Disabled direct actions use the native disabled button state.
- Disabled dropdown sections expose \`aria-disabled\`.
- Provide meaningful labels for all navigation entries.
- Ensure keyboard focus remains visible while navigating.
      `,
    },
  ],
};
