
 import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Student } from './models/student';
import { StudentList } from './components/student-list/student-list';
import { StudentForm } from './components/student-form/student-form';
import { StudentService } from './services/student.service';

@Component({
  selector: 'app-root',
  imports: [StudentList, StudentForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  selectedStudent: Student | null = null;
  students: Student[] = [];

   constructor(
  private studentService: StudentService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadStudents();
  }

   loadStudents(): void {
  this.studentService.getStudents().subscribe({
    next: (data) => {
      console.log('Students received in App:', data);
      this.students = data;
      this.cdr.markForCheck();
    },
    error: (error) => {
      console.error('Error loading students:', error);
    }
  });
}

  get totalStudents(): number {
    return this.students.length;
  }

  get totalCourses(): number {
    const courses = this.students.map(student => student.course);
    return new Set(courses).size;
  }

  get averageAge(): number {
    if (this.students.length === 0) {
      return 0;
    }

    const totalAge = this.students.reduce(
      (sum, student) => sum + student.age, 0
    );

    return Math.round(totalAge / this.students.length);
  }

  startEdit(student: Student): void {
    this.selectedStudent = student;
  }

  clearSelection(): void {
    this.selectedStudent = null;
    this.loadStudents();
  }
}
