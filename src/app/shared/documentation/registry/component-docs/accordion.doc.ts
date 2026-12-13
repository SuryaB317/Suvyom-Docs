import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic Accordion',
  description: 'A simple accordion with expandable content sections.',
  preview: {
    type: 'accordion',
    props: {
      items: [
        { id: 'one', title: 'What is Suvyom UI?' },
        { id: 'two', title: 'How do I install it?' },
        { id: 'three', title: 'How do I use the components?' },
      ],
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
              code: `
<suv-accordion>
  <suv-accordion-item title="What is Suvyom UI?">
    <p>Suvyom UI is a reusable Angular component library.</p>
  </suv-accordion-item>

  <suv-accordion-item title="How do I install it?">
    <p>Install the Suvyom package using npm.</p>
  </suv-accordion-item>

  <suv-accordion-item title="How do I use the components?">
    <p>Import the standalone components into your Angular component.</p>
  </suv-accordion-item>
</suv-accordion>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const multipleExample: DocExample = {
  id: 'multiple',
  title: 'Multiple Expansion',
  description: 'Allow multiple accordion items to remain open simultaneously.',
  preview: {
    type: 'accordion',
    props: {
      mode: 'multiple',
      items: [
        { id: 'one', title: 'Personal Information' },
        { id: 'two', title: 'Contact Information' },
        { id: 'three', title: 'Preferences' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'multiple',
          label: 'Multiple mode',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-accordion mode="multiple">
  <suv-accordion-item title="Personal Information">
    <p>Personal information content.</p>
  </suv-accordion-item>

  <suv-accordion-item title="Contact Information">
    <p>Contact information content.</p>
  </suv-accordion-item>

  <suv-accordion-item title="Preferences">
    <p>Preferences content.</p>
  </suv-accordion-item>
</suv-accordion>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const defaultExpandedExample: DocExample = {
  id: 'default-expanded',
  title: 'Initially Expanded',
  description: 'Expand selected items when the accordion is first rendered.',
  preview: {
    type: 'accordion',
    props: {
      items: [
        { id: 'one', title: 'Getting Started', expandedByDefault: true },
        { id: 'two', title: 'Configuration' },
        { id: 'three', title: 'Advanced Usage', expandedByDefault: true },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'expanded',
          label: 'Initially expanded items',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-accordion mode="multiple">
  <suv-accordion-item
    title="Getting Started"
    [expandedByDefault]="true"
  >
    <p>Start using the component library.</p>
  </suv-accordion-item>

  <suv-accordion-item title="Configuration">
    <p>Configure the library for your application.</p>
  </suv-accordion-item>

  <suv-accordion-item
    title="Advanced Usage"
    [expandedByDefault]="true"
  >
    <p>Explore advanced component features.</p>
  </suv-accordion-item>
</suv-accordion>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const disabledItemExample: DocExample = {
  id: 'disabled-item',
  title: 'Disabled Item',
  description: 'Prevent an individual accordion item from expanding.',
  preview: {
    type: 'accordion',
    props: {
      items: [
        { id: 'one', title: 'Available Item' },
        { id: 'two', title: 'Disabled Item', disabled: true },
        { id: 'three', title: 'Another Available Item' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-item',
          label: 'Disabled item',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-accordion>
  <suv-accordion-item title="Available Item">
    <p>This item can be expanded.</p>
  </suv-accordion-item>

  <suv-accordion-item
    title="Disabled Item"
    [disabled]="true"
  >
    <p>This item cannot be expanded.</p>
  </suv-accordion-item>

  <suv-accordion-item title="Another Available Item">
    <p>This item can also be expanded.</p>
  </suv-accordion-item>
</suv-accordion>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const disabledAccordionExample: DocExample = {
  id: 'disabled-accordion',
  title: 'Disabled Accordion',
  description: 'Disable interactions across the entire accordion.',
  preview: {
    type: 'accordion',
    props: {
      disabled: true,
      items: [
        { id: 'one', title: 'First Section' },
        { id: 'two', title: 'Second Section' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-accordion',
          label: 'Disabled accordion',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-accordion [disabled]="true">
  <suv-accordion-item title="First Section">
    <p>First section content.</p>
  </suv-accordion-item>

  <suv-accordion-item title="Second Section">
    <p>Second section content.</p>
  </suv-accordion-item>
</suv-accordion>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

const borderlessExample: DocExample = {
  id: 'borderless',
  title: 'Borderless Accordion',
  description: 'Remove the outer bordered appearance.',
  preview: {
    type: 'accordion',
    props: {
      bordered: false,
      items: [
        { id: 'one', title: 'First Section' },
        { id: 'two', title: 'Second Section' },
        { id: 'three', title: 'Third Section' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'borderless',
          label: 'Borderless',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `
<suv-accordion [bordered]="false">
  <suv-accordion-item title="First Section">
    <p>First section content.</p>
  </suv-accordion-item>

  <suv-accordion-item title="Second Section">
    <p>Second section content.</p>
  </suv-accordion-item>

  <suv-accordion-item title="Third Section">
    <p>Third section content.</p>
  </suv-accordion-item>
</suv-accordion>
              `.trim(),
            },
          ],
        },
      ],
    },
  ],
};

export const ACCORDION_DOCS: DocPage = {
  title: 'Accordion',
  description:
    'A vertically stacked set of expandable sections for organizing content into collapsible panels.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomAccordion, SuvyomAccordionItem } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        multipleExample,
        defaultExpandedExample,
        disabledItemExample,
        disabledAccordionExample,
        borderlessExample,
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
              name: 'mode',
              type: "'single' | 'multiple'",
              defaultValue: "'single'",
              description:
                'Controls whether one or multiple accordion items can remain expanded.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables interaction across the accordion.',
            },
            {
              name: 'bordered',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Controls the bordered appearance of the accordion.',
            },
          ],
        },
        {
          type: 'input',
          items: [
            {
              name: 'title',
              type: 'string',
              required: true,
              description: 'Required title displayed in the item header.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Prevents this individual item from being expanded.',
            },
            {
              name: 'expandedByDefault',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Initially expands the item when it is rendered.',
            },
            {
              name: 'id',
              type: 'string',
              description:
                'Unique identifier for the accordion item. Generated automatically by default.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'isExpanded(itemId)',
              type: 'boolean',
              description: 'Returns whether the specified item is expanded.',
            },
            {
              name: 'toggle(itemId)',
              type: 'void',
              description: 'Toggles the expansion state of an item.',
            },
            {
              name: 'close(itemId)',
              type: 'void',
              description: 'Closes the specified item.',
            },
            {
              name: 'hasBeenToggled(itemId)',
              type: 'boolean',
              description:
                'Returns whether the specified item has been toggled.',
            },
          ],
        },
        {
          type: 'method',
          items: [
            {
              name: 'toggle()',
              type: 'void',
              description: 'Toggles the individual accordion item.',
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
- Each accordion header is a native button, supporting keyboard activation.
- The header exposes its expanded state through \`aria-expanded\`.
- The header references its content panel through \`aria-controls\`.
- The content panel uses the \`region\` role and references its heading through \`aria-labelledby\`.
- Disabled items use the native button disabled state.
- Use descriptive item titles so the purpose of each expandable section is clear.
      `,
    },
  ],
};
