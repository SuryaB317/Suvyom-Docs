import { ChangeDetectionStrategy, Component, inject, Input } from '@angular/core';
import { OnChanges, OnDestroy  } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DocPreviewConfig } from '../../models/doc-example.model';
import { TreePreviewNode } from '../../models/doc-example.model';
import type { TreeTablePreviewNode } from '../../models/doc-example.model';

import {
  SuvyomAutocomplete,
  SuvyomBreadcrumb,
  SuvyomCascadeSelect,
  SuvyomCheckbox,
  SuvyomColorPicker,
  SuvyomCommandMenu,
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
  SuvyomOrganizationChart,
  type SuvyomOrganizationChartNode,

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
  SuvyomContextMenu,
  SuvyomDock,
  SuvyomMegaMenu,
  SuvyomMenu,
  SuvyomMenubar,
  SuvyomMenuItem,
  SuvyomStepper,
  SuvyomStep,
  SuvyomTab,
  SuvyomTabs,
  SuvyomAccordion,
  SuvyomAccordionItem,
  SuvyomCard,
  SuvyomDivider,
  SuvyomFieldset,
  SuvyomPanel,
  SuvyomSplitter,
  SuvyomButton,
  SuvyomSpeedDial,
  SuvyomToggleButton,
  SuvyomConfirmDialog,
  SuvyomConfirmPopup,
  SuvyomDialog,
  SuvyomDrawer,
  SuvyomPopover,
  SuvyomCarousel,
  SuvyomGallery,
  SuvyomIcon,
  SuvyomSkeleton,
  SuvyomMessage,
  SuvyomTimeline,
  SuvyomToastService,
  SuvyomToast,
  SuvyomTooltip,
} from 'suvyom';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-doc-preview',
  standalone: true,
  imports: [
    CommonModule,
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
    SuvyomButton,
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
    SuvyomMegaMenu,
    SuvyomMenu,
    SuvyomSplitter,
    SuvyomTimeline,
    SuvyomToast,
    SuvyomStepper,
    SuvyomStep,
    SuvyomMenubar,
    SuvyomDataView,
    SuvyomPopover,
    SuvyomDataViewItem,
    SuvyomDataViewHeader,
    SuvyomDataViewFooter,
    SuvyomDataViewEmpty,
    SuvyomOrderList,
    SuvyomOrganizationChart,
    SuvyomPanel,
    SuvyomTooltip,
    SuvyomPaginator,
    SuvyomPickList,
    SuvyomDialog,
    SuvyomDrawer,
    SuvyomTable,
    SuvyomTree,
    SuvyomTreeTable,
    SuvyomBreadcrumb,
    SuvyomCommandMenu,
    SuvyomContextMenu,
    SuvyomTabs,
    SuvyomTab,
    SuvyomAccordion,
    SuvyomAccordionItem,
    SuvyomConfirmDialog,
    SuvyomConfirmPopup,
    SuvyomDivider,
    SuvyomFieldset,
    SuvyomCard,
    SuvyomDock,
    SuvyomSpeedDial,
    SuvyomCarousel,
    SuvyomGallery,
    SuvyomIcon,
    SuvyomSkeleton,
    SuvyomMessage,
    SuvyomToggleButton
  ],
  templateUrl: './doc-preview.html',
  styleUrl: './doc-preview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocPreviewComponent implements OnChanges, OnDestroy  {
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

  commandMenuVisibility: Record<string, boolean> = {};
  commandMenuSelections: Record<string, string> = {};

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
    const id = this.exampleId;

    // Tree preview initialization
    if (this.preview.type === 'tree') {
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
if (this.preview.type === 'speed-dial') {
  this.speedDialVisibility = {
    ...this.speedDialVisibility,
    [this.exampleId]: this.preview.props?.visible ?? false,
  };
}
    // Command Menu preview initialization
    if (this.preview.type === 'command-menu') {
      this.commandMenuVisibility = {
        ...this.commandMenuVisibility,
        [id]: false,
      };

      this.commandMenuSelections = {
        ...this.commandMenuSelections,
        [id]: '',
      };
    }
    if (this.preview.type === 'dock') {
      this.dockActiveIds = {
        ...this.dockActiveIds,
        [this.exampleId]: this.preview.props?.activeId ?? null,
      };
    }
    if (this.preview.type === 'stepper') {
      this.stepperActiveIndices = {
        ...this.stepperActiveIndices,
        [this.exampleId]: this.preview.props?.activeIndex ?? 0,
      };
    }
    if (this.preview.type === 'tabs') {
      this.tabsActiveIndices = {
        ...this.tabsActiveIndices,
        [this.exampleId]: this.preview.props?.activeIndex ?? 0,
      };
    }
if (this.preview.type === 'popover') {
  this.popoverOpenStates = {
    ...this.popoverOpenStates,
    [this.exampleId]: this.preview.props?.open ?? false,
  };
}
    if (this.preview.type === 'fieldset') {
      this.fieldsetCollapsedStates = {
        ...this.fieldsetCollapsedStates,
        [this.exampleId]: this.preview.props?.collapsed ?? false,
      };
    }
    if (this.preview.type === 'panel') {
  this.panelCollapsedStates = {
    ...this.panelCollapsedStates,
    [this.exampleId]: this.preview.props?.collapsed ?? false,
  };
}
if (this.preview.type === 'dialog') {
  this.dialogOpenStates = {
    ...this.dialogOpenStates,
    [this.exampleId]: this.preview.props?.open ?? false,
  };
}
if (this.preview.type === 'splitter') {
  this.splitterValues = {
    ...this.splitterValues,
    [this.exampleId]: this.preview.props?.value ?? 50,
  };
}
if (this.preview.type === 'toggle-button') {
  this.toggleButtonStates = {
    ...this.toggleButtonStates,
    [this.exampleId]: this.preview.props?.checked ?? false,
  };
}
if (this.preview.type === 'confirm-dialog') {
  this.confirmDialogVisibility = {
    ...this.confirmDialogVisibility,
    [this.exampleId]: this.preview.props?.visible ?? false,
  };

  this.confirmDialogStatus = {
    ...this.confirmDialogStatus,
    [this.exampleId]: '',
  };
}
if (this.preview.type === 'confirm-popup') {
  this.confirmPopupOpenStates = {
    ...this.confirmPopupOpenStates,
    [this.exampleId]: this.preview.props?.open ?? false,
  };

this.confirmPopupStatuses = {
    ...this.confirmPopupStatuses,
    [this.exampleId]: '',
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

  getCommandMenuVisibility(): boolean {
    return this.commandMenuVisibility[this.exampleId] ?? false;
  }

  setCommandMenuVisibility(value: boolean): void {
    this.commandMenuVisibility = {
      ...this.commandMenuVisibility,
      [this.exampleId]: value,
    };
  }

  setCommandMenuSelection(command: { label: string }): void {
    this.commandMenuSelections = {
      ...this.commandMenuSelections,
      [this.exampleId]: command.label,
    };
  }

  getCommandMenuSelection(): string {
    return this.commandMenuSelections[this.exampleId] ?? '';
  }

  onContextMenuItemSelect(item: unknown): void {
    console.log('Context menu item selected:', item);
  }
  dockActiveIds: Record<string, string | null> = {};
  dockVisibility: Record<string, boolean> = {};

  getDockVisibility(): boolean {
    return this.dockVisibility[this.exampleId] ?? false;
  }

  setDockVisibility(visible: boolean): void {
    this.dockVisibility = {
      ...this.dockVisibility,
      [this.exampleId]: visible,
    };
  }
  getDockActiveId(): string | null {
    return this.dockActiveIds[this.exampleId] ?? null;
  }

  setDockActiveId(value: string | null): void {
    this.dockActiveIds = {
      ...this.dockActiveIds,
      [this.exampleId]: value,
    };
  }
  selectedMenuBarItem: Record<string, string> = {};

  setSelectedItem(item: SuvyomMenuItem): void {
    this.selectedMenuBarItem = {
      ...this.selectedMenuBarItem,
      [this.exampleId]: item.label,
    };
  }
  stepperActiveIndices: Record<string, number> = {};

  getStepperActiveIndex(): number {
    return this.stepperActiveIndices[this.exampleId] ?? 0;
  }

  setStepperActiveIndex(value: number): void {
    this.stepperActiveIndices = {
      ...this.stepperActiveIndices,
      [this.exampleId]: value,
    };
  }

  tabsActiveIndices: Record<string, number> = {};

  getTabsActiveIndex(): number {
    return this.tabsActiveIndices[this.exampleId] ?? 0;
  }

  setTabsActiveIndex(value: number): void {
    this.tabsActiveIndices = {
      ...this.tabsActiveIndices,
      [this.exampleId]: value,
    };
  }

  fieldsetCollapsedStates: Record<string, boolean> = {};
  getFieldsetCollapsed(): boolean {
    return this.fieldsetCollapsedStates[this.exampleId] ?? false;
  }

  setFieldsetCollapsed(value: boolean): void {
    this.fieldsetCollapsedStates = {
      ...this.fieldsetCollapsedStates,
      [this.exampleId]: value,
    };
  }
  panelCollapsedStates: Record<string, boolean> = {};

getPanelCollapsed(): boolean {
  return this.panelCollapsedStates[this.exampleId] ?? false;
}

setPanelCollapsed(value: boolean): void {
  this.panelCollapsedStates = {
    ...this.panelCollapsedStates,
    [this.exampleId]: value,
  };
}
splitterValues: Record<string, number> = {};

getSplitterValue(): number {
  return this.splitterValues[this.exampleId] ?? 50;
}

setSplitterValue(value: number): void {
  this.splitterValues = {
    ...this.splitterValues,
    [this.exampleId]: value,
  };
}
buttonClickCounts: Record<string, number> = {};

getButtonClickCount(): number {
  return this.buttonClickCounts[this.exampleId] ?? 0;
}

handleButtonPreviewClick(_event: MouseEvent): void {
  this.buttonClickCounts = {
    ...this.buttonClickCounts,
    [this.exampleId]: this.getButtonClickCount() + 1,
  };
}
speedDialVisibility: Record<string, boolean> = {};
speedDialActionCounts: Record<string, number> = {};

getSpeedDialVisibility(): boolean {
  return this.speedDialVisibility[this.exampleId] ?? false;
}

setSpeedDialVisibility(visible: boolean): void {
  this.speedDialVisibility = {
    ...this.speedDialVisibility,
    [this.exampleId]: visible,
  };
}

handleSpeedDialAction(): void {
  this.speedDialActionCounts = {
    ...this.speedDialActionCounts,
    [this.exampleId]: (this.speedDialActionCounts[this.exampleId] ?? 0) + 1,
  };
}

getSpeedDialActionCount(): number {
  return this.speedDialActionCounts[this.exampleId] ?? 0;
}
toggleButtonStates: Record<string, boolean> = {};

getToggleButtonState(): boolean {
  return this.toggleButtonStates[this.exampleId] ?? false;
}

setToggleButtonState(value: boolean): void {
  this.toggleButtonStates = {
    ...this.toggleButtonStates,
    [this.exampleId]: value,
  };
}confirmDialogVisibility: Record<string, boolean> = {};
confirmDialogStatus: Record<string, string> = {};

getConfirmDialogVisibility(): boolean {
  return this.confirmDialogVisibility[this.exampleId] ?? false;
}

setConfirmDialogVisibility(visible: boolean): void {
  this.confirmDialogVisibility = {
    ...this.confirmDialogVisibility,
    [this.exampleId]: visible,
  };
}

handleConfirmDialogConfirmed(): void {
  this.confirmDialogStatus = {
    ...this.confirmDialogStatus,
    [this.exampleId]: 'Confirmed',
  };

  // The component intentionally leaves closing to its parent.
  this.setConfirmDialogVisibility(false);
}

handleConfirmDialogCancelled(): void {
  this.confirmDialogStatus = {
    ...this.confirmDialogStatus,
    [this.exampleId]: 'Cancelled',
  };
}

getConfirmDialogStatus(): string {
  return this.confirmDialogStatus[this.exampleId] ?? '';
}
confirmPopupOpenStates: Record<string, boolean> = {};
confirmPopupStatuses: Record<string, string> = {};

getConfirmPopupOpen(): boolean {
  return this.confirmPopupOpenStates[this.exampleId] ?? false;
}

setConfirmPopupOpen(open: boolean): void {
  this.confirmPopupOpenStates = {
    ...this.confirmPopupOpenStates,
    [this.exampleId]: open,
  };
}

handleConfirmPopupConfirmed(): void {
  this.confirmPopupStatuses = {
    ...this.confirmPopupStatuses,
    [this.exampleId]: 'Confirmed',
  };
}

handleConfirmPopupCancelled(): void {
  this.confirmPopupStatuses = {
    ...this.confirmPopupStatuses,
    [this.exampleId]: 'Cancelled',
  };
}

getConfirmPopupStatus(): string {
  return this.confirmPopupStatuses[this.exampleId] ?? '';
}
dialogOpenStates: Record<string, boolean> = {};

getDialogOpen(): boolean {
  return this.dialogOpenStates[this.exampleId] ?? false;
}

setDialogOpen(open: boolean): void {
  this.dialogOpenStates = {
    ...this.dialogOpenStates,
    [this.exampleId]: open,
  };
}
drawerOpenStates: Record<string, boolean> = {};
drawerStatuses: Record<string, string> = {};

getDrawerOpen(): boolean {
  return this.drawerOpenStates[this.exampleId] ?? false;
}

setDrawerOpen(open: boolean): void {
  this.drawerOpenStates = {
    ...this.drawerOpenStates,
    [this.exampleId]: open,
  };

  if (open) {
    this.drawerStatuses = {
      ...this.drawerStatuses,
      [this.exampleId]: '',
    };
  }
}

handleDrawerClose(): void {
  this.drawerOpenStates = {
    ...this.drawerOpenStates,
    [this.exampleId]: false,
  };

  this.drawerStatuses = {
    ...this.drawerStatuses,
    [this.exampleId]: 'Drawer closed',
  };
}

getDrawerStatus(): string {
  return this.drawerStatuses[this.exampleId] ?? '';
}
popoverOpenStates: Record<string, boolean> = {};

getPopoverOpen(): boolean {
  return this.popoverOpenStates[this.exampleId] ?? false;
}

setPopoverOpen(open: boolean): void {
  this.popoverOpenStates = {
    ...this.popoverOpenStates,
    [this.exampleId]: open,
  };
}

togglePopoverOpen(): void {
  this.setPopoverOpen(!this.getPopoverOpen());
}
messageClosedExamples: Record<string, boolean> = {};

handleMessagePreviewClosed(): void {
  this.messageClosedExamples = {
    ...this.messageClosedExamples,
    [this.exampleId]: true,
  };
}

isMessagePreviewClosed(): boolean {
  return this.messageClosedExamples[this.exampleId] ?? false;
}

private readonly toastService = inject(SuvyomToastService);

getToastPreviewKey(): string {
  return `suvyom-doc-${this.exampleId}`;
}
ngOnDestroy(): void {
  if (this.preview?.type === 'toast') {
    this.clearToastPreview();
  }
}

triggerToastPreview(): void {
  if (this.preview.type !== 'toast') return;

  const key = this.getToastPreviewKey();
  const action = this.preview.props?.action ?? 'basic';

  // Clear previous notifications belonging to this example.
  this.toastService.clear(key);

  switch (action) {
    case 'basic':
      this.toastService.add({
        key,
        severity: 'success',
        summary: 'Success',
        detail: 'Your changes have been saved.',
      });
      break;

    case 'severity':
      this.toastService.addAll(
        ([
          ['success', 'Success', 'Operation completed successfully.'],
          ['info', 'Information', 'Here is some useful information.'],
          ['warn', 'Warning', 'Please review your changes.'],
          ['error', 'Error', 'Something went wrong.'],
          ['secondary', 'Secondary', 'A secondary notification.'],
          ['contrast', 'Contrast', 'A high-contrast notification.'],
        ] as const).map(([severity, summary, detail]) => ({
          key,
          severity,
          summary,
          detail,
        })),
      );
      break;

    case 'position':
      this.toastService.add({
        key,
        severity: 'info',
        summary: 'Position example',
        detail: 'This toast uses the selected container position.',
      });
      break;

    case 'sticky':
      this.toastService.add({
        key,
        severity: 'warn',
        summary: 'Attention required',
        detail: 'This notification stays visible until closed.',
        sticky: true,
      });
      break;

    case 'lifetime':
      this.toastService.add({
        key,
        severity: 'info',
        summary: 'Custom duration',
        detail: 'This notification stays visible for five seconds.',
        life: 5000,
      });
      break;

    case 'non-closable':
      this.toastService.add({
        key,
        severity: 'info',
        summary: 'Notification',
        detail: 'This notification has no close button.',
        closable: false,
        life: 5000,
      });
      break;

    case 'custom-icon':
      this.toastService.add({
        key,
        severity: 'info',
        summary: 'Profile updated',
        detail: 'Your profile information is up to date.',
        icon: 'user',
      });
      break;

    case 'keyed':
      this.toastService.add({
        key,
        severity: 'success',
        summary: 'Keyed notification',
        detail: 'This message belongs to this example key.',
      });
      break;

    case 'service-methods':
      this.toastService.addAll([
        {
          key,
          summary: 'First notification',
          detail: 'Added through addAll().',
        },
        {
          key,
          summary: 'Second notification',
          detail: 'Another notification from the service.',
        },
      ]);
      break;
  }
}

clearToastPreview(): void {
  this.toastService.clear(this.getToastPreviewKey());
}

tooltipVisibleStates: Record<string, boolean> = {};
tooltipEventStatuses: Record<string, string> = {};

getTooltipVisible(): boolean {
  return this.tooltipVisibleStates[this.exampleId] ?? false;
}

setTooltipVisible(visible: boolean): void {
  this.tooltipVisibleStates = {
    ...this.tooltipVisibleStates,
    [this.exampleId]: visible,
  };
}

showTooltip(): void {
  this.setTooltipVisible(true);
}

hideTooltip(): void {
  this.setTooltipVisible(false);
}

handleTooltipOpened(): void {
  this.tooltipEventStatuses = {
    ...this.tooltipEventStatuses,
    [this.exampleId]: 'Tooltip opened event emitted.',
  };
}

handleTooltipClosed(): void {
  this.tooltipEventStatuses = {
    ...this.tooltipEventStatuses,
    [this.exampleId]: 'Tooltip closed event emitted.',
  };
}

getTooltipEventStatus(): string {
  return this.tooltipEventStatuses[this.exampleId] ?? 'Interact with the trigger to see events.';
}
}
