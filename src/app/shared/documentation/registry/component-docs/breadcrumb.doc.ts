import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Display a navigation path with links and a current page.',
  preview: {
    type: 'breadcrumb',
    props: {
      items: [
        { label: 'Home', url: '/' },
        { label: 'Products', url: '/products' },
        { label: 'Components', url: '/products/components' },
        { label: 'Breadcrumb' },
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
              code: `<suv-breadcrumb [items]="breadcrumbItems" />`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomBreadcrumb, SuvyomBreadcrumbItem } from 'suvyom';

breadcrumbItems: SuvyomBreadcrumbItem[] = [
  { label: 'Home', url: '/' },
  { label: 'Products', url: '/products' },
  { label: 'Components', url: '/products/components' },
  { label: 'Breadcrumb' },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const customSeparatorExample: DocExample = {
  id: 'custom-separator',
  title: 'Custom Separator',
  description: 'Change the separator displayed between breadcrumb items.',
  preview: {
    type: 'breadcrumb',
    props: {
      separator: '›',
      items: [
        { label: 'Home', url: '/' },
        { label: 'Library', url: '/library' },
        { label: 'Components', url: '/library/components' },
        { label: 'Breadcrumb' },
      ],
    },
  },
  variants: [
    {
      id: 'chevron',
      label: 'Chevron',
      codeGroups: [
        {
          id: 'custom-separator',
          label: 'Custom separator',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-breadcrumb
  [items]="breadcrumbItems"
  separator="›"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledItemExample: DocExample = {
  id: 'disabled-item',
  title: 'Disabled Item',
  description: 'Disabled items are displayed as labels rather than navigable links.',
  preview: {
    type: 'breadcrumb',
    props: {
      items: [
        { label: 'Home', url: '/' },
        { label: 'Account', url: '/account' },
        { label: 'Settings', disabled: true },
        { label: 'Preferences' },
      ],
    },
  },
  variants: [
    {
      id: 'disabled',
      label: 'Disabled item',
      codeGroups: [
        {
          id: 'disabled-item',
          label: 'Disabled item',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `breadcrumbItems = [
  { label: 'Home', url: '/' },
  { label: 'Account', url: '/account' },
  { label: 'Settings', disabled: true },
  { label: 'Preferences' },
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
  description: 'Provide a descriptive accessible name for the breadcrumb navigation landmark.',
  preview: {
    type: 'breadcrumb',
    props: {
      ariaLabel: 'Account navigation',
      separator: '/',
      items: [
        { label: 'Home', url: '/' },
        { label: 'Account', url: '/account' },
        { label: 'Profile' },
      ],
    },
  },
  variants: [
    {
      id: 'accessible-label',
      label: 'Accessible label',
      codeGroups: [
        {
          id: 'aria-label',
          label: 'Accessible label',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-breadcrumb
  [items]="breadcrumbItems"
  ariaLabel="Account navigation"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const BREADCRUMB_DOCS: DocPage = {
  title: 'Breadcrumb',
  description:
    'Breadcrumb displays the current page location within a navigational hierarchy and allows users to navigate to ancestor pages.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomBreadcrumb } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        customSeparatorExample,
        disabledItemExample,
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
              type: 'SuvyomBreadcrumbItem[]',
              defaultValue: '[]',
              description:
                'The breadcrumb items to display in the navigation hierarchy.',
            },
            {
              name: 'separator',
              type: 'string',
              defaultValue: '/',
              description:
                'The separator displayed between breadcrumb items.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: 'Breadcrumb',
              description:
                'Accessible label applied to the navigation landmark.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomBreadcrumbItem',
              type: 'interface',
              description:
                'Breadcrumb item model containing label: string, optional url: string, and optional disabled: boolean.',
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
- The component renders a navigation landmark with an accessible label through \`ariaLabel\`.
- The breadcrumb hierarchy is represented using an ordered list.
- The final item is marked with \`aria-current="page"\`.
- Separators are hidden from assistive technologies using \`aria-hidden="true"\`.
- Items with a URL are rendered as links unless they are the final item or are disabled.
- Provide meaningful labels for each breadcrumb item so users can understand the navigation hierarchy.
      `,
    },
  ],
};
