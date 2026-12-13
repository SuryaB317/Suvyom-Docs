
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Divider',
  description: 'A simple horizontal divider separating content sections.',
  preview: {
    type: 'divider',
    props: {
      orientation: 'horizontal',
      type: 'solid',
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
              code: `<p>First section</p>

<suv-divider />

<p>Second section</p>`,
            },
          ],
        },
      ],
    },
  ],
};

const orientationExample: DocExample = {
  id: 'orientation',
  title: 'Orientation',
  description: 'Use horizontal or vertical dividers to separate content.',
  preview: {
    type: 'divider',
    props: {
      orientation: 'vertical',
      spacing: '0',
    },
  },
  variants: [
    {
      id: 'horizontal',
      label: 'Horizontal',
      codeGroups: [
        {
          id: 'horizontal-code',
          label: 'Horizontal divider',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider orientation="horizontal" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'vertical',
      label: 'Vertical',
      codeGroups: [
        {
          id: 'vertical-code',
          label: 'Vertical divider',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<div class="flex items-center">
  <span>First</span>
  <suv-divider orientation="vertical" />
  <span>Second</span>
</div>`,
            },
          ],
        },
      ],
    },
  ],
};

const typeExample: DocExample = {
  id: 'type',
  title: 'Divider Types',
  description: 'Choose solid, dashed, or dotted line styles.',
  preview: {
    type: 'divider',
    props: {
      type: 'dashed',
    },
  },
  variants: [
    {
      id: 'solid',
      label: 'Solid',
      codeGroups: [
        {
          id: 'solid-code',
          label: 'Solid',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider type="solid" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'dashed',
      label: 'Dashed',
      codeGroups: [
        {
          id: 'dashed-code',
          label: 'Dashed',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider type="dashed" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'dotted',
      label: 'Dotted',
      codeGroups: [
        {
          id: 'dotted-code',
          label: 'Dotted',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider type="dotted" />`,
            },
          ],
        },
      ],
    },
  ],
};

const labelExample: DocExample = {
  id: 'label',
  title: 'Divider with Label',
  description: 'Display a label in the divider.',
  preview: {
    type: 'divider',
    props: {
      label: 'OR',
      align: 'center',
    },
  },
  variants: [
    {
      id: 'center',
      label: 'Center',
      codeGroups: [
        {
          id: 'center-code',
          label: 'Centered label',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider label="OR" align="center" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'start',
      label: 'Start',
      codeGroups: [
        {
          id: 'start-code',
          label: 'Start aligned',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider label="Section" align="start" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'end',
      label: 'End',
      codeGroups: [
        {
          id: 'end-code',
          label: 'End aligned',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider label="Continue" align="end" />`,
            },
          ],
        },
      ],
    },
  ],
};

const projectedContentExample: DocExample = {
  id: 'projected-content',
  title: 'Custom Projected Content',
  description: 'Project custom content into the divider when no label input is provided.',
  preview: {
    type: 'divider',
    props: {
      projectedContent: 'Continue with',
      align: 'center',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Projected content',
      codeGroups: [
        {
          id: 'projected-content-code',
          label: 'Content projection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider align="center">
  <span>Continue with</span>
</suv-divider>`,
            },
          ],
        },
      ],
    },
  ],
};

const appearanceExample: DocExample = {
  id: 'appearance',
  title: 'Custom Appearance',
  description: 'Customize the divider color and line thickness.',
  preview: {
    type: 'divider',
    props: {
      color: '#6366f1',
      thickness: 2,
      gap: '1rem',
      spacing: '1.5rem',
    },
  },
  variants: [
    {
      id: 'custom-color',
      label: 'Custom Color',
      codeGroups: [
        {
          id: 'color-code',
          label: 'Custom color',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider color="#6366f1" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'thickness',
      label: 'Thickness',
      codeGroups: [
        {
          id: 'thickness-code',
          label: 'Custom thickness',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider thickness="2" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'spacing',
      label: 'Spacing',
      codeGroups: [
        {
          id: 'spacing-code',
          label: 'Custom spacing',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-divider
  gap="1rem"
  spacing="1.5rem"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const DIVIDER_DOCS: DocPage = {
  title: 'Divider',
  description:
    'A visual separator for dividing content into clear sections, with configurable orientation, line styles, labels, and appearance.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomDivider } from 'suvyom';
\`\`\`
`,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        orientationExample,
        typeExample,
        labelExample,
        projectedContentExample,
        appearanceExample,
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
              type: 'SuvyomDividerOrientation',
              defaultValue: 'horizontal',
              description: 'Controls the divider orientation.',
            },
            {
              name: 'type',
              type: 'SuvyomDividerType',
              defaultValue: 'solid',
              description: 'Controls the line style.',
            },
            {
              name: 'align',
              type: 'SuvyomDividerAlign',
              defaultValue: 'center',
              description: 'Controls the alignment of the label or projected content.',
            },
            {
              name: 'label',
              type: 'string',
              defaultValue: "''",
              description: 'Optional text displayed inside the divider.',
            },
            {
              name: 'color',
              type: 'string | null',
              defaultValue: 'null',
              description: 'Custom divider line color.',
            },
            {
              name: 'thickness',
              type: 'number',
              defaultValue: '1',
              description: 'Controls the divider line thickness in pixels.',
            },
            {
              name: 'gap',
              type: 'string',
              defaultValue: "'0.75rem'",
              description: 'Controls the gap around the divider content.',
            },
            {
              name: 'spacing',
              type: 'string',
              defaultValue: "'1rem'",
              description: 'Controls the divider spacing.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Separator'",
              description: 'Accessible label applied to the separator.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomDividerOrientation',
              type: "'horizontal' | 'vertical'",
              description: 'Available divider orientations.',
            },
            {
              name: 'SuvyomDividerType',
              type: "'solid' | 'dashed' | 'dotted'",
              description: 'Available divider line styles.',
            },
            {
              name: 'SuvyomDividerAlign',
              type: "'start' | 'center' | 'end'",
              description: 'Available content alignment options.',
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
- The divider uses the semantic \`separator\` role.
- The \`aria-orientation\` attribute reflects the selected orientation.
- Use \`ariaLabel\` when a descriptive accessible name is needed.
- Decorative divider lines are hidden from assistive technologies.
- Maintain sufficient contrast between the divider and its surrounding background.
`,
    },
  ],
};
