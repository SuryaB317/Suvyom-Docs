
export interface ComponentEntry {
  name: string;
  slug: string;
  category: string;
  description: string;
}

export interface ComponentCategory {
  name: string;
  slug: string;
  description: string;
  components: ComponentEntry[];
}

export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  {
    name: 'Forms',
    slug: 'forms',
    description:
      'Build forms and collect user input with flexible, reusable controls for common input scenarios.',
    components: [
      { name: 'Autocomplete', slug: 'autocomplete', category: 'Forms', description: 'Help users enter information faster by suggesting matching options as they type.' },
      { name: 'Cascade Select', slug: 'cascade-select', category: 'Forms', description: 'Let users make selections across multiple levels of related and hierarchical options.' },
      { name: 'Checkbox', slug: 'checkbox', category: 'Forms', description: 'Allow users to select one or more independent options from a group.' },
      { name: 'Color Picker', slug: 'color-picker', category: 'Forms', description: 'Let users choose, preview, and manage colors through an interactive color selector.' },
      { name: 'Date Picker', slug: 'date-picker', category: 'Forms', description: 'Allow users to select dates using an intuitive calendar interface.' },
      { name: 'File Upload', slug: 'file-upload', category: 'Forms', description: 'Enable users to select and upload files through a simple interface.' },
      { name: 'Form Field', slug: 'form-field', category: 'Forms', description: 'Provide a consistent structure for labels, input controls, hints, and validation messages.' },
      { name: 'Input', slug: 'input', category: 'Forms', description: 'Capture text, numbers, and other user-provided values with a versatile input field.' },
      { name: 'Input Number', slug: 'input-number', category: 'Forms', description: 'Capture numeric values with controls for incrementing, decrementing, and validation.' },
      { name: 'Input OTP', slug: 'input-otp', category: 'Forms', description: 'Collect one-time passwords and verification codes through segmented input fields.' },
      { name: 'Input Tags', slug: 'input-tags', category: 'Forms', description: 'Allow users to enter, create, and manage multiple values as individual tags.' },
      { name: 'Multi Select', slug: 'multi-select', category: 'Forms', description: 'Allow users to select multiple values from a searchable collection of options.' },
      { name: 'Password', slug: 'password', category: 'Forms', description: 'Capture sensitive text with password masking and visibility controls.' },
      { name: 'Radio', slug: 'radio', category: 'Forms', description: 'Let users select exactly one option from a predefined group.' },
      { name: 'Rating', slug: 'rating', category: 'Forms', description: 'Collect user ratings through selectable visual rating values.' },
      { name: 'Select', slug: 'select', category: 'Forms', description: 'Allow users to choose a single option from a dropdown list.' },
      { name: 'Slider', slug: 'slider', category: 'Forms', description: 'Let users select a value within a defined range using a draggable control.' },
      { name: 'Textarea', slug: 'textarea', category: 'Forms', description: 'Capture longer, multi-line text such as comments, notes, and descriptions.' },
      { name: 'Toggle Switch', slug: 'toggle-switch', category: 'Forms', description: 'Provide a simple control for switching between two states, such as enabled and disabled.' },
    ],
  },
  {
    name: 'Data',
    slug: 'data',
    description:
      'Display, organize, navigate, and manage structured information and complex datasets.',
    components: [
      { name: 'Data View', slug: 'data-view', category: 'Data', description: 'Present collections of data in flexible layouts suited to different content types.' },
      { name: 'Order List', slug: 'order-list', category: 'Data', description: 'Display ordered collections and allow users to rearrange items.' },
      { name: 'Organization Chart', slug: 'organization-chart', category: 'Data', description: 'Visualize reporting relationships and hierarchical organizational structures.' },
      { name: 'Paginator', slug: 'paginator', category: 'Data', description: 'Navigate large datasets by dividing content into manageable pages.' },
      { name: 'Pick List', slug: 'pick-list', category: 'Data', description: 'Move items between two collections using an interactive selection interface.' },
      { name: 'Table', slug: 'table', category: 'Data', description: 'Present structured information in rows and columns for easy reading and comparison.' },
      { name: 'Tree', slug: 'tree', category: 'Data', description: 'Display nested and hierarchical information with expandable and collapsible nodes.' },
      { name: 'Tree Table', slug: 'tree-table', category: 'Data', description: 'Combine tabular data presentation with expandable hierarchical relationships.' },
    ],
  },
  {
    name: 'Navigation',
    slug: 'navigation',
    description:
      'Help users move through applications, explore sections, and access actions efficiently.',
    components: [
      { name: 'Breadcrumb', slug: 'breadcrumb', category: 'Navigation', description: 'Show users their current location and navigation path within an application.' },
      { name: 'Command Menu', slug: 'command-menu', category: 'Navigation', description: 'Help users quickly find and execute application commands through a searchable menu.' },
      { name: 'Context Menu', slug: 'context-menu', category: 'Navigation', description: 'Present relevant actions based on the element or area users interact with.' },
      { name: 'Dock', slug: 'dock', category: 'Navigation', description: 'Provide quick access to important application destinations through a dock-style interface.' },
      { name: 'Mega Menu', slug: 'mega-menu', category: 'Navigation', description: 'Organize large navigation structures into grouped sections and accessible links.' },
      { name: 'Menu', slug: 'menu', category: 'Navigation', description: 'Display a collection of navigation links and application actions.' },
      { name: 'Menubar', slug: 'menubar', category: 'Navigation', description: 'Organize related navigation commands into a structured horizontal menu bar.' },
      { name: 'Stepper', slug: 'stepper', category: 'Navigation', description: 'Guide users through multi-step processes while showing their current progress.' },
      { name: 'Tabs', slug: 'tabs', category: 'Navigation', description: 'Switch between related content panels without navigating away from the current page.' },
    ],
  },
  {
    name: 'Layout',
    slug: 'layout',
    description:
      'Structure application content into organized, flexible, and reusable visual sections.',
    components: [
      { name: 'Accordion', slug: 'accordion', category: 'Layout', description: 'Organize content into expandable and collapsible sections to save space.' },
      { name: 'Card', slug: 'card', category: 'Layout', description: 'Group related information and actions inside a visually distinct content container.' },
      { name: 'Divider', slug: 'divider', category: 'Layout', description: 'Create visual separation between related sections and content elements.' },
      { name: 'Fieldset', slug: 'fieldset', category: 'Layout', description: 'Group related form controls or content within a titled section.' },
      { name: 'Panel', slug: 'panel', category: 'Layout', description: 'Provide a structured container for grouping related application content.' },
      { name: 'Splitter', slug: 'splitter', category: 'Layout', description: 'Create resizable content areas that users can adjust to their preferred layout.' },
    ],
  },
  {
    name: 'Actions',
    slug: 'actions',
    description:
      'Provide interactive controls that let users trigger actions and change application states.',
    components: [
      { name: 'Button', slug: 'button', category: 'Actions', description: 'Trigger primary, secondary, and contextual actions through interactive buttons.' },
      { name: 'Speed Dial', slug: 'speed-dial', category: 'Actions', description: 'Expose a collection of frequently used actions through a compact expandable control.' },
      { name: 'Toggle Button', slug: 'toggle-button', category: 'Actions', description: 'Allow users to switch between selected and unselected button states.' },
    ],
  },
  {
    name: 'Overlays',
    slug: 'overlays',
    description:
      'Present contextual content, dialogs, and floating panels without leaving the current page.',
    components: [
      { name: 'Confirm Dialog', slug: 'confirm-dialog', category: 'Overlays', description: 'Ask users to confirm important actions through a dedicated dialog window.' },
      { name: 'Confirm Popup', slug: 'confirm-popup', category: 'Overlays', description: 'Request confirmation through a compact popup near the triggering element.' },
      { name: 'Dialog', slug: 'dialog', category: 'Overlays', description: 'Display focused content, forms, or workflows inside an overlay window.' },
      { name: 'Drawer', slug: 'drawer', category: 'Overlays', description: 'Reveal additional content in a sliding panel from the edge of the screen.' },
      { name: 'Popover', slug: 'popover', category: 'Overlays', description: 'Display contextual information or interactive content in a floating panel.' },
    ],
  },
  {
    name: 'Media & Display',
    slug: 'media',
    description:
      'Present visual content, loading states, and rich media in engaging layouts.',
    components: [
      { name: 'Carousel', slug: 'carousel', category: 'Media & Display', description: 'Browse through multiple items or pieces of content in a navigable sequence.' },
      { name: 'Compare', slug: 'compare', category: 'Media & Display', description: 'Present visual content side by side to help users identify differences.' },
      { name: 'Gallery', slug: 'gallery', category: 'Media & Display', description: 'Display collections of images and visual assets in an organized layout.' },
      { name: 'Icons', slug: 'icons', category: 'Media & Display', description: 'Use consistent visual symbols to communicate actions, states, and information.' },
      { name: 'Skeleton', slug: 'skeleton', category: 'Media & Display', description: 'Display placeholder shapes that represent content while data is loading.' },
    ],
  },
  {
    name: 'Feedback',
    slug: 'feedback',
    description:
      'Communicate application status, notifications, guidance, and important updates to users.',
    components: [
      { name: 'Message', slug: 'message', category: 'Feedback', description: 'Display inline messages to communicate information, success, warnings, and errors.' },
      { name: 'Timeline', slug: 'timeline', category: 'Feedback', description: 'Present events and activities in chronological order.' },
      { name: 'Toast', slug: 'toast', category: 'Feedback', description: 'Show temporary notifications that communicate the result of user actions.' },
      { name: 'Tooltip', slug: 'tooltip', category: 'Feedback', description: 'Reveal brief contextual information when users interact with an element.' },
    ],
  },
];

export const ALL_COMPONENTS: ComponentEntry[] =
  COMPONENT_CATEGORIES.flatMap(category => category.components);

export function getComponentBySlug(
  slug: string,
): ComponentEntry | undefined {
  return ALL_COMPONENTS.find(component => component.slug === slug);
}

export function searchComponents(query: string): ComponentEntry[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return ALL_COMPONENTS;
  }

  return ALL_COMPONENTS.filter(component =>
    `${component.name} ${component.category} ${component.description}`
      .toLowerCase()
      .includes(normalizedQuery),
  );
}
