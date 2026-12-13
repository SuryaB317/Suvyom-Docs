
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Enter a value and press Enter to create a tag.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Skills',
      placeholder: 'Add a skill...',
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
              code: `<suv-input-tags
  label="Skills"
  placeholder="Add a skill..."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const sizesExample: DocExample = {
  id: 'sizes',
  title: 'Sizes',
  description: 'Choose between small, medium, and large input sizes.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Technologies',
      size: 'md',
    },
  },
  variants: [
    {
      id: 'small',
      label: 'Small',
      codeGroups: [
        {
          id: 'small-size',
          label: 'Small',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags label="Technologies" size="sm" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'medium',
      label: 'Medium',
      codeGroups: [
        {
          id: 'medium-size',
          label: 'Medium',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags label="Technologies" size="md" />`,
            },
          ],
        },
      ],
    },
    {
      id: 'large',
      label: 'Large',
      codeGroups: [
        {
          id: 'large-size',
          label: 'Large',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags label="Technologies" size="lg" />`,
            },
          ],
        },
      ],
    },
  ],
};

const maxTagsExample: DocExample = {
  id: 'max-tags',
  title: 'Maximum Tags',
  description: 'Limit the total number of tags users can add.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Interests',
      maxTags: 5,
      helperText: 'You can add up to 5 tags.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'max-tags-usage',
          label: 'Maximum tags',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Interests"
  [maxTags]="5"
  helperText="You can add up to 5 tags."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const lengthExample: DocExample = {
  id: 'length',
  title: 'Tag Length',
  description: 'Set minimum and maximum character lengths for individual tags.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Keywords',
      minLength: 2,
      maxLength: 12,
      helperText: 'Each tag must contain 2 to 12 characters.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'length-usage',
          label: 'Tag length',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Keywords"
  [minLength]="2"
  [maxLength]="12"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const separatorsExample: DocExample = {
  id: 'separators',
  title: 'Custom Separators',
  description: 'Configure which characters separate tags during text entry and paste.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Keywords',
      separators: [',', ';'],
      helperText: 'Separate tags with commas or semicolons.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'separators-usage',
          label: 'Custom separators',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Keywords"
  [separators]="[',', ';']"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const duplicatesExample: DocExample = {
  id: 'duplicates',
  title: 'Allow Duplicates',
  description: 'Allow users to add the same tag more than once.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Tags',
      allowDuplicates: true,
      helperText: 'Duplicate values are allowed.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'duplicates-usage',
          label: 'Allow duplicates',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Tags"
  [allowDuplicates]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const addOnBlurExample: DocExample = {
  id: 'add-on-blur',
  title: 'Add on Blur',
  description: 'Automatically add the current text as a tag when the input loses focus.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Tags',
      addOnBlur: true,
      helperText: 'Type a tag and move focus away to add it.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'add-on-blur-usage',
          label: 'Add on blur',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Tags"
  [addOnBlur]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledExample: DocExample = {
  id: 'disabled',
  title: 'Disabled State',
  description: 'Prevent users from adding or removing tags.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Technologies',
      disabled: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-usage',
          label: 'Disabled',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Technologies"
  [disabled]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const readonlyExample: DocExample = {
  id: 'readonly',
  title: 'Readonly State',
  description: 'Display existing tags without allowing modifications.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Technologies',
      readonly: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'readonly-usage',
          label: 'Readonly',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Technologies"
  [readonly]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const requiredExample: DocExample = {
  id: 'required',
  title: 'Required State',
  description: 'Mark the tag input as required.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Skills',
      required: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'required-usage',
          label: 'Required',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Skills"
  [required]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const invalidExample: DocExample = {
  id: 'invalid',
  title: 'Invalid State',
  description: 'Display validation styling and an error message.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Skills',
      invalid: true,
      errorMessage: 'Please add at least one valid skill.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'invalid-usage',
          label: 'Invalid',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Skills"
  [invalid]="true"
  errorMessage="Please add at least one valid skill."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const helperTextExample: DocExample = {
  id: 'helper-text',
  title: 'Helper Text',
  description: 'Provide additional guidance below the tag input.',
  preview: {
    type: 'input-tags',
    props: {
      label: 'Skills',
      helperText: 'Press Enter or use a comma to add each skill.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'helper-usage',
          label: 'Helper text',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-input-tags
  label="Skills"
  helperText="Press Enter or use a comma to add each skill."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

export const INPUT_TAGS_DOCS: DocPage = {
  title: 'Input Tags',
  description:
    'Input Tags lets users enter and manage multiple text values as individual tags, with support for custom separators, paste handling, duplicate prevention, and configurable limits.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomInputTags } from 'suvyom';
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
        maxTagsExample,
        lengthExample,
        separatorsExample,
        duplicatesExample,
        addOnBlurExample,
        disabledExample,
        readonlyExample,
        requiredExample,
        invalidExample,
        helperTextExample,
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
            { name: 'label', type: 'string', defaultValue: "''", description: 'Label displayed above the tag input.' },
            { name: 'placeholder', type: 'string', defaultValue: "'Add a tag...'", description: 'Placeholder displayed when no tags have been entered.' },
            { name: 'helperText', type: 'string', defaultValue: "''", description: 'Helper message displayed below the control.' },
            { name: 'errorMessage', type: 'string', defaultValue: "''", description: 'Validation message displayed when invalid.' },
            { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Controls the tag input size.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables adding and removing tags.' },
            { name: 'readonly', type: 'boolean', defaultValue: 'false', description: 'Prevents tag modifications.' },
            { name: 'required', type: 'boolean', defaultValue: 'false', description: 'Marks the tag input as required.' },
            { name: 'invalid', type: 'boolean', defaultValue: 'false', description: 'Applies invalid styling.' },
            { name: 'inputId', type: 'string', defaultValue: "'suvyom-tags'", description: 'ID assigned to the text input.' },
            { name: 'name', type: 'string', defaultValue: "''", description: 'Native input name.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "'Tags'", description: 'Accessible label for the text input.' },
            { name: 'maxTags', type: 'number | null', defaultValue: 'null', description: 'Maximum number of tags allowed.' },
            { name: 'minLength', type: 'number', defaultValue: '1', description: 'Minimum character length for an individual tag.' },
            { name: 'maxLength', type: 'number | null', defaultValue: 'null', description: 'Maximum character length for an individual tag.' },
            { name: 'allowDuplicates', type: 'boolean', defaultValue: 'false', description: 'Allows duplicate tag values when enabled.' },
            { name: 'addOnBlur', type: 'boolean', defaultValue: 'false', description: 'Adds the current value as a tag when the input loses focus.' },
            { name: 'separators', type: 'string[]', defaultValue: "[' , ']", description: 'Characters used to separate tags during typing and paste.' },
            { name: 'trimWhitespace', type: 'boolean', defaultValue: 'true', description: 'Trims whitespace from tag values before adding.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'tagsChange', type: 'string[]', description: 'Emits the updated tags array.' },
            { name: 'tagAdded', type: 'string', description: 'Emits the tag that was added.' },
            { name: 'tagRemoved', type: 'string', description: 'Emits the tag that was removed.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'tags', type: 'string[]', description: 'Current list of tags, managed through ControlValueAccessor.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'writeValue', type: 'void', description: 'Writes an array of tags from Angular Forms.' },
            { name: 'registerOnChange', type: 'void', description: 'Registers the tags change callback.' },
            { name: 'registerOnTouched', type: 'void', description: 'Registers the touched callback.' },
            { name: 'setDisabledState', type: 'void', description: 'Updates the disabled state through Angular Forms.' },
            { name: 'addCurrentTag', type: 'void', description: 'Adds the current input value as a tag.' },
            { name: 'addTag', type: 'void', description: 'Adds a supplied string as a tag when validation rules permit.' },
            { name: 'removeTag', type: 'void', description: 'Removes a tag by its index.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- The text input has an accessible name through ariaLabel.
- The label is associated with the input using inputId.
- Invalid and required states are exposed through ARIA attributes.
- Helper and error messages are associated using aria-describedby.
- Each remove button has an accessible name identifying the tag being removed.
- Enter adds the current tag.
- Backspace removes the last tag when the input is empty.
- Disabled and readonly states prevent tag modifications.
- Use a meaningful label and accessible name for the tag input.
      `,
    },
  ],
};
