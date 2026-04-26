import { Component, inject } from '@angular/core';
import { MaterialModule } from '../../modules/material-module';
import { CommonModule } from '@angular/common';
import { Employee } from '../../interfaces/employee';
import { AnalyticsTable } from '../analytics-table/analytics-table';
import { Observable } from 'rxjs';
import { Department } from '../../interfaces/department';
import { DepartmentsService } from '../../services/departments';

@Component({
  selector: 'app-analytics',
  imports: [
    CommonModule,
    MaterialModule,
    AnalyticsTable,
  ],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss',
})
export class Analytics {
  private departmentsService: DepartmentsService = inject(DepartmentsService);
  departments$: Observable<Department[]> = this.departmentsService.getDepartments();
    
    

}
