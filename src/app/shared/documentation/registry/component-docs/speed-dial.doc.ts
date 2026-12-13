
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description: 'A Speed Dial with a linear list of quick actions.',
  preview: {
    type: 'speed-dial',
    props: {
      type: 'linear',
      direction: 'up',
      items: [
        { id: 'edit', label: 'Edit', icon: 'plus' },
        { id: 'delete', label: 'Delete', icon: 'trash-2' },
        { id: 'search', label: 'Search', icon: 'search' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'basic-usage',
      label: 'Basic usage',
      files: [
        {
          fileName: 'example.html',
          language: 'html',
          code: `<suv-speed-dial
  [items]="actions"
  type="linear"
  direction="up"
/>`,
        },
        {
          fileName: 'example.ts',
          language: 'typescript',
          code: `import { SuvyomSpeedDial, SuvyomSpeedDialItem } from 'suvyom';

actions: SuvyomSpeedDialItem[] = [
  { id: 'edit', label: 'Edit', icon: 'plus' },
  { id: 'delete', label: 'Delete', icon: 'trash-2' },
  { id: 'search', label: 'Search', icon: 'search' },
];`,
        },
      ],
    }],
  }],
};

const circleExample: DocExample = {
  id: 'circle',
  title: 'Circular',
  description: 'Arrange actions around a full circular path.',
  preview: {
    type: 'speed-dial',
    props: {
      type: 'circle',
      radius: 100,
      items: [
        { id: 'one', label: 'First action', icon: 'plus' },
        { id: 'two', label: 'Second action', icon: 'search' },
        { id: 'three', label: 'Third action', icon: 'settings' },
        { id: 'four', label: 'Fourth action', icon: 'trash-2' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'circle',
      label: 'Circular layout',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-speed-dial
  [items]="actions"
  type="circle"
  [radius]="100"
/>`,
      }],
    }],
  }],
};

const semiCircleExample: DocExample = {
  id: 'semi-circle',
  title: 'Semi-Circular',
  description: 'Arrange actions along a half-circle. Use direction to control the arc orientation.',
  preview: {
    type: 'speed-dial',
    props: {
      type: 'semi-circle',
      direction: 'up',
      radius: 100,
      items: [
        { id: 'one', label: 'First action', icon: 'plus' },
        { id: 'two', label: 'Second action', icon: 'search' },
        { id: 'three', label: 'Third action', icon: 'settings' },
        { id: 'four', label: 'Fourth action', icon: 'trash-2' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'semi-circle',
      label: 'Semi-circular layout',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-speed-dial
  [items]="actions"
  type="semi-circle"
  direction="up"
  [radius]="100"
/>`,
      }],
    }],
  }],
};

const quarterCircleExample: DocExample = {
  id: 'quarter-circle',
  title: 'Quarter-Circular',
  description: 'Arrange actions along a quarter-circle using the configured direction.',
  preview: {
    type: 'speed-dial',
    props: {
      type: 'quarter-circle',
      direction: 'up-right',
      radius: 100,
      items: [
        { id: 'one', label: 'First action', icon: 'plus' },
        { id: 'two', label: 'Second action', icon: 'search' },
        { id: 'three', label: 'Third action', icon: 'settings' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'quarter-circle',
      label: 'Quarter-circular layout',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-speed-dial
  [items]="actions"
  type="quarter-circle"
  direction="up-right"
  [radius]="100"
/>`,
      }],
    }],
  }],
};

const directionExample: DocExample = {
  id: 'directions',
  title: 'Linear Directions',
  description: 'Position linear actions in any supported direction.',
  preview: {
    type: 'speed-dial',
    props: {
      type: 'linear',
      direction: 'right',
      items: [
        { id: 'one', label: 'First action', icon: 'plus' },
        { id: 'two', label: 'Second action', icon: 'search' },
        { id: 'three', label: 'Third action', icon: 'settings' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'directions',
      label: 'Directions',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-speed-dial
  [items]="actions"
  type="linear"
  direction="right"
/>

<!-- Supported directions:
  up, down, left, right,
  up-left, up-right, down-left, down-right
-->`,
      }],
    }],
  }],
};

const triggerExample: DocExample = {
  id: 'triggers',
  title: 'Trigger Modes',
  description: 'Open the action list using click or hover interaction.',
  preview: {
    type: 'speed-dial',
    props: {
      trigger: 'hover',
      items: [
        { id: 'one', label: 'First action', icon: 'plus' },
        { id: 'two', label: 'Second action', icon: 'search' },
        { id: 'three', label: 'Third action', icon: 'settings' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'trigger',
      label: 'Trigger modes',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-speed-dial [items]="actions" trigger="click" />

<suv-speed-dial [items]="actions" trigger="hover" />`,
      }],
    }],
  }],
};

const maskExample: DocExample = {
  id: 'mask',
  title: 'Mask',
  description: 'Display a backdrop while the Speed Dial is open.',
  preview: {
    type: 'speed-dial',
    props: {
      mask: true,
      items: [
        { id: 'one', label: 'First action', icon: 'plus' },
        { id: 'two', label: 'Second action', icon: 'search' },
        { id: 'three', label: 'Third action', icon: 'settings' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'mask',
      label: 'Mask',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-speed-dial
  [items]="actions"
  [mask]="true"
/>`,
      }],
    }],
  }],
};

const itemOptionsExample: DocExample = {
  id: 'item-options',
  title: 'Item Options',
  description: 'Configure disabled and hidden actions, tooltips, and custom styles.',
  preview: {
    type: 'speed-dial',
    props: {
      items: [
        {
          id: 'edit',
          label: 'Edit',
          icon: 'plus',
          tooltip: 'Edit item',
        },
        {
          id: 'delete',
          label: 'Delete',
          icon: 'trash-2',
          disabled: true,
        },
        {
          id: 'search',
          label: 'Search',
          icon: 'search',
        },
        {
          id: 'hidden',
          label: 'Hidden action',
          icon: 'settings',
          visible: false,
        },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'item-options',
      label: 'Item options',
      files: [{
        fileName: 'example.ts',
        language: 'typescript',
        code: `actions = [
  {
    id: 'edit',
    label: 'Edit',
    icon: 'plus',
    tooltip: 'Edit item',
  },
  {
    id: 'delete',
    label: 'Delete',
    icon: 'trash-2',
    disabled: true,
  },
  {
    id: 'search',
    label: 'Search',
    icon: 'search',
  },
  {
    id: 'hidden',
    label: 'Hidden action',
    icon: 'settings',
    visible: false,
  },
];`,
      }],
    }],
  }],
};

const behaviorExample: DocExample = {
  id: 'behavior',
  title: 'Behavior Options',
  description: 'Configure closing behavior, outside-click handling, and the main button animation.',
  preview: {
    type: 'speed-dial',
    props: {
      closeOnAction: false,
      hideOnClickOutside: false,
      rotateAnimation: false,
      items: [
        { id: 'one', label: 'First action', icon: 'plus' },
        { id: 'two', label: 'Second action', icon: 'search' },
        { id: 'three', label: 'Third action', icon: 'settings' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'behavior',
      label: 'Behavior',
      files: [{
        fileName: 'example.html',
        language: 'html',
        code: `<suv-speed-dial
  [items]="actions"
  [closeOnAction]="false"
  [hideOnClickOutside]="false"
  [rotateAnimation]="false"
/>`,
      }],
    }],
  }],
};

const controlledExample: DocExample = {
  id: 'controlled',
  title: 'Controlled Visibility',
  description: 'Control the open state with the visible model.',
  preview: {
    type: 'speed-dial',
    props: {
      visible: true,
      items: [
        { id: 'one', label: 'First action', icon: 'plus' },
        { id: 'two', label: 'Second action', icon: 'search' },
        { id: 'three', label: 'Third action', icon: 'settings' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'controlled',
      label: 'Controlled visibility',
      files: [
        {
          fileName: 'example.html',
          language: 'html',
          code: `<suv-speed-dial
  [items]="actions"
  [(visible)]="isVisible"
  (onShow)="handleShow()"
  (onHide)="handleHide()"
/>`,
        },
        {
          fileName: 'example.ts',
          language: 'typescript',
          code: `isVisible = false;

handleShow(): void {
  console.log('Speed Dial opened');
}

handleHide(): void {
  console.log('Speed Dial closed');
}`,
        },
      ],
    }],
  }],
};

const actionEventExample: DocExample = {
  id: 'action-event',
  title: 'Handling Actions',
  description: 'Listen for selected actions and receive the item and its index.',
  preview: {
    type: 'speed-dial',
    props: {
      items: [
        { id: 'edit', label: 'Edit', icon: 'plus' },
        { id: 'search', label: 'Search', icon: 'search' },
        { id: 'delete', label: 'Delete', icon: 'trash-2' },
      ],
    },
  },
  variants: [{
    id: 'default',
    label: 'Default',
    codeGroups: [{
      id: 'action-event',
      label: 'Action event',
      files: [
        {
          fileName: 'example.html',
          language: 'html',
          code: `<suv-speed-dial
  [items]="actions"
  (onAction)="handleAction($event)"
/>`,
        },
        {
          fileName: 'example.ts',
          language: 'typescript',
          code: `import { SuvyomSpeedDialActionEvent } from 'suvyom';

handleAction(event: SuvyomSpeedDialActionEvent): void {
  console.log('Selected item:', event.item);
  console.log('Selected index:', event.index);
}`,
        },
      ],
    }],
  }],
};

export const SPEED_DIAL_DOCS: DocPage = {
  title: 'Speed Dial',
  description:
    'A floating action button that reveals contextual actions in linear or radial layouts.',
  sections: [
    {
      id: 'usage',
      title: 'Usage',
      type: 'usage',
      content: `
\`\`\`ts
import { SuvyomSpeedDial } from 'suvyom';
\`\`\`
      `,
    },
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        circleExample,
        semiCircleExample,
        quarterCircleExample,
        directionExample,
        triggerExample,
        maskExample,
        itemOptionsExample,
        behaviorExample,
        controlledExample,
        actionEventExample,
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
            { name: 'items', type: 'SuvyomSpeedDialItem[]', defaultValue: '[]', description: 'Actions displayed by the Speed Dial.' },
            { name: 'type', type: 'SuvyomSpeedDialType', defaultValue: "'linear'", description: 'Action layout: linear, circle, semi-circle, or quarter-circle.' },
            { name: 'direction', type: 'SuvyomSpeedDialDirection', defaultValue: "'up'", description: 'Direction in which actions are arranged.' },
            { name: 'trigger', type: 'SuvyomSpeedDialTrigger', defaultValue: "'click'", description: 'Interaction used to open the Speed Dial.' },
            { name: 'radius', type: 'number', defaultValue: '80', description: 'Radius in pixels for radial layouts.' },
            { name: 'mask', type: 'boolean', defaultValue: 'false', description: 'Displays a backdrop while the Speed Dial is open.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables the Speed Dial and its actions.' },
            { name: 'hideOnClickOutside', type: 'boolean', defaultValue: 'true', description: 'Closes the Speed Dial when clicking outside it.' },
            { name: 'closeOnAction', type: 'boolean', defaultValue: 'true', description: 'Closes the Speed Dial after an action is selected.' },
            { name: 'rotateAnimation', type: 'boolean', defaultValue: 'true', description: 'Rotates the main button when the Speed Dial opens.' },
            { name: 'showIcon', type: 'SuvyomIconName', defaultValue: "'plus'", description: 'Icon displayed while closed.' },
            { name: 'hideIcon', type: 'SuvyomIconName', defaultValue: "'x'", description: 'Icon displayed while open.' },
            { name: 'ariaLabel', type: 'string', defaultValue: "'Open quick actions'", description: 'Accessible label for the main button while closed.' },
            { name: 'buttonClassName', type: 'string', defaultValue: "''", description: 'Additional CSS class name applied to the buttons.' },
            { name: 'buttonStyle', type: 'Record<string, string>', defaultValue: '{}', description: 'Inline styles applied to the main button.' },
            { name: 'transitionDuration', type: 'number', defaultValue: '250', description: 'Action transition duration in milliseconds.' },
            { name: 'transitionDelay', type: 'number', defaultValue: '30', description: 'Staggered action transition delay in milliseconds.' },
            { name: 'transitionTimingFunction', type: 'string', defaultValue: "'cubic-bezier(0.2, 0.8, 0.2, 1)'", description: 'CSS timing function used by action transitions.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'visible', type: 'boolean', defaultValue: 'false', description: 'Controls whether the action list is open.' },
          ],
        },
        {
          type: 'output',
          items: [
            { name: 'onVisibleChange', type: 'boolean', description: 'Emits when the visible state changes.' },
            { name: 'onAction', type: 'SuvyomSpeedDialActionEvent', description: 'Emits the selected item and its index.' },
            { name: 'onShow', type: 'void', description: 'Emits when the Speed Dial opens.' },
            { name: 'onHide', type: 'void', description: 'Emits when the Speed Dial closes.' },
          ],
        },
        {
          type: 'model',
          items: [
            { name: 'SuvyomSpeedDialType', type: "'linear' | 'circle' | 'semi-circle' | 'quarter-circle'", description: 'Supported action layout types.' },
            { name: 'SuvyomSpeedDialDirection', type: "'up' | 'down' | 'left' | 'right' | 'up-left' | 'up-right' | 'down-left' | 'down-right'", description: 'Supported action directions.' },
            { name: 'SuvyomSpeedDialTrigger', type: "'click' | 'hover'", description: 'Supported trigger modes.' },
            { name: 'SuvyomSpeedDialItem', type: 'interface', description: 'Defines an action with id, label, icon, disabled, visible, tooltip, styleClass, style, and optional command callback.' },
            { name: 'SuvyomSpeedDialActionEvent', type: 'interface', description: 'Contains the selected item and its index.' },
            { name: 'SuvyomSpeedDialTemplateContext', type: 'interface', description: 'Provides the action item and index to the item template.' },
          ],
        },
        {
          type: 'method',
          items: [
            { name: 'toggle()', type: 'void', description: 'Toggles the action list visibility.' },
            { name: 'open()', type: 'void', description: 'Opens the action list.' },
            { name: 'close()', type: 'void', description: 'Closes the action list.' },
            { name: 'onActionClick(item, index)', type: 'void', description: 'Executes the item command, emits the action event, and optionally closes the list.' },
            { name: 'visibleItems', type: 'SuvyomSpeedDialItem[]', description: 'Returns items that are not explicitly hidden.' },
          ],
        },
      ],
    },
    {
      id: 'accessibility',
      title: 'Accessibility',
      type: 'accessibility',
      content: `
- The main button exposes \`aria-expanded\` and \`aria-haspopup="menu"\`.
- The main button label changes between the configured label and "Close quick actions".
- Each action button exposes its item label through \`aria-label\`.
- Actions use the \`menuitem\` role.
- Disabled actions cannot be activated.
- The component closes when the Escape key is pressed.
      `,
    },
  ],
};
