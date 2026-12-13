
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A toggle button that switches between pressed and unpressed states.',
  preview: {
    type: 'toggle-button',
    props: {
      label: 'Bookmark',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'basic',
      label: 'Basic usage',
      files: [
        {
          fileName: 'example.html',
          language: 'html',
          code: `<suv-toggle-button [(checked)]="isBookmarked">
  Bookmark
</suv-toggle-button>`,
        },
        {
          fileName: 'example.ts',
          language: 'typescript',
          code: `import { SuvyomToggleButton } from 'suvyom';

isBookmarked = false;`,
        },
      ],
    }],
  }],
};

const variantExample: DocExample = {
  id: 'variants',
  title: 'Variants',
  description: 'Choose the default, outline, or ghost visual style.',
  preview: {
    type: 'toggle-button',
    props: {
      label: 'Outline',
      variant: 'outline',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'variants',
      label: 'Button variants',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-toggle-button variant="default">
  Default
</suv-toggle-button>

<suv-toggle-button variant="outline">
  Outline
</suv-toggle-button>

<suv-toggle-button variant="ghost">
  Ghost
</suv-toggle-button>`,
      }],
    }],
  }],
};

const sizeExample: DocExample = {
  id: 'sizes',
  title: 'Sizes',
  description: 'Three sizes are available for different interface needs.',
  preview: {
    type: 'toggle-button',
    props: {
      label: 'Large',
      size: 'lg',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'sizes',
      label: 'Button sizes',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-toggle-button size="sm">Small</suv-toggle-button>

<suv-toggle-button size="md">Medium</suv-toggle-button>

<suv-toggle-button size="lg">Large</suv-toggle-button>`,
      }],
    }],
  }],
};

const statesExample: DocExample = {
  id: 'states',
  title: 'States',
  description: 'Display checked, unchecked, disabled, and readonly states.',
  preview: {
    type: 'toggle-button',
    props: {
      label: 'Disabled',
      checked: true,
      disabled: true,
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'states',
      label: 'Button states',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-toggle-button [checked]="true">
  Pressed
</suv-toggle-button>

<suv-toggle-button [checked]="false">
  Unpressed
</suv-toggle-button>

<suv-toggle-button [disabled]="true">
  Disabled
</suv-toggle-button>

<suv-toggle-button [readonly]="true">
  Readonly
</suv-toggle-button>`,
      }],
    }],
  }],
};

const controlledExample: DocExample = {
  id: 'controlled',
  title: 'Controlled State',
  description: 'Bind to the checked model to control the pressed state.',
  preview: {
    type: 'toggle-button',
    props: {
      label: 'Toggle me',
      checked: true,
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'controlled',
      label: 'Two-way binding',
      files: [
        {
          fileName: 'example.html',
          language: 'html',
          code: `<suv-toggle-button [(checked)]="isActive">
  Toggle me
</suv-toggle-button>

<p>Current state: {{ isActive }}</p>`,
        },
        {
          fileName: 'example.ts',
          language: 'typescript',
          code: `isActive = true;`,
        },
      ],
    }],
  }],
};

const formsExample: DocExample = {
  id: 'forms',
  title: 'Angular Forms',
  description: 'Use the Toggle Button with Angular template-driven forms.',
  preview: {
    type: 'toggle-button',
    props: {
      label: 'Enable notifications',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'forms',
      label: 'Template-driven forms',
      files: [
        {
          fileName: 'example.html',
          language: 'html',
          code: `<form>
  <suv-toggle-button
    name="notifications"
    [(ngModel)]="notificationsEnabled"
  >
    Enable notifications
  </suv-toggle-button>
</form>`,
        },
        {
          fileName: 'example.ts',
          language: 'typescript',
          code: `import { FormsModule } from '@angular/forms';
import { SuvyomToggleButton } from 'suvyom';

notificationsEnabled = false;`,
        },
      ],
    }],
  }],
};

const eventExample: DocExample = {
  id: 'events',
  title: 'Change Event',
  description: 'Listen for changes to the checked state.',
  preview: {
    type: 'toggle-button',
    props: {
      label: 'Activate',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'events',
      label: 'Change event',
      files: [
        {
          fileName: 'example.html',
          language: 'html',
          code: `<suv-toggle-button
  (changed)="onToggleChange($event)"
>
  Activate
</suv-toggle-button>`,
        },
        {
          fileName: 'example.ts',
          language: 'typescript',
          code: `onToggleChange(checked: boolean): void {
  console.log('Checked state:', checked);
}`,
        },
      ],
    }],
  }],
};

const contentExample: DocExample = {
  id: 'content',
  title: 'Projected Content',
  description: 'Use leading and trailing projection slots to add content around the label.',
  preview: {
    type: 'toggle-button',
    props: {
      label: 'Favorite',
      leadingText: '★',
      trailingText: '✓',
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'content',
      label: 'Content projection',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-toggle-button>
  <span suvyomToggleLeading>★</span>
  Favorite
  <span suvyomToggleTrailing>✓</span>
</suv-toggle-button>`,
      }],
    }],
  }],
};

export const TOGGLE_BUTTON_DOCS: DocPage = {
  title: 'Toggle Button',
  description:
    'A button that switches between pressed and unpressed states, with support for visual variants, sizes, and Angular Forms.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomToggleButton } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        variantExample,
        sizeExample,
        statesExample,
        controlledExample,
        formsExample,
        eventExample,
        contentExample,
      ],
    },
    {
      id: 'api',
      title: 'API Reference',
      type: 'api',
      api: [
        {
          type: 'model',
          items: [
            { name: 'checked', type: 'boolean', defaultValue: 'false', description: 'Controls whether the button is pressed.' },
            { name: 'size', type: 'SuvyomToggleButtonSize', defaultValue: "'md'", description: 'Controls the button size: sm, md, or lg.' },
            { name: 'variant', type: 'SuvyomToggleButtonVariant', defaultValue: "'default'", description: 'Controls the visual style: default, outline, or ghost.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables interaction with the button.' },
            { name: 'readonly', type: 'boolean', defaultValue: 'false', description: 'Prevents the checked state from being changed through interaction.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "''", description: 'Accessible label for the button.' },
            { name: 'pressedLabel', type: 'string', defaultValue: "''", description: 'Pressed-state label model. It is not currently rendered by the component template.' },
            { name: 'unpressedLabel', type: 'string', defaultValue: "''", description: 'Unpressed-state label model. It is not currently rendered by the component template.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'changed', type: 'boolean', description: 'Emits the new checked state when the button is toggled.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'SuvyomToggleButtonSize', type: "'sm' | 'md' | 'lg'", description: 'Supported button sizes.' },
            { name: 'SuvyomToggleButtonVariant', type: "'default' | 'outline' | 'ghost'", description: 'Supported visual variants.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'toggle()', type: 'void', description: 'Toggles the checked state unless disabled or readonly.' },
            { name: 'onBlur()', type: 'void', description: 'Marks the control as touched for Angular Forms.' },
            { name: 'writeValue(value)', type: 'void', description: 'Writes a value from Angular Forms.' },
            { name: 'registerOnChange(fn)', type: 'void', description: 'Registers the Angular Forms change callback.' },
            { name: 'registerOnTouched(fn)', type: 'void', description: 'Registers the Angular Forms touched callback.' },
            { name: 'setDisabledState(disabled)', type: 'void', description: 'Receives the disabled state from Angular Forms.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- Uses a native button element.
- Exposes the pressed state through \`aria-pressed\`.
- Supports a custom accessible name through \`ariaLabel\`.
- Exposes readonly state through \`aria-disabled\`.
- Native disabled state prevents interaction.
- Supports keyboard interaction provided by the native button element.
      `,
    },
  ],
};
