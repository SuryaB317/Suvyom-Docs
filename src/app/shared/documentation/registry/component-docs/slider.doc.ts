
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A slider for selecting a single numeric value.',
  preview: {
    type: 'slider',
    props: {
      min: 0,
      max: 100,
      step: 1,
      showValue: true,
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
              code: `<suv-slider
  [(ngModel)]="value"
  [min]="0"
  [max]="100"
  [step]="1"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const tooltipExample: DocExample = {
  id: 'tooltip',
  title: 'Tooltip',
  description: 'Display the current value above the slider thumb.',
  preview: {
    type: 'slider',
    props: {
      showTooltip: true,
      showValue: false,
    },
  },
  variants: [
    {
      id: 'tooltip',
      label: 'Tooltip',
      codeGroups: [
        {
          id: 'tooltip-usage',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-slider
  [(ngModel)]="value"
  [showTooltip]="true"
  [showValue]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const marksExample: DocExample = {
  id: 'marks',
  title: 'Marks',
  description: 'Show numeric marks along the slider track.',
  preview: {
    type: 'slider',
    props: {
      min: 0,
      max: 100,
      step: 10,
      showMarks: true,
      marks: [0, 20, 40, 60, 80, 100],
      showValue: true,
    },
  },
  variants: [
    {
      id: 'marks',
      label: 'Marks',
      codeGroups: [
        {
          id: 'marks-usage',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-slider
  [(ngModel)]="value"
  [min]="0"
  [max]="100"
  [step]="10"
  [showMarks]="true"
  [marks]="[0, 20, 40, 60, 80, 100]"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const rangeExample: DocExample = {
  id: 'range',
  title: 'Range',
  description: 'Allow users to select a minimum and maximum value.',
  preview: {
    type: 'slider',
    props: {
      range: true,
      min: 0,
      max: 100,
      showValue: true,
    },
  },
  variants: [
    {
      id: 'range',
      label: 'Range',
      codeGroups: [
        {
          id: 'range-usage',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-slider
  [(ngModel)]="range"
  [range]="true"
  [min]="0"
  [max]="100"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const sizeExample: DocExample = {
  id: 'sizes',
  title: 'Sizes',
  description: 'Choose between small, medium, and large slider sizes.',
  preview: {
    type: 'slider',
    props: {
      size: 'lg',
      showValue: true,
    },
  },
  variants: [
    {
      id: 'sizes',
      label: 'Sizes',
      codeGroups: [
        {
          id: 'sizes-usage',
          label: 'Template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-slider [(ngModel)]="smallValue" size="sm" />
<suv-slider [(ngModel)]="mediumValue" size="md" />
<suv-slider [(ngModel)]="largeValue" size="lg" />`,
            },
          ],
        },
      ],
    },
  ],
};

export const SLIDER_DOCS: DocPage = {
  title: 'Slider',
  description:
    'Slider lets users select a numeric value or a range of values by moving a thumb along a track.',
  sections: [
  {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { FormsModule } from '@angular/forms';
import { SuvyomSlider } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        tooltipExample,
        marksExample,
        rangeExample,
        sizeExample,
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
            { name: 'min', type: 'number', defaultValue: '0', description: 'Minimum selectable value.' },
            { name: 'max', type: 'number', defaultValue: '100', description: 'Maximum selectable value.' },
            { name: 'step', type: 'number', defaultValue: '1', description: 'Increment between selectable values.' },
            { name: 'range', type: 'boolean', defaultValue: 'false', description: 'Enables two-thumb range selection.' },
            { name: 'orientation', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: 'Controls the slider orientation.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables user interaction.' },
            { name: 'readonly', type: 'boolean', defaultValue: 'false', description: 'Makes the single-value slider read-only.' },
            { name: 'showValue', type: 'boolean', defaultValue: 'true', description: 'Displays the selected value beside the track.' },
            { name: 'showTooltip', type: 'boolean', defaultValue: 'false', description: 'Displays the selected value in a tooltip.' },
            { name: 'showMarks', type: 'boolean', defaultValue: 'false', description: 'Displays marks along the track.' },
            { name: 'marks', type: 'number[]', defaultValue: '[]', description: 'Numeric positions to display as marks.' },
            { name: 'label', type: 'string', defaultValue: "''", description: 'Displays a label above the slider.' },
            { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Controls the slider size.' },
            { name: 'inputId', type: 'string', description: 'Sets the input element ID.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "''", description: 'Provides an accessible name for the slider input.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'valueChange', type: 'SuvyomSliderValue', description: 'Emits the updated numeric value or range whenever the selection changes.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'SuvyomSliderValue', type: 'number | [number, number]', description: 'Value type for single-value and range selection.' },
            { name: 'SuvyomSliderOrientation', type: "'horizontal' | 'vertical'", description: 'Supported slider orientations.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `- Provide an accessible name using ariaLabel or label.
- The slider uses native range inputs, retaining keyboard interaction supported by the browser.
- Use disabled when the control should not be interactive.
- For range selection, provide meaningful minimum and maximum accessible names.
- Ensure the slider has sufficient visual contrast and a visible focus indicator.`,
    },
  ],
};
