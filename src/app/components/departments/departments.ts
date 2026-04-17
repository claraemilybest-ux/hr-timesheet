import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../modules/material-module';
import { Department } from '../../interfaces/department';
import { DepartmentsService } from '../../services/departments';
import { Router } from '@angular/router';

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
  departments!: Department[];

  constructor(
    private departmentsService: DepartmentsService,
    private router: Router // <-- New
  ) {}

  ngOnInit(): void {
    this.departmentsService.getDepartments().subscribe(departments => {
      this.departments = departments;
    });
  }

  // <-- New
  goToDepartment(departmentId: string): void {
    this.router.navigate(['/timesheet', {id: departmentId}]);
  }
}
