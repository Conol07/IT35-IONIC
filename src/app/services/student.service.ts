import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  collectionData,
  doc,
  deleteDoc,
  updateDoc
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Student {
  id?: string;
  fullName: string;
  studentId: string;
  course: string;
  yearLevel: string;
  section: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private firestore = inject(Firestore);

  addStudent(student: Student) {
    const studentRef = collection(this.firestore, 'students');
    return addDoc(studentRef, student);
  }

  getStudents(): Observable<Student[]> {
    const studentRef = collection(this.firestore, 'students');
    return collectionData(studentRef, { idField: 'id' }) as Observable<Student[]>;
  }

  deleteStudent(id: string) {
    const studentDoc = doc(this.firestore, `students/${id}`);
    return deleteDoc(studentDoc);
  }

  updateStudent(id: string, data: Partial<Student>) {
    const studentDoc = doc(this.firestore, `students/${id}`);
    return updateDoc(studentDoc, data);
  }
}