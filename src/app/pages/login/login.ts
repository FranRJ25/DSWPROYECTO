import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit {

  loginForm!: FormGroup;
  errorMessage = '';
  showPassword = false;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit() {

    // CREAR FORMULARIO
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      remember: [false]
    });

    // CARGAR DATOS GUARDADOS (AQUÍ VA TODO ESTO)
    const savedEmail = localStorage.getItem('email');
    const savedPassword = localStorage.getItem('password');

    if (savedEmail && savedPassword) {
      this.loginForm.patchValue({
        email: savedEmail,
        password: savedPassword,
        remember: true
      });
    }
  }

  login() {
    const { email, password, remember } = this.loginForm.value;

    if (this.loginForm.invalid) {
      this.errorMessage = 'Completa todos los campos';
      return;
    }

      // 👇 USUARIO GUARDADO DESDE REGISTER
      const savedEmail = localStorage.getItem('userEmail');
      const savedPassword = localStorage.getItem('userPassword');

      if (
        email === savedEmail &&
        password === savedPassword
         ){

      // GUARDAR SI MARCÓ RECORDAR
      if (remember) {
        localStorage.setItem('email', email);
        localStorage.setItem('password', password);
      } else {
        localStorage.removeItem('email');
        localStorage.removeItem('password');
      }

      this.router.navigate(['/home']);

    } else {
      this.errorMessage = 'Credenciales incorrectas';
    }
  }
}