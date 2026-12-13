import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Icon',
  description: 'Render an icon by providing a registered icon name.',
  preview: {
    type: 'icon',
    props: {
      name: 'search',
      size: 'md',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-icon name="search" />`,
            },
          ],
        },
        {
          id: 'component',
          label: 'Component',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import { SuvyomIcon } from 'suvyom';

@Component({
  standalone: true,
  imports: [SuvyomIcon],
  templateUrl: './example.html',
})
export class ExampleComponent {}`,
            },
          ],
        },
      ],
    },
  ],
};

const sizesExample: DocExample = {
  id: 'sizes',
  title: 'Icon Sizes',
  description: 'Choose from five predefined icon sizes.',
  preview: {
    type: 'icon',
    props: {
      names: ['search', 'settings', 'heart', 'star', 'check'],
      size: 'xl',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Available Sizes',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-icon name="search" size="xs" />
<suv-icon name="search" size="sm" />
<suv-icon name="search" size="md" />
<suv-icon name="search" size="lg" />
<suv-icon name="search" size="xl" />`,
            },
          ],
        },
      ],
    },
  ],
};

const accessibleExample: DocExample = {
  id: 'accessible',
  title: 'Accessible Icon',
  description:
    'Provide ariaLabel when an icon conveys meaning that must be announced by assistive technology.',
  preview: {
    type: 'icon',
    props: {
      name: 'circle-check',
      size: 'xl',
      ariaLabel: 'Completed successfully',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Accessible Name',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-icon
  name="circle-check"
  size="lg"
  ariaLabel="Completed successfully"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const decorativeExample: DocExample = {
  id: 'decorative',
  title: 'Decorative Icon',
  description:
    'When ariaLabel is omitted, the icon is hidden from assistive technology using aria-hidden.',
  preview: {
    type: 'icon',
    props: {
      name: 'heart',
      size: 'lg',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Decorative',
      codeGroups: [
        {
          id: 'template',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-icon name="heart" size="lg" />`,
            },
          ],
        },
      ],
    },
  ],
};

const availableIconsExample: DocExample = {
  id: 'available-icons',
  title: 'Available Icons',
  description:
    'These are the icon names currently registered in Suvyom. Use one of these names with the name input.',
  preview: {
    type: 'icon',
    props: {
      names: [
        'search',
        'settings',
        'plus',
        'x',
        'check',
        'menu',
        'user',
        'house',
        'chevron-down',
        'trash-2',
        'upload-cloud',
        'upload',
        'cloud-upload',
        'file',
        'file-text',
        'image',
        'folder',
        'download',
        'external-link',
        'eye',
        'eye-off',
        'chevron-left',
        'chevron-right',
        'chevron-up',
        'circle-alert',
        'info',
        'alert-triangle',
        'circle-check',
        'loader-circle',
        'calendar',
        'clock',
        'filter',
        'list-filter',
        'arrow-up-down',
        'grip-vertical',
        'more-horizontal',
        'ellipsis',
        'copy',
        'pencil',
        'save',
        'refresh-cw',
        'rotate-ccw',
        'star',
        'heart',
        'minus',
        'chevron-up-down',
      ],
      size: 'lg',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Icon Names',
      codeGroups: [
        {
          id: 'names',
          label: 'Available Names',
          files: [
            {
              fileName: 'icon-names.ts',
              language: 'typescript',
              code: `import { SUVYOM_ICON_NAMES } from 'suvyom';

// Use a registered name:
const iconName = 'search';

// Or inspect the complete registry:
console.log(SUVYOM_ICON_NAMES);`,
            },
          ],
        },
      ],
    },
  ],
};

export const ICONS_DOCS: DocPage = {
  title: 'Icon',
  description:
    'A lightweight icon component powered by Lucide icons, with predefined sizes and accessible labeling.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomIcon } from 'suvyom';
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
        accessibleExample,
        decorativeExample,
        availableIconsExample,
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
              name: 'name',
              type: 'SuvyomIconName',
              description:
                'Required registered icon name. The value must exist in SUVYOM_ICON_NAMES.',
            },
            {
              name: 'size',
              type: 'SuvyomIconSize',
              defaultValue: 'md',
              description: 'Icon size: xs, sm, md, lg, or xl.',
            },
            {
              name: 'ariaLabel',
              type: 'string | undefined',
              description:
                'Optional accessible name. When provided, the host receives role="img" and the given aria-label.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomIconName',
              type: 'type',
              description:
                'Union type containing all registered icon names from SUVYOM_ICON_NAMES.',
            },
            {
              name: 'SuvyomIconSize',
              type: 'type',
              description: 'The supported sizes: xs, sm, md, lg, and xl.',
            },
            {
              name: 'SUVYOM_ICON_NAMES',
              type: 'readonly array',
              description: 'The complete list of registered icon names.',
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
- Use \`ariaLabel\` when the icon communicates meaningful information.
- Omit \`ariaLabel\` when the icon is decorative; the component sets \`aria-hidden="true"\`.
- When \`ariaLabel\` is provided, the host element receives \`role="img"\`.
- When using an icon inside a button, provide an accessible name on the button itself as well.
      `,
    },
  ],
};
