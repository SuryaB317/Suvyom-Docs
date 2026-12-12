import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { OnChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DocPreviewConfig } from '../../models/doc-example.model';
import { TreePreviewNode } from '../../models/doc-example.model';
import type { TreeTablePreviewNode } from '../../models/doc-example.model';

import {
  SuvyomAutocomplete,
  SuvyomCascadeSelect,
  SuvyomCheckbox,
  SuvyomColorPicker,
  SuvyomDataView,
  SuvyomDataViewEmpty,
  SuvyomDataViewFooter,
  SuvyomDataViewHeader,
  SuvyomDataViewItem,
  SuvyomDatePicker,
  SuvyomFileUpload,
  SuvyomFormField,
  SuvyomInput,
  SuvyomInputNumber,
  SuvyomInputOtp,
  SuvyomInputTags,
  SuvyomMultiSelect,
  SuvyomOrderList,
  SuvyomOrganizationChart , type SuvyomOrganizationChartNode,
  SuvyomPaginator,
  SuvyomPassword,
  SuvyomPickList,
  SuvyomRadio,
  SuvyomRadioGroup,
  SuvyomRating,
  SuvyomSelect,
  SuvyomSlider,
  SuvyomTable,
  SuvyomTextarea,
  SuvyomToggleSwitch,
  SuvyomTree,
  SuvyomTreeTable,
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
    SuvyomToggleSwitch,
    SuvyomDataView,
    SuvyomDataViewItem,
    SuvyomDataViewHeader,
    SuvyomDataViewFooter,
    SuvyomDataViewEmpty,
    SuvyomOrderList,
    SuvyomOrganizationChart,
    SuvyomPaginator,
    SuvyomPickList,
    SuvyomTable,
    SuvyomTree,
    SuvyomTreeTable
  ],
  templateUrl: './doc-preview.html',
  styleUrl: './doc-preview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocPreviewComponent implements OnChanges{
  @Input({ required: true }) preview!: DocPreviewConfig;
  @Input() exampleId = 'default-example';

  selectedValue: unknown = null;
  checkedValue = false;

  paginatorFirst = 0;
  paginatorRows = 10;

  tableFirst = 0;
  tableRows = 10;
  tableSelection: unknown[] = [];

  pickListSource: unknown[] = ['Angular', 'React', 'Vue', 'Svelte'];

  pickListTarget: unknown[] = ['TypeScript'];
  orderListValue: unknown[] = [];
  orderListSelection: unknown[] = [];
  organizationChartSelection: SuvyomOrganizationChartNode[] = [];

  treeTableSelections: Record<string, TreeTablePreviewNode[]> = {};
treeTableExpandedKeys: Record<string, Record<string, boolean>> = {};
treeTableSortFields: Record<string, string | null> = {};
treeTableSortOrders: Record<string, 1 | -1> = {};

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



treeSelections: Record<string, TreePreviewNode[]> = {};
treeExpandedKeys: Record<string, Record<string, boolean>> = {};
treeFilterValues: Record<string, string> = {};

ngOnChanges(): void {
  if (this.preview.type !== 'tree') {
    return;
  }

  const id = this.exampleId;
  const props = this.preview.props;

  if (!(id in this.treeSelections)) {
    this.treeSelections = {
      ...this.treeSelections,
      [id]: [...(props?.selection ?? [])],
    };
  }

  if (!(id in this.treeExpandedKeys)) {
    this.treeExpandedKeys = {
      ...this.treeExpandedKeys,
      [id]: { ...(props?.expandedKeys ?? {}) },
    };
  }

  if (!(id in this.treeFilterValues)) {
    this.treeFilterValues = {
      ...this.treeFilterValues,
      [id]: props?.filterValue ?? '',
    };
  }
}

getTreeSelection(): TreePreviewNode[] {
  return this.treeSelections[this.exampleId] ?? [];
}

setTreeSelection(value: TreePreviewNode[]): void {
  this.treeSelections = {
    ...this.treeSelections,
    [this.exampleId]: value,
  };
}

getTreeExpandedKeys(): Record<string, boolean> {
  return this.treeExpandedKeys[this.exampleId] ?? {};
}

setTreeExpandedKeys(value: Record<string, boolean>): void {
  this.treeExpandedKeys = {
    ...this.treeExpandedKeys,
    [this.exampleId]: value,
  };
}

getTreeFilterValue(): string {
  return this.treeFilterValues[this.exampleId] ?? '';
}

setTreeFilterValue(value: string): void {
  this.treeFilterValues = {
    ...this.treeFilterValues,
    [this.exampleId]: value,
  };
}

getTreeTableSelection(): TreeTablePreviewNode[] {
  return this.treeTableSelections[this.exampleId] ?? [];
}

setTreeTableSelection(value: TreeTablePreviewNode[]): void {
  this.treeTableSelections = {
    ...this.treeTableSelections,
    [this.exampleId]: value,
  };
}

getTreeTableExpandedKeys(): Record<string, boolean> {
  return this.treeTableExpandedKeys[this.exampleId] ?? {};
}

setTreeTableExpandedKeys(value: Record<string, boolean>): void {
  this.treeTableExpandedKeys = {
    ...this.treeTableExpandedKeys,
    [this.exampleId]: value,
  };
}

getTreeTableSortField(): string | null {
  return this.treeTableSortFields[this.exampleId] ?? null;
}

setTreeTableSortField(value: string | null): void {
  this.treeTableSortFields = {
    ...this.treeTableSortFields,
    [this.exampleId]: value,
  };
}

getTreeTableSortOrder(): 1 | -1 {
  return this.treeTableSortOrders[this.exampleId] ?? 1;
}

setTreeTableSortOrder(value: 1 | -1): void {
  this.treeTableSortOrders = {
    ...this.treeTableSortOrders,
    [this.exampleId]: value,
  };
}
}
