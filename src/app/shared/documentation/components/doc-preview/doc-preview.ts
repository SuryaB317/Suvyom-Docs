
import {
  ChangeDetectionStrategy,
  Component,
  Input,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  SuvyomAutocomplete,
} from 'suvyom';

import {
  DocPreviewConfig,
} from '../../models/doc-example.model';

@Component({
  selector: 'app-doc-preview',
  standalone: true,
  imports: [
    FormsModule,
    SuvyomAutocomplete,
  ],
  templateUrl: './doc-preview.html',
  styleUrl: './doc-preview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocPreviewComponent {
  @Input({ required: true }) preview!: DocPreviewConfig;

  selectedValue: string | number | null = null;
}
