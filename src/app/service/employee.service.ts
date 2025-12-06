// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class Employee {
  
// }
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private employees: Employee[] = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      phone: '+1-555-0101',
      department: 'IT',
      position: 'Software Engineer',
      salary: 75000,
      joiningDate: '2022-01-15',
      status: 'Active'
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@company.com',
      phone: '+1-555-0102',
      department: 'HR',
      position: 'HR Manager',
      salary: 65000,
      joiningDate: '2021-06-20',
      status: 'Active'
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Johnson',
      email: 'michael.j@company.com',
      phone: '+1-555-0103',
      department: 'Finance',
      position: 'Accountant',
      salary: 60000,
      joiningDate: '2023-03-10',
      status: 'Active'
    },
    {
      id: 1,
      firstName: 'Jn',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      phone: '+1-555-0101',
      department: 'IT',
      position: 'Software Engineer',
      salary: 75000,
      joiningDate: '2022-01-15',
      status: 'Active'
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@company.com',
      phone: '+1-555-0102',
      department: 'HR',
      position: 'HR Manager',
      salary: 65000,
      joiningDate: '2021-06-20',
      status: 'Active'
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Johnson',
      email: 'michael.j@company.com',
      phone: '+1-555-0103',
      department: 'Finance',
      position: 'Accountant',
      salary: 60000,
      joiningDate: '2023-03-10',
      status: 'Active'
    },
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      phone: '+1-555-0101',
      department: 'IT',
      position: 'Software Engineer',
      salary: 75000,
      joiningDate: '2022-01-15',
      status: 'Active'
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@company.com',
      phone: '+1-555-0102',
      department: 'HR',
      position: 'HR Manager',
      salary: 65000,
      joiningDate: '2021-06-20',
      status: 'Active'
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Johnson',
      email: 'michael.j@company.com',
      phone: '+1-555-0103',
      department: 'Finance',
      position: 'Accountant',
      salary: 60000,
      joiningDate: '2023-03-10',
      status: 'Active'
    }
  ];

  private employeesSubject = new BehaviorSubject<Employee[]>(this.employees);
  public employees$ = this.employeesSubject.asObservable();
  private nextId = 4;

  constructor() {}

  getEmployees(): Observable<Employee[]> {
    return this.employees$;
  }

  getEmployee(id: number): Employee | undefined {
    return this.employees.find(emp=>emp.id===id);
  }

  addEmployee(employee: Omit<Employee,'id'>): void {
    const newEmployee: Employee = {
      ...employee,
      id: this.nextId++
    };
    this.employees.push(newEmployee);
    this.employeesSubject.next(this.employees);
  }

  updateEmployee(id: number, employee: Employee): void {
    const index = this.employees.findIndex(emp=>emp.id=== id);
    if (index !== -1) {
      this.employees[index] = employee;
      this.employeesSubject.next(this.employees);
    }
  }

  deleteEmployee(id: number):void {
    this.employees=this.employees.filter(emp => emp.id !== id);
    this.employeesSubject.next(this.employees);
  }

  searchEmployees(term:string):Employee[] {
    if (!term.trim()){
      return this.employees;
    }
    const searchTerm=term.toLowerCase();
    return this.employees.filter(emp =>
      emp.firstName.toLowerCase().includes(searchTerm) ||
      emp.lastName.toLowerCase().includes(searchTerm) ||
      emp.email.toLowerCase().includes(searchTerm) ||
      emp.department.toLowerCase().includes(searchTerm) ||
      emp.position.toLowerCase().includes(searchTerm)
    );
  }
}