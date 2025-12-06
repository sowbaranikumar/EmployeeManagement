// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-employee-form',
//   imports: [],
//   templateUrl: './employee-form.html',
//   styleUrl: './employee-form.css',
// })
// export class EmployeeForm {

// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../service/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit {
  employee: Employee = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    salary: 0,
    joiningDate: '',
    status: 'Active'
  };

  isEditMode = false;
  employeeId: number | null = null;
  departments = ['IT', 'HR', 'Finance', 'Marketing', 'Sales', 'Operations'];
  statuses: ('Active' | 'Inactive')[] = ['Active', 'Inactive'];

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.employeeId = +params['id'];
        const emp = this.employeeService.getEmployee(this.employeeId);
        if (emp) {
          this.employee = { ...emp };
        } else {
          this.router.navigate(['/']);
        }
      }
    });
  }

  onSubmit(): void {
    if (this.validateForm()) {
      if (this.isEditMode && this.employeeId) {
        this.employeeService.updateEmployee(this.employeeId, this.employee);
      } else {
        this.employeeService.addEmployee(this.employee);
      }
      this.router.navigate(['/']);
    }
  }

  validateForm(): boolean {
    if (!this.employee.firstName.trim()) {
      alert('First name is required');
      return false;
    }
    if (!this.employee.lastName.trim()) {
      alert('Last name is required');
      return false;
    }
    if (!this.employee.email.trim() || !this.isValidEmail(this.employee.email)) {
      alert('Valid email is required');
      return false;
    }
    if (!this.employee.phone.trim()) {
      alert('Phone number is required');
      return false;
    }
    if (!this.employee.department) {
      alert('Department is required');
      return false;
    }
    if (!this.employee.position.trim()) {
      alert('Position is required');
      return false;
    }
    if (this.employee.salary <= 0) {
      alert('Salary must be greater than 0');
      return false;
    }
    if (!this.employee.joiningDate) {
      alert('Joining date is required');
      return false;
    }
    return true;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}