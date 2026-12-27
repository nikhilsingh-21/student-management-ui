import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-list',
   imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList implements OnInit {

  students: Student[] = [];

  searchText: string = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students = this.studentService.getStudents();
  }

  @Output() editRequested = new EventEmitter<Student>();

editStudent(student: Student): void {
  this.editRequested.emit(student);
}

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id);
      this.students = this.studentService.getStudents();
    }
  }

  get filteredStudents(): Student[] {
  const search = this.searchText.toLowerCase().trim();

  return this.students.filter(student =>
    student.fullName.toLowerCase().includes(search) ||
    student.email.toLowerCase().includes(search) ||
    student.course.toLowerCase().includes(search)
  );
}

 
}