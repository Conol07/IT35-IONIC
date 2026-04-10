import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonContent,
  IonItem,
  IonInput,
  IonButton
} from '@ionic/angular/standalone';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.page.html',
  styleUrls: ['./add-student.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    IonContent,
    IonItem,
    IonInput,
    IonButton
  ]
})
export class AddStudentPage {
  isLoading = false;

  student = {
    fullName: '',
    studentId: '',
    course: '',
    yearLevel: '',
    section: '',
    status: ''
  };

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  async saveStudent() {
    if (
      !this.student.fullName ||
      !this.student.studentId ||
      !this.student.course ||
      !this.student.yearLevel ||
      !this.student.section ||
      !this.student.status
    ) {
      alert('Please fill in all fields.');
      return;
    }

    this.isLoading = true;

    try {
      await this.studentService.addStudent(this.student);
      this.router.navigateByUrl('/students');
    } catch (error) {
      alert('Failed to save student.');
    } finally {
      this.isLoading = false;
    }
  }
}