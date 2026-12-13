import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A multi-column navigation menu organized into sections.',
  preview: {
    type: 'mega-menu',
    props: {
      sections: [
        {
          id: 'products',
          label: 'Products',
          icon: 'house',
          columns: [
            {
              id: 'platform',
              title: 'Platform',
              items: [
                { id: 'overview', label: 'Overview', icon: 'search' },
                { id: 'features', label: 'Features', icon: 'settings' },
              ],
            },
            {
              id: 'resources',
              title: 'Resources',
              items: [
                { id: 'guides', label: 'Guides', icon: 'file-text' },
                { id: 'media', label: 'Media', icon: 'image' },
              ],
            },
          ],
        },
        {
          id: 'solutions',
          label: 'Solutions',
          columns: [
            {
              id: 'business',
              title: 'Business',
              items: [
                { id: 'teams', label: 'For Teams' },
                { id: 'enterprise', label: 'Enterprise' },
              ],
            },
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
          id: 'basic-usage',
          label: 'Basic usage',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import {
  SuvyomMegaMenu,
  SuvyomMegaMenuSection,
} from 'suvyom';

export class Example {
  sections: SuvyomMegaMenuSection[] = [
    {
      id: 'products',
      label: 'Products',
      columns: [
        {
          id: 'platform',
          title: 'Platform',
          items: [
            { id: 'overview', label: 'Overview' },
            { id: 'features', label: 'Features' },
          ],
        },
      ],
    },
  ];
}`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-mega-menu [sections]="sections" />`,
            },
          ],
        },
      ],
    },
  ],
};

const multipleColumnsExample: DocExample = {
  id: 'multiple-columns',
  title: 'Multiple Columns',
  description: 'Organize related navigation items into multiple titled columns.',
  preview: {
    type: 'mega-menu',
    props: {
      sections: [
        {
          id: 'services',
          label: 'Services',
          columns: [
            {
              id: 'development',
              title: 'Development',
              items: [
                { id: 'web', label: 'Web Development' },
                { id: 'mobile', label: 'Mobile Development' },
                { id: 'api', label: 'API Development' },
              ],
            },
            {
              id: 'design',
              title: 'Design',
              items: [
                { id: 'ux', label: 'UX Design' },
                { id: 'ui', label: 'UI Design' },
                { id: 'brand', label: 'Brand Design' },
              ],
            },
            {
              id: 'support',
              title: 'Support',
              items: [
                { id: 'consulting', label: 'Consulting' },
                { id: 'maintenance', label: 'Maintenance' },
              ],
            },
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
          id: 'columns',
          label: 'Multiple columns',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `sections = [
  {
    id: 'services',
    label: 'Services',
    columns: [
      {
        id: 'development',
        title: 'Development',
        items: [
          { id: 'web', label: 'Web Development' },
          { id: 'mobile', label: 'Mobile Development' },
        ],
      },
      {
        id: 'design',
        title: 'Design',
        items: [
          { id: 'ux', label: 'UX Design' },
          { id: 'ui', label: 'UI Design' },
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

const iconsExample: DocExample = {
  id: 'icons',
  title: 'With Icons',
  description: 'Add icons to sections and individual menu items.',
  preview: {
    type: 'mega-menu',
    props: {
      sections: [
        {
          id: 'account',
          label: 'Account',
          icon: 'user',
          columns: [
            {
              id: 'personal',
              title: 'Personal',
              items: [
                { id: 'profile', label: 'Profile', icon: 'user' },
                { id: 'preferences', label: 'Preferences', icon: 'settings' },
              ],
            },
            {
              id: 'workspace',
              title: 'Workspace',
              items: [
                { id: 'files', label: 'Files', icon: 'file' },
                { id: 'images', label: 'Images', icon: 'image' },
              ],
            },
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
          id: 'icons',
          label: 'Section and item icons',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `sections = [
  {
    id: 'account',
    label: 'Account',
    icon: 'user',
    columns: [
      {
        id: 'personal',
        title: 'Personal',
        items: [
          {
            id: 'profile',
            label: 'Profile',
            icon: 'user',
          },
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

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled Sections and Items',
  description: 'Disable individual sections or menu items.',
  preview: {
    type: 'mega-menu',
    props: {
      sections: [
        {
          id: 'available',
          label: 'Available',
          columns: [
            {
              id: 'general',
              title: 'General',
              items: [
                { id: 'overview', label: 'Overview' },
                { id: 'reports', label: 'Reports' },
                { id: 'restricted', label: 'Restricted', disabled: true },
              ],
            },
          ],
        },
        {
          id: 'restricted-section',
          label: 'Restricted',
          disabled: true,
          columns: [
            {
              id: 'admin',
              title: 'Administration',
              items: [{ id: 'users', label: 'Users' }],
            },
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
          id: 'disabled',
          label: 'Disabled options',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `sections = [
  {
    id: 'available',
    label: 'Available',
    columns: [
      {
        id: 'general',
        title: 'General',
        items: [
          { id: 'overview', label: 'Overview' },
          {
            id: 'restricted',
            label: 'Restricted',
            disabled: true,
          },
        ],
      },
    ],
  },
  {
    id: 'restricted-section',
    label: 'Restricted',
    disabled: true,
    columns: [],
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
  id: 'accessibility',
  title: 'Custom Accessible Label',
  description: 'Provide a descriptive label for the navigation landmark.',
  preview: {
    type: 'mega-menu',
    props: {
      ariaLabel: 'Product and resource navigation',
      sections: [
        {
          id: 'products',
          label: 'Products',
          columns: [
            {
              id: 'platform',
              title: 'Platform',
              items: [
                { id: 'overview', label: 'Overview' },
                { id: 'features', label: 'Features' },
              ],
            },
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
          id: 'aria-label',
          label: 'Accessible navigation label',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-mega-menu
  [sections]="sections"
  ariaLabel="Product and resource navigation"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const eventsExample: DocExample = {
  id: 'events',
  title: 'Handling Item Selection',
  description: 'Listen for selected menu items and execute item commands.',
  preview: {
    type: 'mega-menu',
    props: {
      sections: [
        {
          id: 'actions',
          label: 'Actions',
          columns: [
            {
              id: 'general',
              title: 'General',
              items: [
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'settings', label: 'Settings' },
              ],
            },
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
          id: 'selection',
          label: 'Selection event',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomMegaMenuItem } from 'suvyom';

onItemSelect(item: SuvyomMegaMenuItem): void {
  console.log('Selected item:', item.id);
}

sections = [
  {
    id: 'actions',
    label: 'Actions',
    columns: [
      {
        id: 'general',
        title: 'General',
        items: [
          {
            id: 'dashboard',
            label: 'Dashboard',
            command: () => console.log('Dashboard selected'),
          },
        ],
      },
    ],
  },
];`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-mega-menu
  [sections]="sections"
  (itemSelect)="onItemSelect($event)"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const MEGA_MENU_DOCS: DocPage = {
  title: 'Mega Menu',
  description:
    'Mega Menu is a navigation component that organizes links and actions into expandable sections with multiple columns.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomMegaMenu } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        multipleColumnsExample,
        iconsExample,
        disabledExample,
        customAriaLabelExample,
        eventsExample,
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
              name: 'sections',
              type: 'SuvyomMegaMenuSection[]',
              defaultValue: '[]',
              description: 'The sections displayed in the mega menu.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Main navigation'",
              description: 'Accessible label for the navigation landmark.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'itemSelect',
              type: 'SuvyomMegaMenuItem',
              description:
                'Emitted when an enabled menu item is selected.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomMegaMenuSection',
              type: 'interface',
              description:
                'A section containing an id, label, optional icon and disabled state, and an array of columns.',
            },
            {
              name: 'SuvyomMegaMenuColumn',
              type: 'interface',
              description:
                'A column with an id, optional title, and an array of menu items.',
            },
            {
              name: 'SuvyomMegaMenuItem',
              type: 'interface',
              description:
                'A menu item with an id, label, optional URL, icon, disabled state, and command callback.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'toggleSection(id)',
              type: '(id: string) => void',
              description:
                'Opens the requested section or closes it if it is already active.',
            },
            {
              name: 'close()',
              type: '() => void',
              description: 'Closes the active menu section.',
            },
            {
              name: 'selectItem(item)',
              type: '(item: SuvyomMegaMenuItem) => void',
              description:
                'Executes an enabled item command, emits itemSelect, and closes the menu.',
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
- Section triggers are native buttons and expose their expanded state through \`aria-expanded\`.
- Disabled sections and items use the native disabled button state.
- The backdrop provides a button labelled "Close menu".
- Use clear section labels and meaningful item labels.
- Ensure keyboard focus remains visible when navigating the menu.
      `,
    },
  ],
};
