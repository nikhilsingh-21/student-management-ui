 import {
  Component,
  EventEmitter,
  Output,
  Input,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { FormsModule, NgForm } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-form',
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnChanges {

  @Output() studentAdded = new EventEmitter<void>();

  @Input() studentToEdit: Student | null = null;

  student: Student = {
    id: 0,
    fullName: '',
    email: '',
    course: '',
    age: null as unknown as number
  };

  constructor(private studentService: StudentService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['studentToEdit'] && this.studentToEdit) {
      this.student = { ...this.studentToEdit };
    }
  }

  addStudent(form: NgForm): void {

    if (
      !this.student.fullName.trim() ||
      !this.student.email.trim() ||
      !this.student.course.trim() ||
      !this.student.age ||
      this.student.age < 1
    ) {
      return;
    }

    if (this.studentToEdit) {

      this.studentService.updateStudent(this.student);
      this.studentAdded.emit();

    } else {

      const newStudent: Student = {
        ...this.student,
        id: Date.now()
      };

      this.studentService.addStudent(newStudent);
    }

    this.resetForm(form);
  }

  resetForm(form: NgForm): void {
    this.student = {
      id: 0,
      fullName: '',
      email: '',
      course: '',
      age: null as unknown as number
    };

    form.resetForm(this.student);
  }

  cancelEdit(form: NgForm): void {
    this.resetForm(form);
    this.studentAdded.emit();
  }
}