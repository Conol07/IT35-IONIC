import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth, createUserWithEmailAndPassword } from '@angular/fire/auth';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonButton
  ]
})
export class RegisterPage {
  email = '';
  password = '';

  constructor(private auth: Auth, private router: Router) {}

  async register() {
    if (!this.email || !this.password) {
      alert('Please fill in all fields.');
      return;
    }

    try {
      await createUserWithEmailAndPassword(this.auth, this.email, this.password);
      alert('Registration successful!');
      this.router.navigateByUrl('/login');
    } catch (error: any) {
      alert(error.message || 'Registration failed.');
    }
  }
}