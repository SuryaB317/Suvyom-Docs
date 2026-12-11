
import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  SuvyomAutocomplete,
  SuvyomAutocompleteOption,
} from 'suvyom';

const COUNTRIES: SuvyomAutocompleteOption[] = [
  { label: 'India', value: 'IN', description: 'South Asia' },
  { label: 'Japan', value: 'JP', description: 'East Asia' },
  { label: 'Singapore', value: 'SG', description: 'Southeast Asia' },
  { label: 'Germany', value: 'DE', description: 'Central Europe' },
  { label: 'France', value: 'FR', description: 'Western Europe' },
  { label: 'Australia', value: 'AU', description: 'Oceania' },
];

@Component({
  selector: 'app-autocomplete-helper-preview',
  standalone: true,
  imports: [SuvyomAutocomplete],
  template: `
    <div class="autocomplete-example">
      <suv-autocomplete
        label="Country"
        [options]="countries"
        placeholder="Search countries..."
        helperText="Start typing to see available countries."
      />
    </div>
  `,
  styles: [`
    .autocomplete-example {
      width: 100%;
      max-width: 420px;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteHelperPreview {
  countries = COUNTRIES;
}

@Component({
  selector: 'app-autocomplete-min-length-preview',
  standalone: true,
  imports: [SuvyomAutocomplete],
  template: `
    <div class="autocomplete-example">
      <suv-autocomplete
        label="Search countries"
        [options]="countries"
        placeholder="Type at least 2 characters..."
        [minLength]="2"
        helperText="Enter at least two characters to see suggestions."
      />
    </div>
  `,
  styles: [`
    .autocomplete-example {
      width: 100%;
      max-width: 420px;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteMinLengthPreview {
  countries = COUNTRIES;
}

@Component({
  selector: 'app-autocomplete-invalid-preview',
  standalone: true,
  imports: [SuvyomAutocomplete],
  template: `
    <div class="autocomplete-example">
      <suv-autocomplete
        label="Country"
        [options]="countries"
        placeholder="Select a country..."
        [invalid]="true"
        errorMessage="Please select a valid country."
      />
    </div>
  `,
  styles: [`
    .autocomplete-example {
      width: 100%;
      max-width: 420px;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteInvalidPreview {
  countries = COUNTRIES;
}
