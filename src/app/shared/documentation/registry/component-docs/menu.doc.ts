import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Menu',
  description: 'Display a simple inline menu with a list of actions.',
  preview: {
    type: 'menu',
    props: {
      items: [
        { label: 'Profile' },
        { label: 'Settings' },
        { label: 'Help' },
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
              code: `import { SuvyomMenu, SuvyomMenuItem } from 'suvyom';

export class Example {
  items: SuvyomMenuItem[] = [
    { label: 'Profile' },
    { label: 'Settings' },
    { label: 'Help' },
  ];
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-menu [items]="items" />`,
            },
          ],
        },
      ],
    },
  ],
};

const popupExample: DocExample = {
  id: 'popup',
  title: 'Popup Menu',
  description: 'Open a menu from a trigger button and position it relative to that trigger.',
  preview: {
    type: 'menu',
    props: {
      popup: true,
      items: [
        { label: 'Edit' },
        { label: 'Duplicate' },
        { label: 'Archive' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'popup-menu',
          label: 'Popup menu',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<button
  type="button"
  (click)="menu.toggle($event)"
>
  Open Menu
</button>

<suv-menu
  #menu
  [items]="items"
  [popup]="true"
/>`,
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
  description: 'Organize related actions into expandable nested groups.',
  preview: {
    type: 'menu',
    props: {
      items: [
        { label: 'New File' },
        {
          label: 'Export',
          items: [
            { label: 'Export as PDF' },
            { label: 'Export as CSV' },
            {
              label: 'More Formats',
              items: [
                { label: 'JSON' },
                { label: 'XML' },
              ],
            },
          ],
        },
        { label: 'Print' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'nested-menu',
          label: 'Nested items',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  { label: 'New File' },
  {
    label: 'Export',
    items: [
      { label: 'Export as PDF' },
      { label: 'Export as CSV' },
      {
        label: 'More Formats',
        items: [
          { label: 'JSON' },
          { label: 'XML' },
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
  description: 'Use separators to visually group related menu actions.',
  preview: {
    type: 'menu',
    props: {
      items: [
        { label: 'Profile' },
        { label: 'Account Settings' },
        { label: '', separator: true },
        { label: 'Sign Out' },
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
  { label: 'Profile' },
  { label: 'Account Settings' },
  { label: '', separator: true },
  { label: 'Sign Out' },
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
  description: 'Prevent individual menu actions from being selected.',
  preview: {
    type: 'menu',
    props: {
      items: [
        { label: 'View Details' },
        { label: 'Edit', disabled: true },
        { label: 'Delete', disabled: true },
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
          label: 'Disabled menu items',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  { label: 'View Details' },
  { label: 'Edit', disabled: true },
  { label: 'Delete', disabled: true },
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
  description: 'Render enabled items with URLs as anchor links.',
  preview: {
    type: 'menu',
    props: {
      items: [
        { label: 'Documentation', url: 'https://angular.dev' },
        { label: 'Suvyom Repository', url: 'https://github.com' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'url-items',
          label: 'URL links',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  {
    label: 'Documentation',
    url: 'https://angular.dev',
  },
  {
    label: 'Repository',
    url: 'https://github.com',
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
  description: 'Listen for item selection and execute custom commands.',
  preview: {
    type: 'menu',
    props: {
      items: [
        {
          label: 'Save',
          command: () => console.log('Save command executed'),
        },
        {
          label: 'Refresh',
          command: () => console.log('Refresh command executed'),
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
      console.log('Save command executed', event);
    },
  },
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-menu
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
  description: 'Provide a descriptive accessible label for the menu.',
  preview: {
    type: 'menu',
    props: {
      ariaLabel: 'Account actions',
      items: [
        { label: 'Profile' },
        { label: 'Preferences' },
        { label: 'Sign Out' },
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
              code: `<suv-menu
  [items]="items"
  ariaLabel="Account actions"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const MENU_DOCS: DocPage = {
  title: 'Menu',
  description:
    'Menu displays a list of navigation links and actions, with support for inline and popup layouts, nested submenus, and separators.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomMenu } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        popupExample,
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
              name: 'popup',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Whether the menu is displayed as a popup.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Menu'",
              description: 'Accessible label for the menu navigation landmark.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'visible',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Controls popup menu visibility.',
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
                'Defines a menu item with label, optional URL, disabled state, separator, command callback, nested items, and icon.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'show(event?)',
              type: '(event?: Event) => void',
              description: 'Opens the popup menu relative to its trigger event.',
            },
            {
              name: 'hide()',
              type: '() => void',
              description: 'Closes the popup menu.',
            },
            {
              name: 'toggle(event?)',
              type: '(event?: Event) => void',
              description: 'Toggles popup menu visibility.',
            },
            {
              name: 'selectItem(item, event)',
              type: '(item: SuvyomMenuItem, event: Event) => void',
              description:
                'Executes the item command, emits itemSelect, and closes the popup when applicable.',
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
- The menu is rendered as a navigation landmark with a configurable accessible label.
- Menu lists and items expose menu-related ARIA roles.
- Interactive menu entries use native buttons or anchor elements.
- Disabled action buttons use the native disabled state.
- Escape closes an open popup menu.
- Outside pointer interaction closes an open popup menu.
- Provide meaningful labels for menu entries and nested groups.
      `,
    },
  ],
};
