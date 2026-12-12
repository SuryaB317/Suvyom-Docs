
import { DocCodeVariant } from './doc-code.model';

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
  | RadioPreviewConfig;

export interface DocExample {
  id: string;
  title: string;
  description ?: string;
  preview ?: DocPreviewConfig;
  variants: DocCodeVariant[];
  defaultVariant?: string;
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
