import { CommonModule, AsyncPipe, CurrencyPipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { Component, OnInit, Input, inject, OnChanges, SimpleChanges } from '@angular/core';
import { MaterialModule } from '../../modules/material-module';
import { Employee } from '../../interfaces/employee';
import { catchError, Observable, of, tap } from 'rxjs';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-analytics-table',
  imports: [CommonModule, MaterialModule, AsyncPipe, CurrencyPipe, DecimalPipe, TitleCasePipe],
  templateUrl: './analytics-table.html',
  styleUrl: './analytics-table.scss',
})
export class AnalyticsTable implements OnInit, OnChanges {
  weekdays: string[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  employees$: Observable<Employee[]> = of([]);
  @Input() departmentId!: string;
  private employeeService: EmployeeService = inject(EmployeeService);

  ngOnInit() {
    console.log('[AnalyticsTable] ngOnInit departmentId ->', this.departmentId);
    if (this.departmentId) {
      this.employees$ = this.employeeService.getEmployeeHoursByDepartment(this.departmentId).pipe(
        tap(list => console.log('[AnalyticsTable] ngOnInit employees for', this.departmentId, list)),
        catchError(err => {
          console.error('[AnalyticsTable] ngOnInit error', err);
          return of([]);
        })
      );
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    // // React to departmentId input changes
    // if (changes['departmentId'] && this.departmentId) {
    //   // Fetch new data whenever the departmentId input changes
    //   this.employees$ = this.employeeService.getEmployeeHoursByDepartment(this.departmentId);
    // }
    if (changes['departmentId']) {
      console.log('[AnalyticsTable] departmentId changed ->', this.departmentId);
      if (this.departmentId) {
        this.employees$ = this.employeeService.getEmployeeHoursByDepartment(this.departmentId).pipe(
          tap(list => console.log('[AnalyticsTable] ngOnChanges employees for', this.departmentId, list)),
          catchError(err => {
            console.error('[AnalyticsTable] ngOnChanges error', err);
            return of([]);
          })
        );
      } else {
        this.employees$ = of([]);
      }
    }
  }

  getTotalHours(employee: Employee): number {
    return employee.monday + employee.tuesday + employee.wednesday
      + employee.thursday + employee.friday + employee.saturday + employee.sunday;
  }
}