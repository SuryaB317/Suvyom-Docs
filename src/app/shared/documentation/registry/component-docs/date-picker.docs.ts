
import { DocExample, DocPage } from '../../models';

const basicExample: DocExample = {
  id: 'basic',
  title: 'Basic',
  description:
    'Use the Date Picker to allow users to select a date. Bind the selected value using ngModel.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Select a date',
      placeholder: 'Choose a date...',
      showIcon: true,
    },
    showSelectedValue: true,
    selectedValueLabel: 'Selected date',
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
              fileName: 'date-picker-basic.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a date"
  [(ngModel)]="selectedDate"
  placeholder="Choose a date..."
/>

@if (selectedDate) {
  <p>Selected date: {{ selectedDate | date:'dd/MM/yyyy' }}</p>
}`,
            },
            {
              fileName: 'date-picker-basic.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomDatePicker } from 'suvyom';

@Component({
  selector: 'app-date-picker-basic',
  standalone: true,
  imports: [SuvyomDatePicker, FormsModule],
  templateUrl: './date-picker-basic.html',
})
export class DatePickerBasic {
  selectedDate: Date | null = null;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const dateFormatExample: DocExample = {
  id: 'date-format',
  title: 'Date Formats',
  description:
    'Customize the displayed date format using supported date format tokens.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Date of birth',
      placeholder: 'DD-MM-YYYY',
      dateFormat: 'dd-MM-yyyy',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'date-format',
          label: 'Date format',
          files: [
            {
              fileName: 'date-picker-format.html',
              language: 'html',
              code: `<suv-date-picker
  label="Date of birth"
  [(ngModel)]="dateOfBirth"
  dateFormat="dd-MM-yyyy"
/>`,
            },
            {
              fileName: 'date-picker-format.ts',
              language: 'typescript',
              code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuvyomDatePicker } from 'suvyom';

@Component({
  selector: 'app-date-picker-format',
  standalone: true,
  imports: [SuvyomDatePicker, FormsModule],
  templateUrl: './date-picker-format.html',
})
export class DatePickerFormat {
  dateOfBirth: Date | null = null;
}`,
            },
          ],
        },
      ],
    },
  ],
};

const selectionModesExample: DocExample = {
  id: 'selection-modes',
  title: 'Selection Modes',
  description:
    'Choose between single-date, multiple-date and date-range selection modes.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Select a date range',
      placeholder: 'Choose a date range...',
      selectionMode: 'range',
    },
  },
  variants: [
    {
      id: 'single',
      label: 'Single',
      codeGroups: [
        {
          id: 'single-selection',
          label: 'Single selection',
          files: [
            {
              fileName: 'date-picker-single.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a date"
  [(ngModel)]="selectedDate"
  selectionMode="single"
/>`,
            },
            {
              fileName: 'date-picker-single.ts',
              language: 'typescript',
              code: `selectedDate: Date | null = null;`,
            },
          ],
        },
      ],
    },
    {
      id: 'multiple',
      label: 'Multiple',
      codeGroups: [
        {
          id: 'multiple-selection',
          label: 'Multiple selection',
          files: [
            {
              fileName: 'date-picker-multiple.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select multiple dates"
  [(ngModel)]="selectedDates"
  selectionMode="multiple"
/>`,
            },
            {
              fileName: 'date-picker-multiple.ts',
              language: 'typescript',
              code: `selectedDates: Date[] = [];`,
            },
          ],
        },
      ],
    },
    {
      id: 'range',
      label: 'Range',
      codeGroups: [
        {
          id: 'range-selection',
          label: 'Range selection',
          files: [
            {
              fileName: 'date-picker-range.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a date range"
  [(ngModel)]="selectedRange"
  selectionMode="range"
/>`,
            },
            {
              fileName: 'date-picker-range.ts',
              language: 'typescript',
              code: `selectedRange: [Date | null, Date | null] = [null, null];`,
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
    'Use the available sizes to adjust the Date Picker control to your interface.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Select a date',
      size: 'lg',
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
              fileName: 'date-picker-small.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a date"
  size="sm"
/>`,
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
              fileName: 'date-picker-medium.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a date"
  size="md"
/>`,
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
              fileName: 'date-picker-large.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a date"
  size="lg"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const variantsExample: DocExample = {
  id: 'variants',
  title: 'Variants',
  description:
    'Choose an outlined, filled or underlined visual style for the Date Picker.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Select a date',
      variant: 'filled',
    },
  },
  variants: [
    {
      id: 'outlined',
      label: 'Outlined',
      codeGroups: [
        {
          id: 'outlined',
          label: 'Outlined variant',
          files: [
            {
              fileName: 'date-picker-outlined.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a date"
  variant="outlined"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'filled',
      label: 'Filled',
      codeGroups: [
        {
          id: 'filled',
          label: 'Filled variant',
          files: [
            {
              fileName: 'date-picker-filled.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a date"
  variant="filled"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'underlined',
      label: 'Underlined',
      codeGroups: [
        {
          id: 'underlined',
          label: 'Underlined variant',
          files: [
            {
              fileName: 'date-picker-underlined.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a date"
  variant="underlined"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const inlineExample: DocExample = {
  id: 'inline',
  title: 'Inline Calendar',
  description:
    'Display the calendar directly in the page instead of opening it from an input.',
  preview: {
    type: 'date-picker',
    props: {
      inline: true,
      showToday: true,
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'inline-calendar',
          label: 'Inline calendar',
          files: [
            {
              fileName: 'date-picker-inline.html',
              language: 'html',
              code: `<suv-date-picker
  [(ngModel)]="selectedDate"
  [inline]="true"
/>`,
            },
            {
              fileName: 'date-picker-inline.ts',
              language: 'typescript',
              code: `selectedDate: Date | null = null;`,
            },
          ],
        },
      ],
    },
  ],
};

const dateConstraintsExample: DocExample = {
  id: 'date-constraints',
  title: 'Minimum and Maximum Dates',
  description:
    'Restrict the selectable date range by setting minimum and maximum dates.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Choose an appointment date',
      minDate: new Date(2026, 0, 1),
      maxDate: new Date(2026, 11, 31),
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'date-constraints',
          label: 'Date constraints',
          files: [
            {
              fileName: 'date-picker-constraints.html',
              language: 'html',
              code: `<suv-date-picker
  label="Choose an appointment date"
  [(ngModel)]="appointmentDate"
  [minDate]="minDate"
  [maxDate]="maxDate"
/>`,
            },
            {
              fileName: 'date-picker-constraints.ts',
              language: 'typescript',
              code: `appointmentDate: Date | null = null;

minDate = new Date(2026, 0, 1);
maxDate = new Date(2026, 11, 31);`,
            },
          ],
        },
      ],
    },
  ],
};

const disabledDatesExample: DocExample = {
  id: 'disabled-dates',
  title: 'Disabled Dates and Days',
  description:
    'Prevent selection of specific dates or days of the week.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Choose an available date',
      disabledDays: [0, 6],
      disabledDates: [new Date(2026, 11, 25)],
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'disabled-dates',
          label: 'Disabled dates and days',
          files: [
            {
              fileName: 'date-picker-disabled-dates.html',
              language: 'html',
              code: `<suv-date-picker
  label="Choose an available date"
  [(ngModel)]="selectedDate"
  [disabledDays]="disabledDays"
  [disabledDates]="disabledDates"
/>`,
            },
            {
              fileName: 'date-picker-disabled-dates.ts',
              language: 'typescript',
              code: `selectedDate: Date | null = null;

// Sunday = 0, Saturday = 6
disabledDays = [0, 6];

disabledDates = [
  new Date(2026, 11, 25),
];`,
            },
          ],
        },
      ],
    },
  ],
};

const timeSelectionExample: DocExample = {
  id: 'time-selection',
  title: 'Date and Time Selection',
  description:
    'Enable the time selector alongside the calendar to select both a date and time.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Choose date and time',
      showTime: true,
      hourFormat: '24',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'date-time',
          label: 'Date and time',
          files: [
            {
              fileName: 'date-picker-time.html',
              language: 'html',
              code: `<suv-date-picker
  label="Choose date and time"
  [(ngModel)]="selectedDateTime"
  [showTime]="true"
  hourFormat="24"
/>`,
            },
            {
              fileName: 'date-picker-time.ts',
              language: 'typescript',
              code: `selectedDateTime: Date | null = null;`,
            },
          ],
        },
      ],
    },
  ],
};

const timeOnlyExample: DocExample = {
  id: 'time-only',
  title: 'Time Only',
  description:
    'Use timeOnly to display a time selector without the calendar.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Select a time',
      timeOnly: true,
      hourFormat: '12',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'time-only',
          label: 'Time only',
          files: [
            {
              fileName: 'date-picker-time-only.html',
              language: 'html',
              code: `<suv-date-picker
  label="Select a time"
  [(ngModel)]="selectedTime"
  [timeOnly]="true"
  hourFormat="12"
/>`,
            },
            {
              fileName: 'date-picker-time-only.ts',
              language: 'typescript',
              code: `selectedTime: Date | null = null;`,
            },
          ],
        },
      ],
    },
  ],
};

const statesExample: DocExample = {
  id: 'states',
  title: 'Disabled, Readonly and Required States',
  description:
    'Use the component states to control interaction and communicate field requirements.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Appointment date',
      required: true,
      readonly: false,
    },
  },
  variants: [
    {
      id: 'disabled',
      label: 'Disabled',
      codeGroups: [
        {
          id: 'disabled',
          label: 'Disabled state',
          files: [
            {
              fileName: 'date-picker-disabled.html',
              language: 'html',
              code: `<suv-date-picker
  label="Appointment date"
  [disabled]="true"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'readonly',
      label: 'Readonly',
      codeGroups: [
        {
          id: 'readonly',
          label: 'Readonly state',
          files: [
            {
              fileName: 'date-picker-readonly.html',
              language: 'html',
              code: `<suv-date-picker
  label="Appointment date"
  [readonly]="true"
/>`,
            },
          ],
        },
      ],
    },
    {
      id: 'required',
      label: 'Required',
      codeGroups: [
        {
          id: 'required',
          label: 'Required state',
          files: [
            {
              fileName: 'date-picker-required.html',
              language: 'html',
              code: `<suv-date-picker
  label="Appointment date"
  [required]="true"
/>`,
            },
          ],
        },
      ],
    },
  ],
};

const validationExample: DocExample = {
  id: 'validation',
  title: 'Helper Text and Invalid State',
  description:
    'Provide additional guidance and communicate validation feedback with helper text and an error message.',
  preview: {
    type: 'date-picker',
    props: {
      label: 'Appointment date',
      helperText: 'Choose a date for your appointment.',
      invalid: true,
      errorMessage: 'Please select a valid date.',
    },
  },
  variants: [
    {
      id: 'default',
      label: 'Default',
      codeGroups: [
        {
          id: 'validation',
          label: 'Validation',
          files: [
            {
              fileName: 'date-picker-validation.html',
              language: 'html',
              code: `<suv-date-picker
  label="Appointment date"
  [(ngModel)]="appointmentDate"
  helperText="Choose a date for your appointment."
  [invalid]="true"
  errorMessage="Please select a valid date."
/>`,
            },
            {
              fileName: 'date-picker-validation.ts',
              language: 'typescript',
              code: `appointmentDate: Date | null = null;`,
            },
          ],
        },
      ],
    },
  ],
};

export const DATE_PICKER_DOCS: DocPage = {
  title: 'Date Picker',
  description:
    'A date and time selection component that allows users to select single dates, multiple dates, date ranges and time values.',
  sections: [
    {
  id: 'usage',
  title: 'Usage',
  type: 'usage',
  content: `
\`\`\`ts
import { SuvyomDatePicker } from 'suvyom';
\`\`\`
  `,
},
    {
      id: 'examples',
      title: 'Examples',
      type: 'examples',
      examples: [
        basicExample,
        dateFormatExample,
        selectionModesExample,
        sizesExample,
        variantsExample,
        inlineExample,
        dateConstraintsExample,
        disabledDatesExample,
        timeSelectionExample,
        timeOnlyExample,
        statesExample,
        validationExample,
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
              name: 'value',
              type: 'SuvyomDateValue',
              description: 'The selected date, dates or date range.',
              defaultValue: 'null',
            },
            {
              name: 'selectionMode',
              type: "'single' | 'multiple' | 'range'",
              description: 'Controls how dates can be selected.',
              defaultValue: "'single'",
            },
            {
              name: 'size',
              type: "'sm' | 'md' | 'lg'",
              description: 'Controls the component size.',
              defaultValue: "'md'",
            },
            {
              name: 'variant',
              type: "'outlined' | 'filled' | 'underlined'",
              description: 'Controls the visual style.',
              defaultValue: "'outlined'",
            },
            {
              name: 'dateFormat',
              type: 'string',
              description: 'Format used to display the selected date.',
              defaultValue: "'dd/MM/yyyy'",
            },
            {
              name: 'monthDisplayFormat',
              type: "'short' | 'long' | 'narrow'",
              description: 'Controls the displayed month name format.',
              defaultValue: "'short'",
            },
            {
              name: 'showTime',
              type: 'boolean',
              description: 'Displays the time selector with the calendar.',
              defaultValue: 'false',
            },
            {
              name: 'timeOnly',
              type: 'boolean',
              description: 'Displays a time selector without the calendar.',
              defaultValue: 'false',
            },
            {
              name: 'hourFormat',
              type: "'12' | '24'",
              description: 'Controls the hour format.',
              defaultValue: "'24'",
            },
            {
              name: 'showSeconds',
              type: 'boolean',
              description: 'Displays the seconds selector.',
              defaultValue: 'false',
            },
            {
              name: 'timeStep',
              type: 'number',
              description: 'Controls the time increment.',
              defaultValue: '1',
            },
            {
              name: 'label',
              type: 'string',
              description: 'Visible label displayed for the component.',
              defaultValue: "''",
            },
            {
              name: 'placeholder',
              type: 'string',
              description: 'Placeholder displayed when no value is selected.',
              defaultValue: "'Select date'",
            },
            {
              name: 'helperText',
              type: 'string',
              description: 'Helper text displayed below the component.',
              defaultValue: "''",
            },
            {
              name: 'errorMessage',
              type: 'string',
              description: 'Validation message displayed for an invalid field.',
              defaultValue: "''",
            },
            {
              name: 'disabled',
              type: 'boolean',
              description: 'Disables user interaction.',
              defaultValue: 'false',
            },
            {
              name: 'readonly',
              type: 'boolean',
              description: 'Prevents changing the selected value.',
              defaultValue: 'false',
            },
            {
              name: 'readonlyInput',
              type: 'boolean',
              description: 'Prevents direct text editing in the input.',
              defaultValue: 'false',
            },
            {
              name: 'required',
              type: 'boolean',
              description: 'Marks the field as required.',
              defaultValue: 'false',
            },
            {
              name: 'invalid',
              type: 'boolean',
              description: 'Displays the invalid state.',
              defaultValue: 'false',
            },
            {
              name: 'inline',
              type: 'boolean',
              description: 'Displays the calendar inline.',
              defaultValue: 'false',
            },
            {
              name: 'fluid',
              type: 'boolean',
              description: 'Makes the component take the available width.',
              defaultValue: 'false',
            },
            {
              name: 'showIcon',
              type: 'boolean',
              description: 'Displays the calendar trigger icon.',
              defaultValue: 'true',
            },
            {
              name: 'showClear',
              type: 'boolean',
              description: 'Displays a control to clear the selected value.',
              defaultValue: 'true',
            },
            {
              name: 'showToday',
              type: 'boolean',
              description: 'Displays the Today action.',
              defaultValue: 'true',
            },
            {
              name: 'minDate',
              type: 'Date | null',
              description: 'The earliest selectable date.',
              defaultValue: 'null',
            },
            {
              name: 'maxDate',
              type: 'Date | null',
              description: 'The latest selectable date.',
              defaultValue: 'null',
            },
            {
              name: 'disabledDates',
              type: 'Date[]',
              description: 'Specific dates that cannot be selected.',
              defaultValue: '[]',
            },
            {
              name: 'disabledDays',
              type: 'number[]',
              description: 'Days of the week that cannot be selected.',
              defaultValue: '[]',
            },
            {
              name: 'firstDayOfWeek',
              type: 'number',
              description: 'The first day of the calendar week.',
              defaultValue: '0',
            },
            {
              name: 'maxDateCount',
              type: 'number | null',
              description: 'Maximum number of dates allowed in multiple selection mode.',
              defaultValue: 'null',
            },
            {
              name: 'locale',
              type: 'string',
              description: 'Locale used for month and weekday names.',
              defaultValue: "'en'",
            },
            {
              name: 'inputId',
              type: 'string',
              description: 'ID used to associate the visible label with the input.',
              defaultValue: 'Generated ID',
            },
            {
              name: 'name',
              type: 'string',
              description: 'Name assigned to the form control.',
              defaultValue: "''",
            },
            {
              name: 'ariaLabel',
              type: 'string',
              description: 'Accessible label for the input.',
            },
            {
              name: 'ariaLabelledBy',
              type: 'string',
              description: 'ID of the element that labels the input.',
            },
          ],
        },
        {
          type: 'output',
          items: [
            {
              name: 'valueChange',
              type: 'OutputEmitterRef<SuvyomDateValue>',
              description: 'Emits when the selected value changes through the value model.',
            },
            {
              name: 'dateSelect',
              type: 'OutputEmitterRef<Date>',
              description: 'Emits when a date is selected.',
            },
            {
              name: 'opened',
              type: 'OutputEmitterRef<void>',
              description: 'Emits when the calendar or time panel opens.',
            },
            {
              name: 'closed',
              type: 'OutputEmitterRef<void>',
              description: 'Emits when the calendar or time panel closes.',
            },
            {
              name: 'cleared',
              type: 'OutputEmitterRef<void>',
              description: 'Emits when the selected value is cleared.',
            },
          ],
        },
        {
          type: 'model',
          items: [
            {
              name: 'SuvyomDateValue',
              type: 'type',
              description:
                'Supported values: Date, Date[], [Date | null, Date | null] or null.',
            },
            {
              name: 'SuvyomDateSelectionMode',
              type: 'type',
              description: "Supported selection modes: 'single', 'multiple' and 'range'.",
            },
            {
              name: 'SuvyomDatePickerSize',
              type: 'type',
              description: "Supported sizes: 'sm', 'md' and 'lg'.",
            },
            {
              name: 'SuvyomDatePickerVariant',
              type: 'type',
              description: "Supported variants: 'outlined', 'filled' and 'underlined'.",
            },
            {
              name: 'SuvyomHourFormat',
              type: 'type',
              description: "Supported hour formats: '12' and '24'.",
            },
            {
              name: 'SuvyomMonthDisplayFormat',
              type: 'type',
              description: "Supported month formats: 'short', 'long' and 'narrow'.",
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

The Date Picker uses input, button, dialog and grid semantics to communicate the date selection interface.

- **Visible label:** The label is associated with the input using the input ID.
- **Accessible name:** \`ariaLabel\` and \`ariaLabelledBy\` can provide an accessible name for the input.
- **Expanded state:** \`aria-expanded\` communicates whether the date panel is open.
- **Popup relationship:** \`aria-haspopup\` identifies the popup, and the input communicates its expanded state.
- **Dialog:** The calendar panel uses the dialog role.
- **Calendar grid:** The calendar uses grid, row, column header and grid cell semantics.
- **Selected date:** The selected date button exposes its pressed state.
- **Invalid state:** The input communicates validation state through \`aria-invalid\`.
- **Required state:** The input communicates whether a date is required.
- **Error message:** The component displays the configured error message.

Use a visible label whenever possible. If a visible label is not available, provide an appropriate \`ariaLabel\`.

Example:

\`\`\`html
<suv-date-picker
  label="Appointment date"
  inputId="appointment-date"
  [(ngModel)]="appointmentDate"
/>

<suv-date-picker
  ariaLabel="Choose your appointment date"
  [(ngModel)]="appointmentDate"
/>
\`\`\`

### Keyboard Support

| Key | Function |
| --- | --- |
| **Arrow Down** | Opens the date panel when it is closed. |
| **Enter** | Selects the selected date or today when the panel is open. |
| **Escape** | Closes the open date panel. |
| **Tab** | Moves focus through the component's focusable controls. |

### Accessibility Recommendations

- Provide a meaningful visible label or an appropriate \`ariaLabel\`.
- Use helper text to explain date requirements or restrictions.
- Communicate validation feedback using the invalid state and error message.
- Do not rely only on color to communicate validation states.
- Ensure the configured date format is familiar to the intended audience.
- Use minimum, maximum and disabled-date constraints to communicate valid selection choices.
`,
    },
  ],
};
