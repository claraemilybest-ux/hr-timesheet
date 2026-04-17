import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../modules/material-module';
import { Department } from '../../interfaces/department';
import { DepartmentsService } from '../../services/departments';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-departments',
  imports: [
    CommonModule,
    MaterialModule
  ],
  templateUrl: './departments.html',
  styleUrl: './departments.scss',
})
export class Departments implements OnInit {
  $departments!: Observable<Department[]>; // <-- New Observable variable (using $ prefix)

  constructor(
    private departmentsService: DepartmentsService,
    private router: Router // <-- New
  ) {}

  ngOnInit(): void {
    this.$departments = this.departmentsService.getDepartments();
  }

  // <-- New
  goToDepartment(departmentId: string): void {
    this.router.navigate(['/timesheet', {id: departmentId}]);
  }
}
