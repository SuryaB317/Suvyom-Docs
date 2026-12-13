import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Right-click the target area to open the context menu.',
  preview: {
    type: 'context-menu',
    props: {
      items: [
        { label: 'Open' },
        { label: 'Edit' },
        { label: 'Delete'},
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
              code: `<suv-context-menu
  [items]="menuItems"
  (itemSelect)="onItemSelect($event)"
>
  <div class="context-menu-target">
    Right-click here
  </div>
</suv-context-menu>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import {
  SuvyomContextMenu,
  SuvyomMenuItem,
} from 'suvyom';

menuItems: SuvyomMenuItem[] = [
  { label: 'Open', icon: 'folder-open' },
  { label: 'Edit', icon: 'pencil' },
  { label: 'Delete', icon: 'trash' },
];

onItemSelect(item: SuvyomMenuItem): void {
  console.log('Selected item:', item);
}`,
            },
          ],
        },
      ],
    },
  ],
};

const separatorsExample: DocExample = {
  id: 'separators',
  title: 'Separators',
  description: 'Use separator items to visually divide related actions.',
  preview: {
    type: 'context-menu',
    props: {
      items: [
        { label: 'Cut' },
        { label: 'Copy' },
        { label: 'Paste' },
        { label: '', separator: true },
        { label: 'Select All'},
      ],
    },
  },
  variants: [
    {
      id: 'separators',
      label: 'Separators',
      codeGroups: [
        {
          id: 'separator-items',
          label: 'Separator items',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `menuItems: SuvyomMenuItem[] = [
  { label: 'Cut', icon: 'scissors' },
  { label: 'Copy', icon: 'copy' },
  { label: 'Paste', icon: 'clipboard' },
  { separator: true },
  { label: 'Select All', icon: 'check-square' },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledItemsExample: DocExample = {
  id: 'disabled-items',
  title: 'Disabled Items',
  description: 'Disable individual actions to prevent them from being selected.',
  preview: {
    type: 'context-menu',
    props: {
      items: [
        { label: 'Open',},
        { label: 'Rename', icon: 'pencil', disabled: true },
        { label: 'Delete' },
      ],
    },
  },
  variants: [
    {
      id: 'disabled',
      label: 'Disabled',
      codeGroups: [
        {
          id: 'disabled-items',
          label: 'Disabled items',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `menuItems: SuvyomMenuItem[] = [
  { label: 'Open', icon: 'folder-open' },
  { label: 'Rename', icon: 'pencil', disabled: true },
  { label: 'Delete', icon: 'trash' },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const submenuExample: DocExample = {
  id: 'submenus',
  title: 'Submenus',
  description: 'Organize related actions inside nested submenu panels.',
  preview: {
    type: 'context-menu',
    props: {
      items: [
        { label: 'Open', },
        {
          label: 'Share',
          items: [
            { label: 'Copy Link' },
            { label: 'Email' },
          ],
        },
        { label: 'Delete'},
      ],
    },
  },
  variants: [
    {
      id: 'nested',
      label: 'Nested submenu',
      codeGroups: [
        {
          id: 'submenu-items',
          label: 'Submenu items',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `menuItems: SuvyomMenuItem[] = [
  { label: 'Open', icon: 'folder-open' },
  {
    label: 'Share',
    icon: 'share',
    items: [
      { label: 'Copy Link', icon: 'link' },
      { label: 'Email', icon: 'mail' },
    ],
  },
  { label: 'Delete', icon: 'trash' },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const urlItemsExample: DocExample = {
  id: 'url-items',
  title: 'URL Items',
  description: 'Provide a URL to render an enabled menu item as a link.',
  preview: {
    type: 'context-menu',
    props: {
      items: [
        { label: 'Documentation', url: 'https://example.com/docs' },
        { label: 'Website', icon: 'external-link', url: 'https://example.com' },
      ],
    },
  },
  variants: [
    {
      id: 'links',
      label: 'Links',
      codeGroups: [
        {
          id: 'url-items',
          label: 'URL items',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `menuItems: SuvyomMenuItem[] = [
  {
    label: 'Documentation',
    icon: 'book-open',
    url: 'https://example.com/docs',
  },
  {
    label: 'Website',
    icon: 'external-link',
    url: 'https://example.com',
  },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const customAriaLabelExample: DocExample = {
  id: 'custom-aria-label',
  title: 'Custom Accessible Label',
  description: 'Set a descriptive accessible label for the context menu.',
  preview: {
    type: 'context-menu',
    props: {
      ariaLabel: 'File actions',
      items: [
        { label: 'Open' },
        { label: 'Rename' },
        { label: 'Delete' },
      ],
    },
  },
  variants: [
    {
      id: 'aria-label',
      label: 'Accessible label',
      codeGroups: [
        {
          id: 'aria-label',
          label: 'Accessible label',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-context-menu
  [items]="menuItems"
  ariaLabel="File actions"
>
  <div>Right-click here</div>
</suv-context-menu>`,
            },
          ],
        },
      ],
    },
  ],
};

export const CONTEXT_MENU_DOCS: DocPage = {
  title: 'Context Menu',
  description:
    'Context Menu displays a contextual list of actions when users right-click a target element.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomContextMenu } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        separatorsExample,
        disabledItemsExample,
        submenuExample,
        urlItemsExample,
        customAriaLabelExample,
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
              description: 'The menu items, separators and nested submenu items to display.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Context menu'",
              description: 'Accessible label applied to the context menu.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'itemSelect',
              type: 'SuvyomMenuItem',
              description:
                'Emits the selected enabled menu item when an action is selected.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'open',
              type: '(event: MouseEvent) => void',
              description: 'Prevents the browser context menu and opens the component menu at the pointer position.',
            },
            {
              name: 'hide',
              type: '() => void',
              description: 'Closes the context menu.',
            },
            {
              name: 'selectItem',
              type: '(item: SuvyomMenuItem, event: Event) => void',
              description: 'Executes the item callback, emits itemSelect and closes the menu when the item is selectable.',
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
- The menu uses \`role="menu"\` and menu actions use \`role="menuitem"\`.
- Separators use \`role="separator"\`.
- The menu exposes an accessible name through \`ariaLabel\`.
- Press Escape to close the open menu.
- Clicking outside the component closes the menu.
- Disabled items cannot be selected.
- Use clear, action-oriented labels for menu items.
      `,
    },
  ],
};
