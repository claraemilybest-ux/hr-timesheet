import { CommonModule } from '@angular/common';
import { Component, OnInit, Input } from '@angular/core';
import { MaterialModule } from '../../modules/material-module';
import { Employee } from '../../interfaces/employee';

@Component({
  selector: 'app-analytics-table',
  imports: [CommonModule, MaterialModule],
  templateUrl: './analytics-table.html',
  styleUrl: './analytics-table.scss',
})
export class AnalyticsTable implements OnInit {
  // New Input property to receive the department ID from the parent
  @Input() departmentId: string | undefined;

  // We'll define the full employee data array here to filter against
  @Input() employeeData: Employee[] = [];

  // Variable to display table headings (will become an @Input() soon)
  weekdays: string[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  // The initial component state
  employees: Employee[] = [];

  getTotalHours(employee: Employee): number {
    return employee.monday + employee.tuesday + employee.wednesday
      + employee.thursday + employee.friday + employee.saturday + employee.sunday;
  }

  ngOnInit(): void {
    // Filter the full employeeData array based on the received departmentId
    this.employees = this.employeeData.filter(employee => employee.departmentId === this.departmentId);
  }

}
