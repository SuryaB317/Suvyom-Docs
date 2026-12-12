
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description:
    'Transfer items between available and selected lists using the built-in controls.',
  preview: {
    type: 'pick-list',
    props: {},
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
              code: `<suv-pick-list
  [(source)]="availableItems"
  [(target)]="selectedItems"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `availableItems = [
  'Angular',
  'React',
  'Vue',
  'Svelte',
];

selectedItems = [
  'TypeScript',
];`,
            },
          ],
        },
      ],
    },
  ],
};

const customHeadersExample: DocExample = {
  id: 'custom-headers',
  title: 'Custom Headers',
  description: 'Customize the titles displayed above both lists.',
  preview: {
    type: 'pick-list',
    props: {
      sourceHeader: 'Available Technologies',
      targetHeader: 'Selected Technologies',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'custom-headers-usage',
          label: 'Custom headers',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-pick-list
  [(source)]="availableItems"
  [(target)]="selectedItems"
  sourceHeader="Available Technologies"
  targetHeader="Selected Technologies"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const filteringExample: DocExample = {
  id: 'filtering',
  title: 'Filtering',
  description:
    'Enable independent search fields for the available and selected lists.',
  preview: {
    type: 'pick-list',
    props: {
      filter: true,
      filterPlaceholder: 'Search technologies...',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'filtering-usage',
          label: 'Filtering',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-pick-list
  [(source)]="availableItems"
  [(target)]="selectedItems"
  [filter]="true"
  filterPlaceholder="Search technologies..."
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const objectItemsExample: DocExample = {
  id: 'object-items',
  title: 'Object Items',
  description:
    'Use objects as list items and configure the property used for filtering and display.',
  preview: {
    type: 'pick-list',
    props: {
      filter: true,
      filterBy: 'name',
      sourceHeader: 'Available Users',
      targetHeader: 'Selected Users',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'object-items-usage',
          label: 'Object items',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-pick-list
  [(source)]="availableUsers"
  [(target)]="selectedUsers"
  [filter]="true"
  filterBy="name"
  sourceHeader="Available Users"
  targetHeader="Selected Users"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `availableUsers = [
  { id: 1, name: 'Arun' },
  { id: 2, name: 'Priya' },
  { id: 3, name: 'Karthik' },
];

selectedUsers = [
  { id: 4, name: 'Meena' },
];`,
            },
          ],
        },
      ],
    },
  ],
};

const withoutMoveControlsExample: DocExample = {
  id: 'without-move-controls',
  title: 'Without Move Controls',
  description:
    'Hide the transfer buttons while keeping both lists visible.',
  preview: {
    type: 'pick-list',
    props: {
      showMoveControls: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'without-move-controls-usage',
          label: 'Hide move controls',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-pick-list
  [(source)]="availableItems"
  [(target)]="selectedItems"
  [showMoveControls]="false"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const withoutReorderControlsExample: DocExample = {
  id: 'without-reorder-controls',
  title: 'Without Reorder Controls',
  description:
    'Hide the controls used to change item order within each list.',
  preview: {
    type: 'pick-list',
    props: {
      showReorderControls: false,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'without-reorder-controls-usage',
          label: 'Hide reorder controls',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-pick-list
  [(source)]="availableItems"
  [(target)]="selectedItems"
  [showReorderControls]="false"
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
  description:
    'Disable filtering, selection, transfers, and reordering.',
  preview: {
    type: 'pick-list',
    props: {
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
          label: 'Disabled state',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-pick-list
  [(source)]="availableItems"
  [(target)]="selectedItems"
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
  description:
    'Customize how items are rendered using the itemTemplate content template.',
  preview: {
    type: 'pick-list',
    props: {
      customTemplate: true,
      filter: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'custom-template-usage',
          label: 'Custom item template',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-pick-list
  [(source)]="availableUsers"
  [(target)]="selectedUsers"
>
  <ng-template
    #itemTemplate
    let-user
    let-index="index"
    let-selected="selected"
    let-list="list"
  >
    <div class="user-item">
      <strong>{{ user.name }}</strong>
      <span>{{ list }} · {{ index + 1 }}</span>
      @if (selected) {
        <span>Selected</span>
      }
    </div>
  </ng-template>
</suv-pick-list>`,
            },
          ],
        },
      ],
    },
  ],
};

const eventsExample: DocExample = {
  id: 'events',
  title: 'Handling Events',
  description:
    'Listen for item transfers and reordering operations with strongly typed event objects.',
  preview: {
    type: 'pick-list',
    props: {},
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'events-usage',
          label: 'Event handling',
          files: [
            {
              fileName: 'example.html',
              language: 'html',
              code: `<suv-pick-list
  [(source)]="availableItems"
  [(target)]="selectedItems"
  (onMove)="handleMove($event)"
  (onMoveToTarget)="handleMoveToTarget($event)"
  (onMoveToSource)="handleMoveToSource($event)"
  (onSourceReorder)="handleSourceReorder($event)"
  (onTargetReorder)="handleTargetReorder($event)"
/>`,
            },
            {
              fileName: 'example.ts',
              language: 'typescript',
              code: `import {
  SuvyomPickListMoveEvent,
  SuvyomPickListReorderEvent,
} from 'suvyom';

handleMove(event: SuvyomPickListMoveEvent): void {
  console.log('Moved items:', event.items);
  console.log('From:', event.from);
  console.log('To:', event.to);
}

handleMoveToTarget(event: SuvyomPickListMoveEvent): void {
  console.log('Moved to selected:', event.items);
}

handleMoveToSource(event: SuvyomPickListMoveEvent): void {
  console.log('Moved to available:', event.items);
}

handleSourceReorder(event: SuvyomPickListReorderEvent): void {
  console.log('Source reordered:', event.fromIndex, event.toIndex);
}

handleTargetReorder(event: SuvyomPickListReorderEvent): void {
  console.log('Target reordered:', event.fromIndex, event.toIndex);
}`,
            },
          ],
        },
      ],
    },
  ],
};

export const PICK_LIST_DOCS: DocPage = {
  title: 'Pick List',
  description:
    'A dual-list component for selecting, transferring, filtering, and reordering items.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomPickList } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        customHeadersExample,
        filteringExample,
        objectItemsExample,
        withoutMoveControlsExample,
        withoutReorderControlsExample,
        disabledExample,
        customTemplateExample,
        eventsExample,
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
              name: 'sourceHeader',
              type: 'string',
              defaultValue: 'Available',
              description: 'Header displayed above the source list.',
            },
            {
              name: 'targetHeader',
              type: 'string',
              defaultValue: 'Selected',
              description: 'Header displayed above the target list.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Disables selection, filtering, transfers, and reordering.',
            },
            {
              name: 'responsive',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Stacks the lists and transfer controls vertically on narrow screens.',
            },
            {
              name: 'ariaLabel',
              type: 'string',
              defaultValue: 'Pick list',
              description: 'Accessible label for the pick list group.',
            },
            {
              name: 'filter',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Enables independent filtering inputs for both lists.',
            },
            {
              name: 'filterPlaceholder',
              type: 'string',
              defaultValue: 'Search items...',
              description: 'Placeholder text used by both filtering inputs.',
            },
            {
              name: 'filterBy',
              type: 'string',
              defaultValue: 'label',
              description: 'Property path used to obtain item text for display and filtering.',
            },
            {
              name: 'sourceEmptyMessage',
              type: 'string',
              defaultValue: 'No available items',
              description: 'Message shown when the source list has no matching items.',
            },
            {
              name: 'targetEmptyMessage',
              type: 'string',
              defaultValue: 'No selected items',
              description: 'Message shown when the target list has no matching items.',
            },
            {
              name: 'showMoveControls',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Controls the visibility of the transfer buttons.',
            },
            {
              name: 'showReorderControls',
              type: 'boolean',
              defaultValue: 'true',
              description: 'Controls the visibility of the reorder buttons in both lists.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'source',
              type: 'unknown[]',
              defaultValue: '[]',
              description: 'Available items. Supports two-way binding.',
            },
            {
              name: 'target',
              type: 'unknown[]',
              defaultValue: '[]',
              description: 'Selected items. Supports two-way binding.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'onMove',
              type: 'SuvyomPickListMoveEvent',
              description:
                'Emits whenever items are transferred between the source and target lists.',
            },
            {
              name: 'onMoveToTarget',
              type: 'SuvyomPickListMoveEvent',
              description: 'Emits when items are moved from the source list to the target list.',
            },
            {
              name: 'onMoveToSource',
              type: 'SuvyomPickListMoveEvent',
              description: 'Emits when items are moved from the target list to the source list.',
            },
            {
              name: 'onSourceReorder',
              type: 'SuvyomPickListReorderEvent',
              description: 'Emits when an item is reordered in the source list.',
            },
            {
              name: 'onTargetReorder',
              type: 'SuvyomPickListReorderEvent',
              description: 'Emits when an item is reordered in the target list.',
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
- The component exposes a group label through \`ariaLabel\`.
- Both lists use listbox and option roles, with \`aria-multiselectable="true"\`.
- Items expose their selected state through \`aria-selected\`.
- Items are keyboard focusable and support Enter and Space for selection.
- Use Ctrl or Cmd while clicking to select multiple items.
- Disabled state is reflected on list items and transfer controls.
- Filtering inputs have accessible labels for the available and selected lists.
      `,
    },
  ],
};
