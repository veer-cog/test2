// components/data-grid/data-grid.component.ts
import { Component, input } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-data-grid',
  standalone: true,
  imports: [AgGridAngular],
  template: `
@defer{
<ag-grid-angular
      class="ag-theme-quartz"
      style="height: 400px; width: 100%;"
      [rowData]="rows()"
      [columnDefs]="cols()"
      [pagination]="true"
      [paginationPageSize]="10">
    </ag-grid-angular>
}
@placeholder{
<p>Loading....</p>
}

  `
})
export class DataGridComponent {
  rows = input.required<any[]>();
  cols = input.required<ColDef[]>();
}
