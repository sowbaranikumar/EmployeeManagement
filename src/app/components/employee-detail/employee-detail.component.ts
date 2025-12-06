// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-employee-detail',
//   imports: [],
//   templateUrl: './employee-detail.html',
//   styleUrl: './employee-detail.css',
// })
// export class EmployeeDetail {

// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../service/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.css']
})
export class EmployeeDetailComponent implements OnInit {
  employee: Employee | undefined;

  constructor(
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.employee = this.employeeService.getEmployee(id);
      if (!this.employee) {
        this.router.navigate(['/']);
      }
    });
  }

  deleteEmployee(): void {
    if (this.employee && confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(this.employee.id);
      this.router.navigate(['/']);
    }
  }

  calculateTenure(): string {
    if (!this.employee) return '';
    const joining = new Date(this.employee.joiningDate);
    const now = new Date();
    const years = now.getFullYear() - joining.getFullYear();
    const months = now.getMonth() - joining.getMonth();
    
    let tenure = '';
    if (years > 0) tenure += `${years} year${years > 1 ? 's' : ''}`;
    if (months > 0) tenure += ` ${months} month${months > 1 ? 's' : ''}`;
    
    return tenure || 'Less than a month';
  }
}