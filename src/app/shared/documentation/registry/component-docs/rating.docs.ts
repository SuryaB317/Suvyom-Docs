
import { DocExample, DocPage } from '../../models';

const basic: DocExample = {
  id: 'basic',
  title: 'Basic Rating',
  description: 'Allow users to select a rating using stars.',
  preview: {
    type: 'rating',
    props: {
      label: 'Rate your experience',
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
              code: `<suv-rating
  label="Rate your experience"
  [showValue]="true"
  [(ngModel)]="rating"
></suv-rating>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `rating = 3;`,
            },
          ],
        },
      ],
    },
  ],
};

const customMax: DocExample = {
  id: 'custom-max',
  title: 'Custom Maximum',
  description: 'Configure the maximum number of rating items.',
  preview: {
    type: 'rating',
    props: {
      max: 10,
      value: 7,
      showValue: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Maximum 10',
      codeGroups: [
        {
          id: 'custom-max',
          label: 'Custom maximum',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-rating
  [max]="10"
  [showValue]="true"
  [(ngModel)]="rating"
></suv-rating>`,
            },
          ],
        },
      ],
    },
  ],
};

const halfRating: DocExample = {
  id: 'half-rating',
  title: 'Half Rating',
  description: 'Enable half-step rating values.',
  preview: {
    type: 'rating',
    props: {
      allowHalf: true,
      value: 3.5,
      showValue: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Half rating',
      codeGroups: [
        {
          id: 'half-rating',
          label: 'Half rating',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-rating
  [allowHalf]="true"
  [showValue]="true"
  [(ngModel)]="rating"
></suv-rating>`,
            },
          ],
        },
      ],
    },
  ],
};

const heartRating: DocExample = {
  id: 'heart-rating',
  title: 'Heart Rating',
  description: 'Use heart icons instead of stars.',
  preview: {
    type: 'rating',
    props: {
      icon: 'heart',
      value: 4,
      showValue: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Heart',
      codeGroups: [
        {
          id: 'heart-rating',
          label: 'Heart rating',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-rating
  icon="heart"
  [showValue]="true"
  [(ngModel)]="rating"
></suv-rating>`,
            },
          ],
        },
      ],
    },
  ],
};

const sizes: DocExample = {
  id: 'sizes',
  title: 'Sizes',
  description: 'Choose between small, medium, and large rating controls.',
  preview: {
    type: 'rating',
    props: {
      size: 'lg',
      value: 4,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Large',
      codeGroups: [
        {
          id: 'sizes',
          label: 'Rating size',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-rating
  size="lg"
  [(ngModel)]="rating"
></suv-rating>`,
            },
          ],
        },
      ],
    },
  ],
};

const showValue: DocExample = {
  id: 'show-value',
  title: 'Display Rating Value',
  description: 'Display the current rating alongside the icons.',
  preview: {
    type: 'rating',
    props: {
      showValue: true,
      value: 4,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Show value',
      codeGroups: [
        {
          id: 'show-value',
          label: 'Display value',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-rating
  [showValue]="true"
  [(ngModel)]="rating"
></suv-rating>`,
            },
          ],
        },
      ],
    },
  ],
};

const readonly: DocExample = {
  id: 'readonly',
  title: 'Readonly',
  description: 'Display a rating without allowing changes.',
  preview: {
    type: 'rating',
    props: {
      readonly: true,
      value: 4,
      showValue: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Readonly',
      codeGroups: [
        {
          id: 'readonly',
          label: 'Readonly rating',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-rating
  [readonly]="true"
  [showValue]="true"
  [(ngModel)]="rating"
></suv-rating>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabled: DocExample = {
  id: 'disabled',
  title: 'Disabled',
  description: 'Prevent users from interacting with the rating control.',
  preview: {
    type: 'rating',
    props: {
      disabled: true,
      value: 3,
      showValue: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Disabled',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled rating',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-rating
  [disabled]="true"
  [showValue]="true"
  [(ngModel)]="rating"
></suv-rating>`,
            },
          ],
        },
      ],
    },
  ],
};

const clearRating: DocExample = {
  id: 'clear-rating',
  title: 'Disable Clear',
  description: 'Prevent users from clearing an existing rating.',
  preview: {
    type: 'rating',
    props: {
      allowClear: false,
      value: 3,
      showValue: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Clear disabled',
      codeGroups: [
        {
          id: 'clear-rating',
          label: 'Disable clear',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-rating
  [allowClear]="false"
  [showValue]="true"
  [(ngModel)]="rating"
></suv-rating>`,
            },
          ],
        },
      ],
    },
  ],
};

export const RATING_DOCS: DocPage = {
  title: 'Rating',
  description:
    'Rating allows users to provide a numerical score using star or heart icons. It supports configurable maximum values, half-step values, readonly and disabled states, and Angular Forms integration.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomRating } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basic,
        customMax,
        halfRating,
        heartRating,
        sizes,
        showValue,
        readonly,
        disabled,
        clearRating,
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
              name: 'max',
              type: 'number',
              defaultValue: '5',
              description: 'Maximum number of rating items.',
            },
            {
              name: 'allowHalf',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Allows half-step rating values.',
            },
            {
              name: 'allowClear',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Allows users to clear an existing rating by selecting it again.',
            },
            {
              name: 'readonly',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Prevents changes while displaying the current rating.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables rating interaction.',
            },
            {
              name: 'size',
              type: "'sm' | 'md' | 'lg'",
              defaultValue: "'md'",
              description: 'Controls the rating item size.',
            },
            {
              name: 'label',
              type: 'string',
              defaultValue: "''",
              description: 'Optional label displayed before the rating control.',
            },
            {
              name: 'showValue',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Displays the current rating value.',
            },
            {
              name: 'cancelLabel',
              type: 'string',
              defaultValue: "'Clear rating'",
              description: 'Text displayed on the clear-rating button.',
            },
            {
              name: 'icon',
              type: "'star' | 'heart'",
              defaultValue: "'star'",
              description: 'Selects the rating icon.',
            },
            {
              name: 'inputId',
              type: 'string',
              description: 'Identifier used by the rating label.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: "'Rating'",
              description: 'Accessible label for the rating control.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'valueChange',
              type: 'number',
              description: 'Emits whenever the rating value changes.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'value',
              type: 'number',
              description: 'Current rating value, managed internally and exposed through ControlValueAccessor.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'writeValue',
              type: '(value: number | null) => void',
              description: 'Writes a value from Angular Forms into the rating control.',
            },
            {
              name: 'registerOnChange',
              type: '(fn: (value: number) => void) => void',
              description: 'Registers the Angular Forms change callback.',
            },
            {
              name: 'registerOnTouched',
              type: '(fn: () => void) => void',
              description: 'Registers the Angular Forms touched callback.',
            },
            {
              name: 'setDisabledState',
              type: '(disabled: boolean) => void',
              description: 'Updates the disabled state through Angular Forms.',
            },
            {
              name: 'setRating',
              type: '(value: number) => void',
              description: 'Sets the selected rating.',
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
- The rating control uses a radiogroup role.
- Each rating button has a radio role and an accessible label.
- The label is associated with the rating control using aria-labelledby.
- Use ariaLabel when no visible label is provided.
- Keyboard users can use Arrow keys to increase or decrease the rating.
- Home moves the rating to zero and End moves it to the maximum.
- Readonly and disabled states prevent rating changes.
      `,
    },
  ],
};
