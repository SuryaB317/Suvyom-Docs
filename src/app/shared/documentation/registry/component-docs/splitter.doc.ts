
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Splitter',
  description: 'Divide a container into two resizable panels.',
  preview: {
    type: 'splitter',
    props: {
      orientation: 'horizontal',
      value: 50,
      beforeContent: 'Left Panel',
      afterContent: 'Right Panel',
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
              code: `<suv-splitter>
  <div suv-splitter-before>
    <p>Left Panel</p>
  </div>

  <div suv-splitter-after>
    <p>Right Panel</p>
  </div>
</suv-splitter>`,
            },
          ],
        },
      ],
    },
  ],
};

const verticalExample: DocExample = {
  id: 'vertical',
  title: 'Vertical Splitter',
  description: 'Arrange the panels vertically and resize them along the vertical axis.',
  preview: {
    type: 'splitter',
    props: {
      orientation: 'vertical',
      value: 50,
      beforeContent: 'Top Panel',
      afterContent: 'Bottom Panel',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'vertical-usage',
          label: 'Vertical orientation',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-splitter orientation="vertical">
  <div suv-splitter-before>
    <p>Top Panel</p>
  </div>

  <div suv-splitter-after>
    <p>Bottom Panel</p>
  </div>
</suv-splitter>`,
            },
          ],
        },
      ],
    },
  ],
};

const initialSizeExample: DocExample = {
  id: 'initial-size',
  title: 'Initial Panel Size',
  description: 'Set the initial percentage allocated to the first panel.',
  preview: {
    type: 'splitter',
    props: {
      value: 35,
      beforeContent: '35% Panel',
      afterContent: '65% Panel',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'initial-size-usage',
          label: 'Initial size',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-splitter [value]="35">
  <div suv-splitter-before>
    <p>First panel</p>
  </div>

  <div suv-splitter-after>
    <p>Second panel</p>
  </div>
</suv-splitter>`,
            },
          ],
        },
      ],
    },
  ],
};

const minimumSizeExample: DocExample = {
  id: 'minimum-size',
  title: 'Minimum Panel Sizes',
  description: 'Prevent either panel from becoming smaller than its configured minimum.',
  preview: {
    type: 'splitter',
    props: {
      value: 60,
      minSize: 20,
      minSizeAfter: 25,
      beforeContent: 'Minimum 20%',
      afterContent: 'Minimum 25%',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'minimum-size-usage',
          label: 'Minimum sizes',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-splitter
  [value]="60"
  [minSize]="20"
  [minSizeAfter]="25"
>
  <div suv-splitter-before>
    <p>First panel</p>
  </div>

  <div suv-splitter-after>
    <p>Second panel</p>
  </div>
</suv-splitter>`,
            },
          ],
        },
      ],
    },
  ],
};

const gutterExample: DocExample = {
  id: 'gutter',
  title: 'Gutter Size',
  description: 'Customize the width or height of the draggable divider.',
  preview: {
    type: 'splitter',
    props: {
      value: 50,
      gutterSize: 16,
      beforeContent: 'First Panel',
      afterContent: 'Second Panel',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'gutter-usage',
          label: 'Gutter size',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-splitter [gutterSize]="16">
  <div suv-splitter-before>
    <p>First panel</p>
  </div>

  <div suv-splitter-after>
    <p>Second panel</p>
  </div>
</suv-splitter>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled Splitter',
  description: 'Prevent pointer and keyboard resizing.',
  preview: {
    type: 'splitter',
    props: {
      disabled: true,
      value: 50,
      beforeContent: 'First Panel',
      afterContent: 'Second Panel',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-usage',
          label: 'Disabled splitter',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-splitter [disabled]="true">
  <div suv-splitter-before>
    <p>First panel</p>
  </div>

  <div suv-splitter-after>
    <p>Second panel</p>
  </div>
</suv-splitter>`,
            },
          ],
        },
      ],
    },
  ],
};

const controlledExample: DocExample = {
  id: 'controlled',
  title: 'Controlled Panel Size',
  description: 'Use two-way binding to track and control the first panel size.',
  preview: {
    type: 'splitter',
    props: {
      value: 40,
      beforeContent: 'First Panel',
      afterContent: 'Second Panel',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'controlled-usage',
          label: 'Two-way binding',
          files: [
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `value = 40;`,
            },
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-splitter [(value)]="value">
  <div suv-splitter-before>
    <p>First panel: {{ value }}%</p>
  </div>

  <div suv-splitter-after>
    <p>Second panel</p>
  </div>
</suv-splitter>`,
            },
          ],
        },
      ],
    },
  ],
};

export const SPLITTER_DOCS: DocPage = {
  title: 'Splitter',
  description:
    'A resizable layout component that divides a container into two panels with an adjustable gutter.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomSplitter } from 'suvyom';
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
        initialSizeExample,
        minimumSizeExample,
        gutterExample,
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
              type: 'SuvyomSplitterOrientation',
              defaultValue: "'horizontal'",
              description: 'Controls the panel arrangement: horizontal or vertical.',
            },
            {
              name: 'minSize',
              type: 'number',
              defaultValue: '10',
              description: 'Minimum percentage size of the first panel.',
            },
            {
              name: 'minSizeAfter',
              type: 'number',
              defaultValue: '10',
              description: 'Minimum percentage size of the second panel.',
            },
            {
              name: 'step',
              type: 'number',
              defaultValue: '5',
              description: 'Percentage increment used for keyboard resizing.',
            },
            {
              name: 'gutterSize',
              type: 'number',
              defaultValue: '8',
              description: 'Gutter width in pixels for horizontal orientation or height in pixels for vertical orientation.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Prevents resizing through pointer and keyboard interactions.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Resize panels'",
              description: 'Accessible label for the resize separator.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'value',
              type: 'number',
              defaultValue: '50',
              description: 'Percentage allocated to the first panel. Supports two-way binding.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomSplitterOrientation',
              type: "'horizontal' | 'vertical'",
              description: 'Available splitter orientations.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'getBeforeSize()',
              type: 'number',
              description: 'Returns the clamped percentage size of the first panel.',
            },
            {
              name: 'getMinimum()',
              type: 'number',
              description: 'Returns the minimum allowed first-panel percentage.',
            },
            {
              name: 'getMaximum()',
              type: 'number',
              description: 'Returns the maximum allowed first-panel percentage.',
            },
            {
              name: 'onKeyDown(event)',
              type: 'void',
              description: 'Handles keyboard resizing using the orientation-specific arrow keys.',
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
- The gutter uses the semantic \`separator\` role.
- The gutter is keyboard focusable.
- \`ariaLabel\` provides an accessible name for the separator.
- \`aria-orientation\` communicates the separator orientation.
- \`aria-valuenow\`, \`aria-valuemin\` and \`aria-valuemax\` expose the current and permitted values.
- Horizontal splitters support the Left and Right Arrow keys.
- Vertical splitters support the Up and Down Arrow keys.
- The disabled state is exposed through \`aria-disabled\`.
`,
    },
  ],
};
