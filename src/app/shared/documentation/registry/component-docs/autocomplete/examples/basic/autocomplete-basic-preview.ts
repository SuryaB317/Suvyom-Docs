import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  SuvyomAutocomplete,
  SuvyomAutocompleteOption,
} from 'suvyom';

@Component({
  selector: 'app-autocomplete-basic-preview',
  standalone: true,
  imports: [SuvyomAutocomplete, FormsModule],
  templateUrl: './autocomplete-basic-preview.html',
  styleUrl: './autocomplete-basic-preview.scss',
})
export class AutocompleteBasicPreview {
  selectedCountry: string | null = null;

  countries: SuvyomAutocompleteOption[] = [
    { label: 'India', value: 'IN', description: 'South Asia' },
    { label: 'Japan', value: 'JP', description: 'East Asia' },
    { label: 'Singapore', value: 'SG', description: 'Southeast Asia' },
    { label: 'Germany', value: 'DE', description: 'Central Europe' },
    { label: 'France', value: 'FR', description: 'Western Europe' },
    { label: 'Australia', value: 'AU', description: 'Oceania' },
  ];
}
