import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [];

  // Get all students
  getStudents(): Student[] {
    return this.students;
  }

  // Add a student
  addStudent(student: Student): void {
    this.students.push(student);
  }

  // Update a student
  updateStudent(updatedStudent: Student): void {
    const index = this.students.findIndex(
      student => student.id === updatedStudent.id
    );

    if (index !== -1) {
      this.students[index] = updatedStudent;
    }
  }

  // Delete a student
  deleteStudent(id: number): void {
    this.students = this.students.filter(
      student => student.id !== id
    );
  }
}