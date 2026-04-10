import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonContent,
  IonItem,
  IonInput,
  IonButton
} from '@ionic/angular/standalone';
import { Student, StudentService } from '../services/student.service';

@Component({
  selector: 'app-students',
  templateUrl: './students.page.html',
  styleUrls: ['./students.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonItem,
    IonInput,
    IonButton
  ]
})
export class StudentsPage implements OnInit {
  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchTerm = '';

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.studentService.getStudents().subscribe(data => {
      this.students = data;
      this.filteredStudents = data;
    });
  }

  search() {
    this.filteredStudents = this.students.filter(student =>
      student.fullName.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  async deleteStudent(id?: string) {
    if (!id) return;

    const confirmDelete = confirm('Are you sure you want to delete this student?');
    if (confirmDelete) {
      await this.studentService.deleteStudent(id);
    }
  }
}