import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'Display and reorder a collection of items.',
  preview: {
    type: 'order-list',
    props: {
      header: 'Order list',
      value: ['First item', 'Second item', 'Third item', 'Fourth item'],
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
              code: `<suv-order-list
  header="Order list"
  [(value)]="items"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  'First item',
  'Second item',
  'Third item',
  'Fourth item'
];`,
            },
          ],
        },
      ],
    },
  ],
};

const selectionExample: DocExample = {
  id: 'selection',
  title: 'Multiple Selection',
  description: 'Select multiple items and move them together.',
  preview: {
    type: 'order-list',
    props: {
      header: 'Select multiple items',
      selectionMode: 'multiple',
      value: ['Design', 'Development', 'Testing', 'Deployment'],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'multiple-selection',
          label: 'Multiple selection',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-order-list
  [(value)]="items"
  [(selection)]="selectedItems"
  selectionMode="multiple"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `items = [
  'Design',
  'Development',
  'Testing',
  'Deployment'
];

selectedItems: unknown[] = [];`,
            },
          ],
        },
      ],
    },
  ],
};

const dragDropExample: DocExample = {
  id: 'drag-drop',
  title: 'Drag and Drop',
  description: 'Reorder items by dragging them into a new position.',
  preview: {
    type: 'order-list',
    props: {
      header: 'Drag items to reorder',
      dragDrop: true,
      value: ['Low priority', 'Medium priority', 'High priority'],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'drag-drop',
          label: 'Drag and drop',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-order-list
  [(value)]="items"
  [dragDrop]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const controlsPositionExample: DocExample = {
  id: 'controls-position',
  title: 'Controls Position',
  description: 'Place the reorder controls on either side of the list.',
  preview: {
    type: 'order-list',
    props: {
      header: 'Controls on the right',
      controlsPosition: 'right',
      value: ['First', 'Second', 'Third'],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Right',
      codeGroups: [
        {
          id: 'controls-position',
          label: 'Controls position',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-order-list
  [(value)]="items"
  controlsPosition="right"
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
  title: 'Disabled',
  description: 'Prevent selection and reordering when disabled.',
  preview: {
    type: 'order-list',
    props: {
      header: 'Disabled order list',
      disabled: true,
      value: ['First item', 'Second item', 'Third item'],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Disabled',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-order-list
  [(value)]="items"
  [disabled]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const customTemplateExample: DocExample = {
  id: 'custom-template',
  title: 'Custom Item Template',
  description: 'Customize how each item is displayed using an ng-template.',
  preview: {
    type: 'order-list',
    props: {
      header: 'Project tasks',
      customTemplate: true,
      selectionMode: 'multiple',
      value: [
        { name: 'Design system', status: 'Completed' },
        { name: 'Dashboard', status: 'In progress' },
        { name: 'Documentation', status: 'Pending' },
      ],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Custom template',
      codeGroups: [
        {
          id: 'custom-template',
          label: 'Custom item template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-order-list
  [(value)]="items"
  selectionMode="multiple"
>
  <ng-template
    #itemTemplate
    let-item
    let-index="index"
    let-selected="selected"
  >
    <div class="task-item">
      <strong>{{ index + 1 }}. {{ item.name }}</strong>
      <span>{{ item.status }}</span>
    </div>
  </ng-template>
</suv-order-list>`,
            },
          ],
        },
      ],
    },
  ],
};

export const ORDER_LIST_DOCS: DocPage = {
  title: 'Order List',
  description: 'A component for selecting and reordering items in a collection.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { FormsModule } from '@angular/forms';
import { SuvyomOrderList } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        selectionExample,
        dragDropExample,
        controlsPositionExample,
        disabledExample,
        customTemplateExample,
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
            {
              name: 'value',
              type: 'unknown[]',
              description: 'The list items. Supports two-way binding.',
              defaultValue: '[]',
            },
            {
              name: 'selection',
              type: 'unknown[]',
              description: 'The currently selected items. Supports two-way binding.',
              defaultValue: '[]',
            },
          ],
        },
        {
          type: 'input',
          items: [
            { name: 'header', type: 'string', description: 'Optional list header.', defaultValue: "''" },
            { name: 'disabled', type: 'boolean', description: 'Disables selection and reordering.', defaultValue: 'false' },
            { name: 'dragDrop', type: 'boolean', description: 'Enables drag-and-drop reordering.', defaultValue: 'false' },
            { name: 'selectionMode', type: "'single' | 'multiple'", description: 'Controls the selection mode.', defaultValue: "'single'" },
            { name: 'controlsPosition', type: "'left' | 'right'", description: 'Sets the position of the reorder controls.', defaultValue: "'left'" },
            { name: 'ariaLabel', type: 'string', description: 'Accessible label for the listbox.', defaultValue: "'Order list'" },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'onReorder',
              type: 'SuvyomOrderListReorderEvent',
              description: 'Emits when items are reordered, including the new value and source and destination indexes.',
            },
            {
              name: 'onSelectionChange',
              type: 'unknown[]',
              description: 'Emits when the selected items change.',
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
- The list uses listbox and option roles.
- The list exposes its accessible name through ariaLabel.
- Items support Enter and Space keyboard selection.
- Reorder controls have accessible labels.
- Disabled state prevents item interaction.
      `,
    },
  ],
};
