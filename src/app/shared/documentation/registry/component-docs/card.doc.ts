
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Card',
  description: 'A simple card with a title, subtitle, and projected content.',
  preview: {
    type: 'card',
    props: {
      title: 'Getting Started',
      subtitle: 'Welcome to Suvyom UI',
      content: 'Build reusable interfaces with flexible and customizable components.',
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
              code: `<suv-card
  title="Getting Started"
  subtitle="Welcome to Suvyom UI"
>
  Build reusable interfaces with flexible and customizable components.
</suv-card>`,
            },
          ],
        },
      ],
    },
  ],
};

const variantsExample: DocExample = {
  id: 'variants',
  title: 'Card Variants',
  description: 'Choose between outlined, elevated, and filled appearances.',
  preview: {
    type: 'card',
    props: {
      title: 'Card Variants',
      content: 'The visual appearance can be changed using the variant input.',
      variant: 'elevated',
    },
  },
  variants: [
    {
      id: 'outlined',
      label: 'Outlined',
      codeGroups: [
        {
          id: 'outlined-code',
          label: 'Outlined',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-card variant="outlined" title="Outlined Card">
  Card content goes here.
</suv-card>`,
            },
          ],
        },
      ],
    },
    {
      id: 'elevated',
      label: 'Elevated',
      codeGroups: [
        {
          id: 'elevated-code',
          label: 'Elevated',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-card variant="elevated" title="Elevated Card">
  Card content goes here.
</suv-card>`,
            },
          ],
        },
      ],
    },
    {
      id: 'filled',
      label: 'Filled',
      codeGroups: [
        {
          id: 'filled-code',
          label: 'Filled',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-card variant="filled" title="Filled Card">
  Card content goes here.
</suv-card>`,
            },
          ],
        },
      ],
    },
  ],
};

const colorsExample: DocExample = {
  id: 'colors',
  title: 'Semantic Colors',
  description: 'Apply semantic color accents to communicate different meanings.',
  preview: {
    type: 'card',
    props: {
      title: 'Success',
      content: 'Your changes have been saved successfully.',
      color: 'success',
      variant: 'filled',
    },
  },
  variants: [
    {
      id: 'primary',
      label: 'Primary',
      codeGroups: [
        {
          id: 'primary-code',
          label: 'Primary',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-card color="primary" title="Primary Card">
  Primary content.
</suv-card>`,
            },
          ],
        },
      ],
    },
    {
      id: 'success',
      label: 'Success',
      codeGroups: [
        {
          id: 'success-code',
          label: 'Success',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-card color="success" variant="filled" title="Success">
  Your changes have been saved successfully.
</suv-card>`,
            },
          ],
        },
      ],
    },
    {
      id: 'warning',
      label: 'Warning',
      codeGroups: [
        {
          id: 'warning-code',
          label: 'Warning',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-card color="warning" title="Warning">
  Please review the information before continuing.
</suv-card>`,
            },
          ],
        },
      ],
    },
    {
      id: 'danger',
      label: 'Danger',
      codeGroups: [
        {
          id: 'danger-code',
          label: 'Danger',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-card color="danger" title="Danger">
  This action requires your attention.
</suv-card>`,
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
  description: 'Control the internal spacing of the card.',
  preview: {
    type: 'card',
    props: {
      title: 'Medium Padding',
      content: 'Adjust the card spacing using the padding input.',
      padding: 'md',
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
              code: `<suv-card title="No Padding" padding="none">
  Card content.
</suv-card>`,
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
              code: `<suv-card title="Small Padding" padding="sm">
  Card content.
</suv-card>`,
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
              code: `<suv-card title="Large Padding" padding="lg">
  Card content.
</suv-card>`,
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
  description: 'Configure the card corner radius.',
  preview: {
    type: 'card',
    props: {
      title: 'Rounded Card',
      content: 'This card uses a large corner radius.',
      radius: 'lg',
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
              code: `<suv-card radius="none" title="Square Corners">
  Card content.
</suv-card>`,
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
              code: `<suv-card radius="sm" title="Small Radius">
  Card content.
</suv-card>`,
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
              code: `<suv-card radius="lg" title="Large Radius">
  Card content.
</suv-card>`,
            },
          ],
        },
      ],
    },
  ],
};

const projectedContentExample: DocExample = {
  id: 'projected-content',
  title: 'Content Projection',
  description: 'Place custom content in the card header, media, content, and footer areas.',
  preview: {
    type: 'card',
    props: {
      title: 'Project Overview',
      subtitle: 'Custom projected sections',
      content: 'This is the main card content.',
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
              code: `<suv-card title="Project Overview" subtitle="Custom projected sections">
  <div suv-card-header>
    Additional header content
  </div>

  <div suv-card-media>
    <img src="assets/project-banner.jpg" alt="Project banner" />
  </div>

  <div suv-card-content>
    This is the main card content.
  </div>

  <div suv-card-footer>
    Last updated: Today
  </div>
</suv-card>`,
            },
          ],
        },
      ],
    },
  ],
};

const customColorsExample: DocExample = {
  id: 'custom-colors',
  title: 'Custom Colors',
  description: 'Override the card background, border, and text colors.',
  preview: {
    type: 'card',
    props: {
      title: 'Custom Styled Card',
      content: 'Use custom color inputs to match your application design.',
      backgroundColor: '#eef2ff',
      borderColor: '#6366f1',
      textColor: '#312e81',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom colors',
      codeGroups: [
        {
          id: 'custom-colors-code',
          label: 'Custom color overrides',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-card
  title="Custom Styled Card"
  backgroundColor="#eef2ff"
  borderColor="#6366f1"
  textColor="#312e81"
>
  Use custom color inputs to match your application design.
</suv-card>`,
            },
          ],
        },
      ],
    },
  ],
};

export const CARD_DOCS: DocPage = {
  title: 'Card',
  description:
    'A flexible content container with configurable appearance, semantic colors, spacing, and content projection.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomCard } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        variantsExample,
        colorsExample,
        paddingExample,
        radiusExample,
        projectedContentExample,
        customColorsExample,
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
              name: 'variant',
              type: 'SuvyomCardVariant',
              defaultValue: 'outlined',
              description: 'Controls the visual appearance of the card.',
            },
            {
              name: 'color',
              type: 'SuvyomCardColor',
              defaultValue: 'primary',
              description: 'Sets the semantic accent color.',
            },
            {
              name: 'padding',
              type: 'SuvyomCardPadding',
              defaultValue: 'md',
              description: 'Controls the internal spacing.',
            },
            {
              name: 'radius',
              type: 'SuvyomCardRadius',
              defaultValue: 'md',
              description: 'Controls the corner radius.',
            },
            {
              name: 'title',
              type: 'string',
              defaultValue: "''",
              description: 'Optional heading displayed in the card.',
            },
            {
              name: 'subtitle',
              type: 'string',
              defaultValue: "''",
              description: 'Optional supporting text displayed below the title.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "''",
              description: 'Optional accessible label applied to the card article.',
            },
            {
              name: 'backgroundColor',
              type: 'string | null',
              defaultValue: 'null',
              description: 'Overrides the card background color.',
            },
            {
              name: 'borderColor',
              type: 'string | null',
              defaultValue: 'null',
              description: 'Overrides the card border color.',
            },
            {
              name: 'textColor',
              type: 'string | null',
              defaultValue: 'null',
              description: 'Overrides the card text color.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomCardVariant',
              type: "'outlined' | 'elevated' | 'filled'",
              description: 'Available card appearance variants.',
            },
            {
              name: 'SuvyomCardColor',
              type: "'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'neutral'",
              description: 'Available semantic accent colors.',
            },
            {
              name: 'SuvyomCardPadding',
              type: "'none' | 'sm' | 'md' | 'lg'",
              description: 'Available card padding options.',
            },
            {
              name: 'SuvyomCardRadius',
              type: "'none' | 'sm' | 'md' | 'lg'",
              description: 'Available card corner radius options.',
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
- The card uses a semantic \`article\` element.
- Use \`ariaLabel\` when the card needs an explicit accessible label.
- Provide meaningful alternative text for images placed in the media area.
- Use appropriate heading levels in projected content to preserve document structure.
- Ensure custom background and text color combinations maintain sufficient contrast.
`,
    },
  ],
};
