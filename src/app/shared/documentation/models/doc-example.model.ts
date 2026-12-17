
import { DocCodeVariant } from './doc-code.model';
import type { SuvyomIconName } from 'suvyom';
import type { SuvyomMenuItem } from 'suvyom';
import type { SuvyomDockItem } from 'suvyom';
import type {  SuvyomMegaMenuSection,} from 'suvyom';
import type { SuvyomSpeedDialItem } from 'suvyom';
import type {  SuvyomIconSize } from 'suvyom';
import type { SuvyomToastPosition, SuvyomToastOptions } from 'suvyom';


export interface AutocompletePreviewConfig {
  type: 'autocomplete';

  props: {
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    minLength?: number;
    invalid?: boolean;
    disabled?: boolean;
    required?: boolean;
    loading?: boolean;
    showClear?: boolean;
  };

  options: {
    label: string;
    value: string | number;
    description?: string;
    disabled?: boolean;
  }[];

  showSelectedValue?: boolean;
  selectedValueLabel?: string;
}

export interface CascadeSelectPreviewConfig {
  type: 'cascade-select';

  props: {
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    emptyMessage?: string;
    optionLabel?: string;
    optionValue?: string;
    optionChildren?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'outlined' | 'filled';
    disabled?: boolean;
    invalid?: boolean;
    required?: boolean;
    loading?: boolean;
    showClear?: boolean;
    fluid?: boolean;
    ariaLabel?: string;
    floatLabel?: 'over' | 'in' | 'none';
  };

  options: Record<string, unknown>[];

  showSelectedValue?: boolean;
  selectedValueLabel?: string;
}

export type DocPreviewConfig =
  | AutocompletePreviewConfig
  | CascadeSelectPreviewConfig
  | ColorPickerPreviewConfig
  | DatePickerPreviewConfig
  | FileUploadPreviewConfig
  | FormFieldPreviewConfig
  | InputPreviewConfig
  | InputOtpPreviewConfig
  | InputTagsPreviewConfig
  | InputNumberPreviewConfig
  | MultiSelectPreviewConfig
  | PasswordPreviewConfig
  | TextareaPreviewConfig
  | ToggleSwitchPreviewConfig
  | CheckboxPreviewConfig
  | RatingPreviewConfig
  | RadioGroupPreviewConfig
  | SliderPreviewConfig
  | TablePreviewConfig
  | DataViewPreviewConfig
  | SelectPreviewConfig
  | OrderListPreviewConfig
  | OrganizationChartPreviewConfig
  | PaginatorPreviewConfig
  | TreeTablePreviewConfig
  | PickListPreviewConfig
  | TreePreviewConfig
  | BreadcrumbPreviewConfig
  | CommandMenuPreviewConfig
  | ContextMenuPreviewConfig
  | MegaMenuPreviewConfig
  | MenuPreviewConfig
  | MenubarPreviewConfig
  | StepperPreviewConfig
  | TabsPreviewConfig
  | DockPreviewConfig
  | AccordionPreviewConfig
  | DividerPreviewConfig
  | FieldsetPreviewConfig
  | SpeedDialPreviewConfig
  | PanelPreviewConfig
  |  CardPreviewConfig
  | SplitterPreviewConfig
  | ButtonPreviewConfig
  | PopoverPreviewConfig
  | ToggleButtonPreviewConfig
  | DrawerPreviewConfig
  | ConfirmDialogPreviewConfig
  | DialogPreviewConfig
  | ConfirmPopupPreviewConfig
  | CarouselPreviewConfig
  | GalleryPreviewConfig
  | MessagePreviewConfig
  | TimelinePreviewConfig
  | ToastPreviewConfig
  | IconPreviewConfig
  | SkeletonPreviewConfig
  | RadioPreviewConfig
  | TooltipPreviewConfig;

export interface DocExample {
  id: string;
  title: string;
  description ?: string;
  preview ?: DocPreviewConfig;
  variants: DocCodeVariant[];
  defaultVariant?: string;
}

export interface ButtonPreviewConfig {
  type: 'button';
  props?: {
    label?: string;
    variant?:
      | 'primary'
      | 'secondary'
      | 'tertiary'
      | 'outline'
      | 'ghost'
      | 'link'
      | 'destructive';
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
    ariaLabel?: string;
    loadingText?: string;
    leadingText?: string;
    trailingText?: string;
  };
}
export interface DividerPreviewConfig {
  type: 'divider';
  props?: {
    orientation?: 'horizontal' | 'vertical';
    type?: 'solid' | 'dashed' | 'dotted';
    align?: 'start' | 'center' | 'end';
    label?: string;
    color?: string | null;
    thickness?: number;
    gap?: string;
    spacing?: string;
    ariaLabel?: string;
    projectedContent?: string;
  };
}
export interface ConfirmPopupPreviewConfig {
  type: 'confirm-popup';
  props?: {
    message?: string;
    description?: string;
    severity?: 'primary' | 'success' | 'warning' | 'danger';
    placement?: 'top' | 'bottom' | 'left' | 'right' | 'auto';
    align?: 'start' | 'center' | 'end';
    confirmLabel?: string;
    cancelLabel?: string;
    showIcon?: boolean;
    showCancel?: boolean;
    disabled?: boolean;
    loading?: boolean;
    closeOnEscape?: boolean;
    closeOnOutsideClick?: boolean;
    closeOnConfirm?: boolean;
    open?: boolean;
    triggerLabel?: string;
    content?: string;
  };
}
export interface DialogPreviewConfig {
  type: 'dialog';
  props?: {
    title?: string;
    subtitle?: string;
    ariaLabel?: string | null;
    position?:
      | 'top-left'
      | 'top-center'
      | 'top-right'
      | 'center-left'
      | 'center'
      | 'center-right'
      | 'bottom-left'
      | 'bottom-center'
      | 'bottom-right';
    width?: string;
    height?: string | null;
    minWidth?: string;
    maxWidth?: string;
    minHeight?: string | null;
    maxHeight?: string;
    modal?: boolean;
    headless?: boolean;
    draggable?: boolean;
    resizable?: boolean;
    scrollable?: boolean;
    dismissible?: boolean;
    closeOnEscape?: boolean;
    closeOnBackdrop?: boolean;
    showCloseButton?: boolean;
    open?: boolean;
    triggerLabel?: string;
    content?: string;
    header?: string;
    footer?: string;
    headlessContent?: string;
  };
}
export interface DrawerPreviewConfig {
  type: 'drawer';
  props?: {
    position?: 'left' | 'right' | 'top' | 'bottom';
    size?: string;
    title?: string;
    subtitle?: string;
    ariaLabel?: string;
    modal?: boolean;
    dismissible?: boolean;
    closeOnEscape?: boolean;
    closeOnBackdrop?: boolean;
    showCloseButton?: boolean;
    open?: boolean;
    triggerLabel?: string;
    header?: string;
    content?: string;
    footer?: string;
  };
}

export interface TimelinePreviewItem {
  id?: string | number;
  title?: string;
  date?: string;
  content?: string;
  icon?: SuvyomIconName;
  color?: string;
  markerColor?: string;
  styleClass?: string;
  data?: unknown;
}
export interface TimelinePreviewConfig {
  type: 'timeline';
  props?: {
    value?: TimelinePreviewItem[];
    align?: 'left' | 'right' | 'alternate';
    orientation?: 'vertical' | 'horizontal';
    connector?: 'solid' | 'dashed' | 'dotted' | 'none';
    markerSize?: 'sm' | 'md' | 'lg';
    opposite?: boolean;
    showMarkers?: boolean;
    showConnector?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    customMarker?: boolean;
    customContent?: boolean;
    customOpposite?: boolean;
  };
}



export interface TooltipPreviewConfig {
  type: 'tooltip';

  props?: {
    content?: string;
    placement?: 'top' | 'bottom' | 'left' | 'right' | 'auto';
    triggerMode?: 'hover' | 'focus' | 'click' | 'manual';
    showDelay?: number;
    hideDelay?: number;
    showArrow?: boolean;
    maxWidth?: string;
    disabled?: boolean;
    backgroundColor?: string | null;
    textColor?: string | null;
    borderColor?: string | null;
action?:
  | 'basic'
  | 'placement'
  | 'placements'
  | 'auto-placement'
  | 'focus'
  | 'click'
  | 'triggers'
  | 'delay'
  | 'arrow-delay'
  | 'no-arrow'
  | 'max-width'
  | 'disabled'
  | 'manual'
  | 'custom-colors'
  | 'events';
  };
}


export type ToastPreviewAction =
  | 'basic'
  | 'severity'
  | 'position'
  | 'sticky'
  | 'lifetime'
  | 'non-closable'
  | 'custom-icon'
  | 'keyed'
  | 'service-methods';

export interface ToastPreviewConfig {
  type: 'toast';
  props?: {
    position?: SuvyomToastPosition;
    action?: ToastPreviewAction;
  };
}
export type MessagePreviewSeverity =
  | 'success'
  | 'info'
  | 'warn'
  | 'error'
  | 'secondary'
  | 'contrast';

export interface MessagePreviewItem {
  text: string;
  severity?: MessagePreviewSeverity;
}

export interface MessagePreviewConfig {
  type: 'message';
  props?: {
    text?: string;
    severity?: MessagePreviewSeverity;
    closable?: boolean;
    icon?: SuvyomIconName | null;
    messages?: MessagePreviewItem[];
    showEventHint?: boolean;
  };
}
export interface GalleryPreviewItem {
  id: string;
  src: string;
  alt?: string;
  title?: string;
}

export interface SkeletonPreviewConfig {
  type: 'skeleton';
  props?: {
    width?: string;
    height?: string;
    shape?: 'rectangle' | 'circle';
    animation?: 'pulse' | 'wave' | 'none';
    borderRadius?: string | null;
    layout?: 'avatar' | 'card' | 'list' | 'animations';
  };
}

export interface GalleryPreviewConfig {
  type: 'gallery';
  props?: {
    items?: GalleryPreviewItem[];
    columns?: number;
    showThumbnails?: boolean;
  };
}

export interface PopoverPreviewConfig {
  type: 'popover';
  props?: {
    placement?: 'top' | 'bottom' | 'left' | 'right' | 'auto';
    align?: 'start' | 'center' | 'end';
    trigger?: 'click' | 'hover' | 'manual';
    width?: string;
    maxWidth?: string;
    maxHeight?: string;
    showArrow?: boolean;
    dismissOnOutsideClick?: boolean;
    dismissOnEscape?: boolean;
    closeOnTriggerClick?: boolean;
    open?: boolean;
    triggerLabel?: string;
    header?: string;
    content?: string;
    footer?: string;
  };
}

export interface ConfirmDialogPreviewConfig {
  type: 'confirm-dialog';
  props?: {
    title?: string;
    message?: string;
    description?: string;
    headless?: boolean;
    position?:
      | 'top-left'
      | 'top-center'
      | 'top-right'
      | 'center-left'
      | 'center'
      | 'center-right'
      | 'bottom-left'
      | 'bottom-center'
      | 'bottom-right';
    severity?: 'primary' | 'success' | 'warning' | 'danger';
    icon?: SuvyomIconName | null;
    confirmLabel?: string;
    cancelLabel?: string;
    showCancel?: boolean;
    showCloseButton?: boolean;
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    loading?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    visible?: boolean;
    headlessTitle?: string;
    headlessMessage?: string;
  };
}
export interface SpeedDialPreviewConfig {
  type: 'speed-dial';
  props?: {
    items?: SuvyomSpeedDialItem[];
    type?: 'linear' | 'circle' | 'semi-circle' | 'quarter-circle';
    direction?:
      | 'up'
      | 'down'
      | 'left'
      | 'right'
      | 'up-left'
      | 'up-right'
      | 'down-left'
      | 'down-right';
    trigger?: 'click' | 'hover';
    radius?: number;
    mask?: boolean;
    disabled?: boolean;
    hideOnClickOutside?: boolean;
    closeOnAction?: boolean;
    rotateAnimation?: boolean;
    showIcon?: SuvyomIconName;
    hideIcon?: SuvyomIconName;
    ariaLabel?: string;
    buttonClassName?: string;
    buttonStyle?: Record<string, string>;
    transitionDuration?: number;
    transitionDelay?: number;
    transitionTimingFunction?: string;
    visible?: boolean;
  };
}
export interface PanelPreviewConfig {
  type: 'panel';
  props?: {
    header?: string;
    subtitle?: string;
    icon?: SuvyomIconName | null;
    toggleable?: boolean;
    collapsed?: boolean;
    expandIcon?: SuvyomIconName;
    collapseIcon?: SuvyomIconName;
    togglePosition?: 'start' | 'end';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    radius?: 'none' | 'sm' | 'md' | 'lg';
    bordered?: boolean;
    shadow?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    headerAction?: string;
    content?: string;
    footer?: string;
  };
}
export interface SplitterPreviewConfig {
  type: 'splitter';
  props?: {
    orientation?: 'horizontal' | 'vertical';
    value?: number;
    minSize?: number;
    minSizeAfter?: number;
    step?: number;
    gutterSize?: number;
    disabled?: boolean;
    ariaLabel?: string;
    beforeContent?: string;
    afterContent?: string;
  };
}
export interface ToggleButtonPreviewConfig {
  type: 'toggle-button';
  props?: {
    label?: string;
    checked?: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'default' | 'outline' | 'ghost';
    disabled?: boolean;
    readonly?: boolean;
    ariaLabel?: string;
    leadingText?: string;
    trailingText?: string;
  };
}
export interface CarouselPreviewItem {
  id: string;
  title?: string;
  description?: string;
  image?: string;
  alt?: string;
}

export interface CarouselPreviewConfig {
  type: 'carousel';
  props?: {
    items?: CarouselPreviewItem[];
    numVisible?: number;
    numScroll?: number;
    circular?: boolean;
    autoplayInterval?: number;
    showIndicators?: boolean;
    showNavigators?: boolean;
  };
}
export interface FieldsetPreviewConfig {
  type: 'fieldset';
  props?: {
    legend?: string;
    subtitle?: string;
    icon?: SuvyomIconName | null;
    toggleable?: boolean;
    collapsed?: boolean;
    expandIcon?: SuvyomIconName;
    collapseIcon?: SuvyomIconName;
    disabled?: boolean;
    padding?: 'none' | 'sm' | 'md' | 'lg';
    radius?: 'none' | 'sm' | 'md' | 'lg';
    borderColor?: string | null;
    ariaLabel?: string;
    projectedLegend?: string;
    header?: string;
    content?: string;
    footer?: string;
  };
}

export interface CheckboxPreviewConfig {
  type: 'checkbox';

  props: {
    label?: string;
    description?: string;
    helperText?: string;
    errorMessage?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'outlined' | 'filled';
    checked?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    invalid?: boolean;
    inputId?: string;
    name?: string;
    ariaLabel?: string;
    ariaLabelledBy?: string;
  };

  showCheckedValue?: boolean;
  checkedValueLabel?: string;
}
export interface ColorPickerPreviewConfig {
  type: 'color-picker';
  props: {
    label?: string;
    inputId?: string;
    name?: string;
    size?: 'sm' | 'md' | 'lg';
    format?: 'hex' | 'rgb' | 'hsl';
    disabled?: boolean;
    required?: boolean;
    showTextInput?: boolean;
    presets?: string[];
    helperText?: string;
    errorMessage?: string;
    ariaLabel?: string;
  };
  showSelectedValue?: boolean;
  selectedValueLabel?: string;
}
export interface DatePickerPreviewConfig {
  type: 'date-picker';
  props: {
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    selectionMode?: 'single' | 'multiple' | 'range';
    size?: 'sm' | 'md' | 'lg';
    variant?: 'outlined' | 'filled' | 'underlined';
    dateFormat?: string;
    monthDisplayFormat?: 'short' | 'long' | 'narrow';
    showTime?: boolean;
    timeOnly?: boolean;
    hourFormat?: '12' | '24';
    showSeconds?: boolean;
    timeStep?: number;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    invalid?: boolean;
    inline?: boolean;
    readonlyInput?: boolean;
    fluid?: boolean;
    showIcon?: boolean;
    showClear?: boolean;
    showToday?: boolean;
    minDate?: Date | null;
    maxDate?: Date | null;
    disabledDates?: Date[];
    disabledDays?: number[];
    firstDayOfWeek?: number;
    maxDateCount?: number | null;
    locale?: string;
  };
  showSelectedValue?: boolean;
  selectedValueLabel?: string;
}
export interface IconPreviewConfig {
  type: 'icon';
  props?: {
    name?: SuvyomIconName;
    names?: SuvyomIconName[];
    size?: SuvyomIconSize;
    ariaLabel?: string;
  };
}
export interface FileUploadPreviewConfig {
  type: 'file-upload';
  props: {
    label?: string;
    inputId?: string;
    name?: string;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    required?: boolean;
    maxFiles?: number;
    maxFileSize?: number;
    helperText?: string;
    errorMessage?: string;
    browseLabel?: string;
  };
  showSelectedFiles?: boolean;
}
export interface FormFieldPreviewConfig {
  type: 'form-field';
  props: {
    label?: string;
    inputId?: string;
    hint?: string;
    error?: string;
    required?: boolean;
    optional?: boolean;
    disabled?: boolean;
    invalid?: boolean;
  };
}
export interface InputPreviewConfig {
  type: 'input';
  props: {
    type?: 'text' | 'email' | 'password' | 'number' | 'search';
    size?: 'sm' | 'md' | 'lg';
    label?: string;
    floatLabel?: 'none' | 'over' | 'in' | 'on';
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    invalid?: boolean;
    autocomplete?: string;
    name?: string;
    inputId?: string;
    value?: string | number;
    leadingContent?: string;
    trailingContent?: string;
  };
}
export interface InputNumberPreviewConfig {
  type: 'input-number';
  props: {
    label?: string;
    placeholder?: string;
    size?: 'sm' | 'md' | 'lg';
    mode?: 'decimal' | 'currency';
    currency?: string;
    locale?: string;
    prefix?: string;
    suffix?: string;
    min?: number | null;
    max?: number | null;
    step?: number;
    minFractionDigits?: number;
    maxFractionDigits?: number;
    useGrouping?: boolean;
    showButtons?: boolean;
    buttonLayout?: 'stacked' | 'horizontal';
    showClear?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    invalid?: boolean;
    inputId?: string;
    name?: string;
    helperText?: string;
    errorMessage?: string;
    ariaLabel?: string;
    value?: number | null;
  };
}
export interface InputOtpPreviewConfig {
  type: 'input-otp';
  props: {
    length?: number;
    type?: 'number' | 'alphanumeric';
    size?: 'sm' | 'md' | 'lg';
    mask?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    invalid?: boolean;
    inputId?: string;
    ariaLabel?: string;
    autoFocus?: boolean;
    separatorAfter?: number;
  };
}
export interface InputTagsPreviewConfig {
  type: 'input-tags';
  props: {
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    invalid?: boolean;
    inputId?: string;
    name?: string;
    ariaLabel?: string;
    maxTags?: number | null;
    minLength?: number;
    maxLength?: number | null;
    allowDuplicates?: boolean;
    addOnBlur?: boolean;
    separators?: string[];
    trimWhitespace?: boolean;
    value?: string[];
  };
}
export interface MultiSelectPreviewConfig {
  type: 'multi-select';
  props: {
    options?: {
      label: string;
      value: string | number;
      group?: string;
      description?: string;
      disabled?: boolean;
    }[];
    label?: string;
    placeholder?: string;
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    required?: boolean;
    invalid?: boolean;
    loading?: boolean;
    filter?: boolean;
    showSelectAll?: boolean;
    showClear?: boolean;
    display?: 'comma' | 'chip';
    maxSelectedLabels?: number;
    selectionLimit?: number | null;
    inputId?: string;
    name?: string;
    helperText?: string;
    errorMessage?: string;
    emptyMessage?: string;
    ariaLabel?: string;
  };
}
export interface PasswordPreviewConfig {
  type: 'password';
  props: {
    label?: string;
    placeholder?: string;
    size?: 'sm' | 'md' | 'lg';
    inputId?: string;
    name?: string;
    autocomplete?: string;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    invalid?: boolean;
    helperText?: string;
    errorMessage?: string;
    showToggle?: boolean;
    showStrength?: boolean;
    showRequirements?: boolean;
    minLength?: number;
    requireUppercase?: boolean;
    requireLowercase?: boolean;
    requireNumber?: boolean;
    requireSpecial?: boolean;
    strengthLabel?: string;
    ariaLabel?: string;
  };
}
export interface RadioPreviewConfig {
  type: 'radio';
  props: {
    id?: string;
    name?: string;
    value?: string | number;
    label?: string;
    description?: string;
    checked?: boolean;
    disabled?: boolean;
    required?: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'standard' | 'card';
  };
}
export interface RadioGroupPreviewConfig {
  type: 'radio-group';
  props: {
    options?: {
      label: string;
      value: string | number;
      description?: string;
      disabled?: boolean;
    }[];
    label?: string;
    description?: string;
    helperText?: string;
    errorMessage?: string;
    name?: string;
    groupId?: string;
    layout?: 'horizontal' | 'vertical';
    variant?: 'standard' | 'card';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    required?: boolean;
    invalid?: boolean;
  };
}
export interface RatingPreviewConfig {
  type: 'rating';
  props: {
    value?: number;
    max?: number;
    allowHalf?: boolean;
    allowClear?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
    label?: string;
    showValue?: boolean;
    cancelLabel?: string;
    icon?: 'star' | 'heart';
    inputId?: string;
    ariaLabel?: string;
  };
}
export interface SelectPreviewConfig {
  type: 'select';
  props: {
    options: {
      label: string;
      value: string | number;
      description?: string;
      disabled?: boolean;
      group?: string;
    }[];
    value?: string | number | null | Array<string | number>;
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    emptyMessage?: string;
    searchPlaceholder?: string;
    inputId?: string;
    name?: string;
    multiple?: boolean;
    searchable?: boolean;
    clearable?: boolean;
    required?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    loading?: boolean;
    closeOnSelect?: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'outlined' | 'filled' | 'underlined';
  };
}
export interface SliderPreviewConfig {
  type: 'slider';
  props?: {
    min?: number;
    max?: number;
    step?: number;
    range?: boolean;
    orientation?: 'horizontal' | 'vertical';
    disabled?: boolean;
    readonly?: boolean;
    showValue?: boolean;
    showTooltip?: boolean;
    showMarks?: boolean;
    marks?: number[];
    label?: string;
    size?: 'sm' | 'md' | 'lg';
    inputId?: string;
    ariaLabel?: string;
  };
}
export interface TextareaPreviewConfig {
  type: 'textarea';
  props?: {
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;

    size?: 'sm' | 'md' | 'lg';
    variant?: 'outlined' | 'filled' | 'underlined';
    floatLabel?: 'none' | 'over' | 'in';

    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    invalid?: boolean;

    autoResize?: boolean;
    rows?: number;
    minRows?: number;
    maxRows?: number;
    resize?: 'none' | 'both' | 'horizontal' | 'vertical';

    maxlength?: number | null;
    minlength?: number | null;
    showCount?: boolean;
    clearable?: boolean;

    name?: string;
    inputId?: string;
    ariaLabel?: string;
    autocomplete?: string;
    spellcheck?: boolean;
  };
}
export interface ToggleSwitchPreviewConfig {
  type: 'toggle-switch';
  props?: {
    checked?: boolean;
    size?: 'sm' | 'md' | 'lg';
    label?: string;
    description?: string;
    onLabel?: string;
    offLabel?: string;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    invalid?: boolean;
    inputId?: string;
    name?: string;
    ariaLabel?: string;
  };
}
export interface DataViewPreviewConfig {
  type: 'data-view';

  props?: {
    value?: readonly Record<string, unknown>[];
    layout?: 'list' | 'grid';
    showLayoutSwitcher?: boolean;
    gridColumns?: number | 'auto';
    minItemWidth?: string;

    loading?: boolean;
    emptyMessage?: string;

    paginator?: boolean;
    lazy?: boolean;
    first?: number;
    rows?: number;
    totalRecords?: number;
    rowsPerPageOptions?: readonly number[];
    paginatorPosition?: 'top' | 'bottom' | 'both';
    showCurrentPageReport?: boolean;

    sortOptions?: {
      label: string;
      field: string;
      order?: 1 | -1;
    }[];

    // Documentation preview setting; not a SuvyomDataView input.
    customTemplates?: boolean;
  };
}
export interface OrderListPreviewConfig {
  type: 'order-list';
  props?: {
    value?: unknown[];
    header?: string;
    disabled?: boolean;
    dragDrop?: boolean;
    selectionMode?: 'single' | 'multiple';
    controlsPosition?: 'left' | 'right';
    ariaLabel?: string;
    customTemplate?: boolean;
  };
}
export interface OrganizationChartPreviewConfig {
  type: 'organization-chart';
  props?: {
    value?: Record<string, unknown>[];
    layout?: 'vertical' | 'horizontal';
    selectionMode?: 'single' | 'multiple' | 'none';
    disabled?: boolean;
    collapsible?: boolean;
    connector?: boolean;
    ariaLabel?: string;
    customTemplate?: boolean;
  };
}
export interface PaginatorPreviewConfig {
  type: 'paginator';
  props?: {
    totalRecords?: number;
    first?: number;
    rows?: number;
    rowsPerPageOptions?: number[];
    pageLinkCount?: number;
    showPageLinks?: boolean;
    showFirstLastIcon?: boolean;
    showRowsPerPage?: boolean;
    showCurrentPageReport?: boolean;
    disabled?: boolean;
    currentPageReportTemplate?: string;
    ariaLabel?: string;
  };
}
export interface PickListPreviewConfig {
  type: 'pick-list';
  props?: {
    source?: unknown[];
    target?: unknown[];
    sourceHeader?: string;
    targetHeader?: string;
    disabled?: boolean;
    responsive?: boolean;
    ariaLabel?: string;
    filter?: boolean;
    filterPlaceholder?: string;
    filterBy?: string;
    sourceEmptyMessage?: string;
    targetEmptyMessage?: string;
    showMoveControls?: boolean;
    showReorderControls?: boolean;
    customTemplate?: boolean;
  };
}
export interface TablePreviewConfig {
  type: 'table';
  props?: {
    value?: unknown[];
    columns?: Array<{
      field: string;
      header: string;
      sortable?: boolean;
      filterable?: boolean;
      hidden?: boolean;
      width?: string;
      minWidth?: string;
      align?: 'left' | 'center' | 'right';
    }>;
    disabled?: boolean;
    loading?: boolean;
    stripedRows?: boolean;
    showGridlines?: boolean;
    responsive?: boolean;
    emptyMessage?: string;
    loadingMessage?: string;
    ariaLabel?: string;
    sortable?: boolean;
    filterable?: boolean;
    globalFilterFields?: string[];
    paginator?: boolean;
    first?: number;
    rows?: number;
    rowsPerPageOptions?: number[];
    selectionMode?: 'single' | 'multiple' | 'none';
    selection?: unknown[];
    dataKey?: string;
  };
}
export interface TreePreviewNode {
  key?: string | number;
  label: string;
  data?: unknown;
  icon?: string;
  children?: TreePreviewNode[];
  expanded?: boolean;
  leaf?: boolean;
  disabled?: boolean;
  selectable?: boolean;
}
export interface TreePreviewConfig {
  type: 'tree';
  props?: {
    value?: TreePreviewNode[];
    disabled?: boolean;
    loading?: boolean;
    selectionMode?: 'single' | 'multiple' | 'checkbox' | 'none';
    selection?: TreePreviewNode[];
    expandedKeys?: Record<string, boolean>;
    filterable?: boolean;
    filterPlaceholder?: string;
    filterValue?: string;
    ariaLabel?: string;
    emptyMessage?: string;
    loadingMessage?: string;
    showNodeIcons?: boolean;
    customTemplate?: boolean;
  };
}
export interface TreeTablePreviewNode {
  key?: string | number;
  data: Record<string, unknown>;
  children?: TreeTablePreviewNode[];
  expanded?: boolean;
  selectable?: boolean;
  disabled?: boolean;
}
export interface TreeTablePreviewColumn {
  field: string;
  header: string;
  sortable?: boolean;
  width?: string;
  minWidth?: string;
  align?: 'left' | 'center' | 'right';
}
export interface TreeTablePreviewConfig {
  type: 'tree-table';
  props?: {
    value?: TreeTablePreviewNode[];
    columns?: TreeTablePreviewColumn[];

    disabled?: boolean;
    loading?: boolean;
    stripedRows?: boolean;
    showGridlines?: boolean;
    showRootToggler?: boolean;

    selectionMode?: 'single' | 'multiple' | 'none';
    selection?: TreeTablePreviewNode[];

    expandedKeys?: Record<string, boolean>;

    dataKey?: string;
    sortable?: boolean;
    sortField?: string | null;
    sortOrder?: 1 | -1;

    emptyMessage?: string;
    loadingMessage?: string;
    ariaLabel?: string;
  };
}
export interface BreadcrumbPreviewItem {
  label: string;
  url?: string;
  disabled?: boolean;
}
export interface BreadcrumbPreviewConfig {
  type: 'breadcrumb';
  props?: {
    items?: BreadcrumbPreviewItem[];
    separator?: string;
    ariaLabel?: string;
  };
}
export interface CommandMenuPreviewCommand {
  id: string;
  label: string;
  icon?: SuvyomIconName;
  group?: string;
  keywords?: string[];
  shortcut?: string;
  disabled?: boolean;
}
export interface CommandMenuPreviewConfig {
  type: 'command-menu';
  props?: {
    commands?: CommandMenuPreviewCommand[];
    shortcut?: string;
    placeholder?: string;
  };
}
export interface ContextMenuPreviewConfig {
  type: 'context-menu';
  props?: {
    items?: SuvyomMenuItem[];
    ariaLabel?: string;
  };
}
export interface DockPreviewConfig {
  type: 'dock';
  props?: {
    items?: SuvyomDockItem[];
    position?: 'top' | 'bottom' | 'left' | 'right';
    orientation?: 'horizontal' | 'vertical';
    showLabels?: boolean;
    activeId?: string | null;
  };
}
export interface MegaMenuPreviewConfig {
  type: 'mega-menu';
  props?: {
    sections?: SuvyomMegaMenuSection[];
    ariaLabel?: string;
  };
}
export interface MenuPreviewConfig {
  type: 'menu';
  props?: {
    items?: SuvyomMenuItem[];
    popup?: boolean;
    ariaLabel?: string;
  };
}
export interface MenubarPreviewConfig {
  type: 'menubar';
  props?: {
    items?: SuvyomMenuItem[];
    ariaLabel?: string;
  };
}
export interface StepperPreviewStep {
  id?: string;
  label: string;
  description?: string;
  icon?: SuvyomIconName | null;
  disabled?: boolean;
  optional?: boolean;
}
export interface StepperPreviewConfig {
  type: 'stepper';
  props?: {
    steps?: StepperPreviewStep[];
    activeIndex?: number;
    orientation?: 'horizontal' | 'vertical';
    linear?: boolean;
    clickable?: boolean;
    showNavigation?: boolean;
    nextLabel?: string;
    previousLabel?: string;
    ariaLabel?: string;
  };
}
export interface TabsPreviewTab {
  id?: string;
  label: string;
  icon?: SuvyomIconName | null;
  disabled?: boolean;
}
export interface TabsPreviewConfig {
  type: 'tabs';
  props?: {
    tabs?: TabsPreviewTab[];
    activeIndex?: number;
    orientation?: 'horizontal' | 'vertical';
    ariaLabel?: string;
  };
}
export interface AccordionPreviewItem {
  id: string;
  title: string;
  disabled?: boolean;
  expandedByDefault?: boolean;
}
export interface AccordionPreviewConfig {
  type: 'accordion';
  props?: {
    items?: AccordionPreviewItem[];
    mode?: 'single' | 'multiple';
    disabled?: boolean;
    bordered?: boolean;
  };
}
export interface CardPreviewConfig {
  type: 'card';
  props?: {
    title?: string;
    subtitle?: string;
    variant?: 'outlined' | 'elevated' | 'filled';
    color?:
      | 'primary'
      | 'secondary'
      | 'success'
      | 'info'
      | 'warning'
      | 'danger'
      | 'neutral';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    radius?: 'none' | 'sm' | 'md' | 'lg';
    ariaLabel?: string;
    backgroundColor?: string | null;
    borderColor?: string | null;
    textColor?: string | null;
    header?: string;
    media?: string;
    content?: string;
    footer?: string;
  };
}
