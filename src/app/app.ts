 import { Student } from './models/student';
 import { Component } from '@angular/core';
import { StudentList } from './components/student-list/student-list';
import { StudentForm } from './components/student-form/student-form';
import { StudentService } from './services/student.service';

@Component({
  selector: 'app-root',
  imports: [StudentList, StudentForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  selectedStudent: Student | null = null;
  constructor(private studentService: StudentService) {}

  get totalStudents(): number {
    return this.studentService.getStudents().length;
  }

  get totalCourses(): number {
    const courses = this.studentService.getStudents()
      .map(student => student.course);

    return new Set(courses).size;
  }

  get averageAge(): number {
    const students = this.studentService.getStudents();

    if (students.length === 0) {
      return 0;
    }

    const totalAge = students.reduce(
      (sum, student) => sum + student.age, 0
    );

    return Math.round(totalAge / students.length);
  }

  startEdit(student: Student): void {
  this.selectedStudent = student;
}

clearSelection(): void {
  this.selectedStudent = null;
}
}