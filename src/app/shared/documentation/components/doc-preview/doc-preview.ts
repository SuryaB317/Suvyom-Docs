import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DocPreviewConfig } from '../../models/doc-example.model';
import {
  SuvyomAutocomplete,
  SuvyomCascadeSelect,
  SuvyomCheckbox,
  SuvyomColorPicker,
  SuvyomDatePicker,
  SuvyomFileUpload,
  SuvyomFormField,
  SuvyomInput,
  SuvyomInputNumber,
  SuvyomInputOtp,
  SuvyomInputTags,
  SuvyomMultiSelect,
  SuvyomPassword,
  SuvyomRadio,
  SuvyomRadioGroup,
  SuvyomRating,
  SuvyomSelect,
  SuvyomSlider,
  SuvyomTextarea,
  SuvyomToggleSwitch
} from 'suvyom';


@Component({
  selector: 'app-doc-preview',
  standalone: true,
  imports: [
    FormsModule,
    SuvyomAutocomplete,
    SuvyomCascadeSelect,
    SuvyomCheckbox,
    SuvyomColorPicker,
    SuvyomDatePicker,
    SuvyomFileUpload,
    SuvyomFormField,
    SuvyomInput,
    SuvyomInputNumber,
    SuvyomInputOtp,
    SuvyomInputTags,
    SuvyomMultiSelect,
    SuvyomPassword,
    SuvyomRadio,
    SuvyomRadioGroup,
    SuvyomRating,
    SuvyomSelect,
    SuvyomSlider,
    SuvyomTextarea,
    SuvyomToggleSwitch
  ],
  templateUrl: './doc-preview.html',
  styleUrl: './doc-preview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocPreviewComponent {
  @Input({ required: true }) preview!: DocPreviewConfig;
  @Input() exampleId = 'default-example';

  selectedValue: unknown = null;
  checkedValue = false;

  radioValues: Record<string, string | number | null> = {};

  getRadioValue(): string | number | null {
    return this.radioValues[this.exampleId] ?? null;
  }

  setRadioValue(value: string | number): void {
    this.radioValues = {
      ...this.radioValues,
      [this.exampleId]: value,
    };
  }
}
