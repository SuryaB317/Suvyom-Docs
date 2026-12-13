import { DocExample, DocPage } from "../../models";


const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description:
    'Use Checkbox to let users select or deselect an individual option.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Accept terms and conditions',
    },
    showCheckedValue: true,
    checkedValueLabel: 'Checked',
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
              fileName: 'checkbox-basic.html',
              language: 'html',
              code: `<suv-checkbox
  label="Accept terms and conditions"
  [(checked)]="accepted"
/>

@if (accepted) {
  <p>You accepted the terms and conditions.</p>
}`,
            },
            {
              fileName: 'checkbox-basic.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-basic',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-basic.html',
})
export class CheckboxBasic {
  accepted = false;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const descriptionExample: DocExample = {
  id: 'description',
  title: 'Description',
  description:
    'Add a description to provide additional information about the checkbox option.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Email notifications',
      description: 'Receive updates and announcements through email.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'description',
          label: 'Checkbox with description',
          files: [
            {
              fileName: 'checkbox-description.html',
              language: 'html',
              code: `<suv-checkbox
  label="Email notifications"
  description="Receive updates and announcements through email."
  [(checked)]="emailNotifications"
/>`,
            },
            {
              fileName: 'checkbox-description.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-description',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-description.html',
})
export class CheckboxDescription {
  emailNotifications = false;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const checkedExample: DocExample = {
  id: 'checked',
  title: 'Checked State',
  description:
    'Set the initial checked state using the checked model.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Enable notifications',
      checked: true,
    },
    showCheckedValue: true,
    checkedValueLabel: 'Checked',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'checked',
          label: 'Checked state',
          files: [
            {
              fileName: 'checkbox-checked.html',
              language: 'html',
              code: `<suv-checkbox
  label="Enable notifications"
  [(checked)]="notificationsEnabled"
/>`,
            },
            {
              fileName: 'checkbox-checked.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-checked',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-checked.html',
})
export class CheckboxChecked {
  notificationsEnabled = true;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const indeterminateExample: DocExample = {
  id: 'indeterminate',
  title: 'Indeterminate State',
  description:
    'Use the indeterminate state to represent a partially selected group of options.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Select all permissions',
      indeterminate: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'indeterminate',
          label: 'Indeterminate state',
          files: [
            {
              fileName: 'checkbox-indeterminate.html',
              language: 'html',
              code: `<suv-checkbox
  label="Select all permissions"
  [(checked)]="allSelected"
  [(indeterminate)]="partiallySelected"
/>`,
            },
            {
              fileName: 'checkbox-indeterminate.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-indeterminate',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-indeterminate.html',
})
export class CheckboxIndeterminate {
  allSelected = false;
  partiallySelected = true;
}`,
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
  description:
    'Choose between small, medium and large sizes to match the surrounding interface.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Small checkbox',
      size: 'sm',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'sizes',
          label: 'Checkbox sizes',
          files: [
            {
              fileName: 'checkbox-sizes.html',
              language: 'html',
              code: `<suv-checkbox
  label="Small checkbox"
  size="sm"
/>

<suv-checkbox
  label="Medium checkbox"
  size="md"
/>

<suv-checkbox
  label="Large checkbox"
  size="lg"
/>`,
            },
            {
              fileName: 'checkbox-sizes.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-sizes',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-sizes.html',
})
export class CheckboxSizes {}`,
            },
          ],
        },
      ],
    },
  ],
};

const filledExample: DocExample = {
  id: 'filled',
  title: 'Filled Variant',
  description:
    'Use the filled variant to display the checkbox with its filled visual style.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Filled checkbox',
      variant: 'filled',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'filled',
          label: 'Filled variant',
          files: [
            {
              fileName: 'checkbox-filled.html',
              language: 'html',
              code: `<suv-checkbox
  label="Filled checkbox"
  variant="filled"
  [(checked)]="enabled"
/>`,
            },
            {
              fileName: 'checkbox-filled.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-filled',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-filled.html',
})
export class CheckboxFilled {
  enabled = false;
}`,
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
  description:
    'Disable the checkbox to prevent users from changing its state.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Unavailable option',
      disabled: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled state',
          files: [
            {
              fileName: 'checkbox-disabled.html',
              language: 'html',
              code: `<suv-checkbox
  label="Unavailable option"
  [disabled]="true"
/>`,
            },
            {
              fileName: 'checkbox-disabled.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-disabled',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-disabled.html',
})
export class CheckboxDisabled {}`,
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
  description:
    'Use readonly to prevent changes while keeping the checkbox available for interaction and focus.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Read-only selection',
      checked: true,
      readonly: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'readonly',
          label: 'Readonly state',
          files: [
            {
              fileName: 'checkbox-readonly.html',
              language: 'html',
              code: `<suv-checkbox
  label="Read-only selection"
  [(checked)]="selected"
  [readonly]="true"
/>`,
            },
            {
              fileName: 'checkbox-readonly.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-readonly',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-readonly.html',
})
export class CheckboxReadonly {
  selected = true;
}`,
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
  description:
    'Mark the checkbox as required to indicate that the option must be selected.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'I agree to the terms',
      required: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'required',
          label: 'Required state',
          files: [
            {
              fileName: 'checkbox-required.html',
              language: 'html',
              code: `<suv-checkbox
  label="I agree to the terms"
  [required]="true"
  [(checked)]="termsAccepted"
/>`,
            },
            {
              fileName: 'checkbox-required.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-required',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-required.html',
})
export class CheckboxRequired {
  termsAccepted = false;
}`,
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
  description:
    'Display additional guidance below the checkbox.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Product updates',
      helperText: 'You can change this preference at any time.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'helper-text',
          label: 'Helper text',
          files: [
            {
              fileName: 'checkbox-helper.html',
              language: 'html',
              code: `<suv-checkbox
  label="Product updates"
  helperText="You can change this preference at any time."
  [(checked)]="productUpdates"
/>`,
            },
            {
              fileName: 'checkbox-helper.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-helper',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-helper.html',
})
export class CheckboxHelper {
  productUpdates = false;
}`,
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
  description:
    'Use the invalid state and error message to communicate validation feedback.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Accept the privacy policy',
      invalid: true,
      errorMessage: 'You must accept the privacy policy.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'invalid',
          label: 'Invalid state',
          files: [
            {
              fileName: 'checkbox-invalid.html',
              language: 'html',
              code: `<suv-checkbox
  label="Accept the privacy policy"
  [invalid]="true"
  errorMessage="You must accept the privacy policy."
  [(checked)]="privacyAccepted"
/>`,
            },
            {
              fileName: 'checkbox-invalid.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-invalid',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-invalid.html',
})
export class CheckboxInvalid {
  privacyAccepted = false;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const customContentExample: DocExample = {
  id: 'custom-content',
  title: 'Custom Content',
  description:
    'Use content projection to place custom content inside the checkbox content area.',
  preview: {
    type: 'checkbox',
    props: {
      label: 'Custom content',
      description: 'Additional projected content can be placed here.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'custom-content',
          label: 'Custom content',
          files: [
            {
              fileName: 'checkbox-custom.html',
              language: 'html',
              code: `<suv-checkbox
  label="Premium plan"
  [(checked)]="premium"
>
  <span class="plan-note">
    Includes additional features.
  </span>
</suv-checkbox>`,
            },
            {
              fileName: 'checkbox-custom.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { SuvyomCheckbox } from 'suvyom';

@Component({
  selector: 'app-checkbox-custom',
  standalone: true,
  imports: [SuvyomCheckbox],
  templateUrl: './checkbox-custom.html',
})
export class CheckboxCustom {
  premium = false;
}`,
            },
          ],
        },
      ],
    },
  ],
};

export const CHECKBOX_DOCS: DocPage = {
  title: 'Checkbox',
  description:
    'A selection control that allows users to toggle an individual option between checked and unchecked states, with support for indeterminate state, descriptions and validation feedback.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomCheckbox } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'basic',
      title: 'Basic',
      type: 'examples',
      examples: [
        basicExample,
        descriptionExample,
        checkedExample,
        indeterminateExample,
        sizesExample,
        filledExample,
        disabledExample,
        readonlyExample,
        requiredExample,
        helperTextExample,
        invalidExample,
        customContentExample,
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
              name: 'checked',
              type: 'boolean',
              description: 'Controls the checked state. Supports two-way binding.',
              defaultValue: 'false',
            },
            {
              name: 'indeterminate',
              type: 'boolean',
              description: 'Controls the indeterminate state. Supports two-way binding.',
              defaultValue: 'false',
            },
            {
              name: 'size',
              type: "'sm' | 'md' | 'lg'",
              description: 'Controls the checkbox size.',
              defaultValue: "'md'",
            },
            {
              name: 'variant',
              type: "'outlined' | 'filled'",
              description: 'Controls the visual variant.',
              defaultValue: "'outlined'",
            },
            {
              name: 'label',
              type: 'string',
              description: 'Label displayed beside the checkbox.',
              defaultValue: "''",
            },
            {
              name: 'description',
              type: 'string',
              description: 'Additional description displayed below the label.',
              defaultValue: "''",
            },
            {
              name: 'helperText',
              type: 'string',
              description: 'Helper text displayed below the checkbox.',
              defaultValue: "''",
            },
            {
              name: 'errorMessage',
              type: 'string',
              description: 'Validation error message.',
              defaultValue: "''",
            },
            {
              name: 'disabled',
              type: 'boolean',
              description: 'Disables the checkbox.',
              defaultValue: 'false',
            },
            {
              name: 'readonly',
              type: 'boolean',
              description: 'Prevents the checkbox state from being changed through user interaction.',
              defaultValue: 'false',
            },
            {
              name: 'required',
              type: 'boolean',
              description: 'Marks the checkbox as required.',
              defaultValue: 'false',
            },
            {
              name: 'invalid',
              type: 'boolean',
              description: 'Displays the invalid state.',
              defaultValue: 'false',
            },
            {
              name: 'inputId',
              type: 'string',
              description: 'ID assigned to the native checkbox input.',
              defaultValue: 'Generated unique ID',
            },
            {
              name: 'name',
              type: 'string',
              description: 'Name assigned to the native checkbox input.',
              defaultValue: "''",
            },
            {
              name: 'ariaLabel',
              type: 'string',
              description: 'Accessible label for the checkbox.',
            },
            {
              name: 'ariaLabelledBy',
              type: 'string',
              description: 'ID of the element that labels the checkbox.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'checkedChange',
              type: 'boolean',
              description: 'Model output emitted when the checked value changes.',
            },
            {
              name: 'indeterminateChange',
              type: 'boolean',
              description: 'Model output emitted when the indeterminate value changes.',
            },
            {
              name: 'changed',
              type: 'boolean',
              description: 'Emits when the native checkbox value changes.',
            },
            {
              name: 'touch',
              type: 'void',
              description: 'Emits when the checkbox loses focus.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'focus',
              type: '(options?: FocusOptions) => void',
              description: 'Sets focus on the native checkbox input.',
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
### Screen Reader

Checkbox uses a native HTML checkbox input to provide built-in keyboard and assistive technology support.

- **Native checkbox:** The input uses \`type="checkbox"\`.
- **Label association:** The native input is associated with its visible label using the \`for\` and \`id\` attributes.
- **Accessible name:** Use the visible label, \`ariaLabel\` or \`ariaLabelledBy\` to provide an accessible name.
- **Description:** The description is associated with the input through \`aria-describedby\`.
- **Helper text:** Helper text is associated with the input through \`aria-describedby\`.
- **Error message:** The error message is associated with the input and uses \`role="alert"\`.
- **Invalid state:** \`aria-invalid\` communicates the validation state.
- **Required state:** \`aria-required\` communicates whether the checkbox is required.
- **Readonly state:** \`aria-readonly\` communicates the readonly state.
- **Indeterminate state:** The native checkbox input uses the indeterminate property.

Example:

\`\`\`html
<suv-checkbox
  label="Email notifications"
  description="Receive updates through email."
  helperText="You can change this preference later."
  [(checked)]="emailNotifications"
/>
\`\`\`

### Keyboard Support

The component uses a native HTML checkbox input, so standard browser checkbox keyboard interactions apply.

| Key | Function |
| --- | --- |
| **Space** | Toggles the checkbox when focused. |
| **Tab** | Moves focus to or away from the checkbox. |

### Accessibility Recommendations

- Provide a meaningful visible label for every checkbox.
- Use \`ariaLabel\` or \`ariaLabelledBy\` when a visible label is not sufficient.
- Use descriptions to explain the purpose of an option when necessary.
- Provide meaningful helper text for additional instructions.
- Use the invalid state and error message to communicate validation feedback.
- Use the required state when selection is mandatory.
- Avoid relying exclusively on color to communicate checked, disabled or invalid states.
- Use indeterminate state to represent partially selected groups where appropriate.
`,
    },
  ],
};
