import { Component, Output, EventEmitter, Input } from '@angular/core';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {

  students: Student[] = [];

  @Input() set studentData(data: Student[]) {
    this.students = data ?? [];
  }

  searchText: string = '';

  constructor(private studentService: StudentService) {}

  @Output() editRequested = new EventEmitter<Student>();
  @Output() studentsChanged = new EventEmitter<void>();

  editStudent(student: Student): void {
    this.editRequested.emit(student);
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.studentsChanged.emit();
        },
        error: (error) => {
          console.error('Error deleting student:', error);
        }
      });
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
