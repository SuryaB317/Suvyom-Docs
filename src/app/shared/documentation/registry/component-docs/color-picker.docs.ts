import { DocExample, DocPage } from "../../models";


const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description:
    'Choose a color using the native color picker and view its HEX value.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Choose a color',
    },
    showSelectedValue: true,
    selectedValueLabel: 'Selected color',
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
              fileName: 'color-picker-basic.html',
              language: 'html',
              code: `<suv-color-picker
  label="Choose a color"
  [(ngModel)]="selectedColor"
/>

<p>Selected color: {{ selectedColor }}</p>`,
            },
            {
              fileName: 'color-picker-basic.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-basic',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-basic.html',
})
export class ColorPickerBasic {
  selectedColor = '#6366f1';
}`,
            },
          ],
        },
      ],
    },
  ],
};

const withoutTextInputExample: DocExample = {
  id: 'without-text-input',
  title: 'Without Text Input',
  description:
    'Hide the HEX text field and allow users to choose colors through the native color picker.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Brand color',
      showTextInput: false,
    },
    showSelectedValue: true,
    selectedValueLabel: 'Selected color',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'without-text-input',
          label: 'Without text input',
          files: [
            {
              fileName: 'color-picker-without-text.html',
              language: 'html',
              code: `<suv-color-picker
  label="Brand color"
  [showTextInput]="false"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-without-text.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-without-text',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-without-text.html',
})
export class ColorPickerWithoutText {
  selectedColor = '#6366f1';
}`,
            },
          ],
        },
      ],
    },
  ],
};

const formatsExample: DocExample = {
  id: 'formats',
  title: 'Color Formats',
  description:
    'Choose how the selected color value is displayed: HEX, RGB or HSL.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Select a color',
      format: 'rgb',
    },
    showSelectedValue: true,
    selectedValueLabel: 'Selected color',
  },
  variants: [
    {
      id: 'hex',
      label: 'HEX',
      codeGroups: [
        {
          id: 'hex-format',
          label: 'HEX format',
          files: [
            {
              fileName: 'color-picker-hex.html',
              language: 'html',
              code: `<suv-color-picker
  label="HEX color"
  format="hex"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-hex.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-hex',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-hex.html',
})
export class ColorPickerHex {
  selectedColor = '#6366f1';
}`,
            },
          ],
        },
      ],
    },
    {
      id: 'rgb',
      label: 'RGB',
      codeGroups: [
        {
          id: 'rgb-format',
          label: 'RGB format',
          files: [
            {
              fileName: 'color-picker-rgb.html',
              language: 'html',
              code: `<suv-color-picker
  label="RGB color"
  format="rgb"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-rgb.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-rgb',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-rgb.html',
})
export class ColorPickerRgb {
  selectedColor = '#6366f1';
}`,
            },
          ],
        },
      ],
    },
    {
      id: 'hsl',
      label: 'HSL',
      codeGroups: [
        {
          id: 'hsl-format',
          label: 'HSL format',
          files: [
            {
              fileName: 'color-picker-hsl.html',
              language: 'html',
              code: `<suv-color-picker
  label="HSL color"
  format="hsl"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-hsl.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-hsl',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-hsl.html',
})
export class ColorPickerHsl {
  selectedColor = '#6366f1';
}`,
            },
          ],
        },
      ],
    },
  ],
};

const presetsExample: DocExample = {
  id: 'presets',
  title: 'Preset Colors',
  description:
    'Provide predefined colors that users can select with a single click.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Theme color',
      presets: [
        '#6366f1',
        '#3b82f6',
        '#10b981',
        '#f59e0b',
        '#ef4444',
        '#8b5cf6',
      ],
    },
    showSelectedValue: true,
    selectedValueLabel: 'Selected color',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'presets',
          label: 'Preset colors',
          files: [
            {
              fileName: 'color-picker-presets.html',
              language: 'html',
              code: `<suv-color-picker
  label="Theme color"
  [presets]="presetColors"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-presets.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-presets',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-presets.html',
})
export class ColorPickerPresets {
  selectedColor = '#6366f1';

  presetColors = [
    '#6366f1',
    '#3b82f6',
    '#10b981',
    '#f59e0b',
    '#ef4444',
    '#8b5cf6',
  ];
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
    'Use the available size options to adjust the color picker presentation.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Medium color picker',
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
          label: 'Small size',
          files: [
            {
              fileName: 'color-picker-small.html',
              language: 'html',
              code: `<suv-color-picker
  label="Small color picker"
  size="sm"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-small.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-small',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-small.html',
})
export class ColorPickerSmall {
  selectedColor = '#6366f1';
}`,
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
          label: 'Medium size',
          files: [
            {
              fileName: 'color-picker-medium.html',
              language: 'html',
              code: `<suv-color-picker
  label="Medium color picker"
  size="md"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-medium.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-medium',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-medium.html',
})
export class ColorPickerMedium {
  selectedColor = '#6366f1';
}`,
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
          label: 'Large size',
          files: [
            {
              fileName: 'color-picker-large.html',
              language: 'html',
              code: `<suv-color-picker
  label="Large color picker"
  size="lg"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-large.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-large',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-large.html',
})
export class ColorPickerLarge {
  selectedColor = '#6366f1';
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
    'Disable the color picker to prevent users from changing its value.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Brand color',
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
              fileName: 'color-picker-disabled.html',
              language: 'html',
              code: `<suv-color-picker
  label="Brand color"
  [disabled]="true"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-disabled.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-disabled',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-disabled.html',
})
export class ColorPickerDisabled {
  selectedColor = '#6366f1';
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
    'Mark the color picker as required to display its required indicator.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Brand color',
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
              fileName: 'color-picker-required.html',
              language: 'html',
              code: `<suv-color-picker
  label="Brand color"
  [required]="true"
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-required.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-required',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-required.html',
})
export class ColorPickerRequired {
  selectedColor = '#6366f1';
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
    'Display additional guidance below the color picker.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Accent color',
      helperText: 'Choose a color for your application accent.',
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
              fileName: 'color-picker-helper.html',
              language: 'html',
              code: `<suv-color-picker
  label="Accent color"
  helperText="Choose a color for your application accent."
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-helper.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-helper',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-helper.html',
})
export class ColorPickerHelper {
  selectedColor = '#6366f1';
}`,
            },
          ],
        },
      ],
    },
  ],
};

const errorMessageExample: DocExample = {
  id: 'error-message',
  title: 'Error Message',
  description:
    'Display a validation message when the selected color does not meet your application requirements.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Brand color',
      errorMessage: 'Please select a brand color.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'error-message',
          label: 'Error message',
          files: [
            {
              fileName: 'color-picker-error.html',
              language: 'html',
              code: `<suv-color-picker
  label="Brand color"
  errorMessage="Please select a brand color."
  [(ngModel)]="selectedColor"
/>`,
            },
            {
              fileName: 'color-picker-error.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-error',
  standalone: true,
  imports: [SuvyomColorPicker, FormsModule],
  templateUrl: './color-picker-error.html',
})
export class ColorPickerError {
  selectedColor = '#6366f1';
}`,
            },
          ],
        },
      ],
    },
  ],
};

const reactiveFormsExample: DocExample = {
  id: 'reactive-forms',
  title: 'Reactive Forms',
  description:
    'Integrate the color picker with Angular Reactive Forms using its ControlValueAccessor implementation.',
  preview: {
    type: 'color-picker',
    props: {
      label: 'Theme color',
    },
    showSelectedValue: true,
    selectedValueLabel: 'Selected color',
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'reactive-forms',
          label: 'Reactive forms',
          files: [
            {
              fileName: 'color-picker-reactive.html',
              language: 'html',
              code: `<suv-color-picker
  label="Theme color"
  [formControl]="colorControl"
/>

<p>Selected color: {{ colorControl.value }}</p>`,
            },
            {
              fileName: 'color-picker-reactive.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import {
  FormControl,
  ReactiveFormsModule,
} from '@angular/forms';
import { SuvyomColorPicker } from 'suvyom';

@Component({
  selector: 'app-color-picker-reactive',
  standalone: true,
  imports: [SuvyomColorPicker, ReactiveFormsModule],
  templateUrl: './color-picker-reactive.html',
})
export class ColorPickerReactive {
  colorControl = new FormControl('#6366f1');
}`,
            },
          ],
        },
      ],
    },
  ],
};

export const COLOR_PICKER_DOCS: DocPage = {
  title: 'Color Picker',
  description:
    'A color selection component that allows users to choose colors using a native color input, enter HEX values, and select from predefined color presets.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomColorPicker } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'basic',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        withoutTextInputExample,
        formatsExample,
        presetsExample,
        sizesExample,
        disabledExample,
        requiredExample,
        helperTextExample,
        errorMessageExample,
        reactiveFormsExample,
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
              name: 'label',
              type: 'string',
              description: 'Label displayed above the color picker.',
              defaultValue: "''",
            },
            {
              name: 'inputId',
              type: 'string',
              description: 'ID assigned to the native color input. Generated automatically by default.',
            },
            {
              name: 'name',
              type: 'string',
              description: 'Name assigned to the native color input.',
              defaultValue: "''",
            },
            {
              name: 'size',
              type: "'sm' | 'md' | 'lg'",
              description: 'Controls the color picker size.',
              defaultValue: "'md'",
            },
            {
              name: 'format',
              type: "'hex' | 'rgb' | 'hsl'",
              description: 'Controls the format used to display the selected color.',
              defaultValue: "'hex'",
            },
            {
              name: 'disabled',
              type: 'boolean',
              description: 'Disables user interaction.',
              defaultValue: 'false',
            },
            {
              name: 'required',
              type: 'boolean',
              description: 'Marks the color input as required and displays a required indicator.',
              defaultValue: 'false',
            },
            {
              name: 'showTextInput',
              type: 'boolean',
              description: 'Controls the visibility of the HEX text input.',
              defaultValue: 'true',
            },
            {
              name: 'showAlpha',
              type: 'boolean',
              description: 'Declared input for alpha visibility. Alpha selection is not currently implemented.',
              defaultValue: 'false',
            },
            {
              name: 'presets',
              type: 'string[]',
              description: 'Predefined HEX colors displayed as selectable preset buttons.',
              defaultValue: '[]',
            },
            {
              name: 'helperText',
              type: 'string',
              description: 'Helper text displayed below the color picker.',
              defaultValue: "''",
            },
            {
              name: 'errorMessage',
              type: 'string',
              description: 'Validation message displayed below the color picker.',
              defaultValue: "''",
            },
            {
              name: 'ariaLabel',
              type: 'string',
              description: 'Accessible label for the native color picker.',
              defaultValue: "'Choose a color'",
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'valueChange',
              type: 'OutputEmitterRef<string>',
              description: 'Emits the normalized HEX color value when the selected color changes.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'ControlValueAccessor',
              type: 'Angular Forms',
              description: 'Supports Angular Forms integration through ngModel and Reactive Forms.',
            },
            {
              name: 'SuvyomColorFormat',
              type: "'hex' | 'rgb' | 'hsl'",
              description: 'Exported type representing the supported display formats.',
            },
            {
              name: 'SuvyomColorSize',
              type: "'sm' | 'md' | 'lg'",
              description: 'Exported type representing the supported sizes.',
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

Color Picker uses native HTML color and text inputs to provide color selection and text entry.

- **Visible label:** The label is associated with the native color input through the \`inputId\`.
- **Accessible name:** The native color input receives an accessible name through \`ariaLabel\`.
- **Text input:** The optional HEX text input receives an accessible name from the visible label or the fallback text "Color value".
- **Required state:** The native color input receives the required attribute when \`required\` is enabled.
- **Disabled state:** The native inputs are disabled when the component is disabled.
- **Selected value:** The displayed color value uses an output element with \`aria-live="polite"\`.
- **Validation message:** Error messages use \`role="alert"\`.

### Keyboard Support

The native color input provides browser and operating-system color picker keyboard interaction.

The optional text input supports normal text editing and keyboard navigation.

| Key | Function |
| --- | --- |
| **Tab** | Moves focus between the color input and optional text input. |
| **Enter / Space** | Native browser and operating-system interaction for opening the color picker, where supported. |

### Accessibility Recommendations

- Always provide a meaningful visible label or an accessible name.
- Use descriptive labels to explain the purpose of the color selection.
- Provide helper text when users need additional instructions.
- Use meaningful error messages to communicate validation feedback.
- Do not rely exclusively on color to communicate important information.
- Ensure sufficient contrast between selected colors and surrounding interface elements.

### Example

\`\`\`html
<suv-color-picker
  label="Brand color"
  inputId="brand-color"
  ariaLabel="Choose the brand color"
  [(ngModel)]="brandColor"
/>
\`\`\`
`,
    },
  ],
};
