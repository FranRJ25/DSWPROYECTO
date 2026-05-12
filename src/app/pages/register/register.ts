import { Component, OnInit } from '@angular/core';

import {
  FormBuilder,
  Validators,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';

import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register implements OnInit {

  registerForm!: FormGroup;

  errorMessage = '';
  successMessage = '';

  showPassword = false;
  showConfirmPassword = false;
  showTermsModal = false;
  termsAccepted = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit() {

    this.registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(4)]],
    confirmPassword: ['', Validators.required],

    captcha: [false, Validators.requiredTrue],
    terms: [false, Validators.requiredTrue]
  });

  }

  register() {

    this.errorMessage = '';
  this.successMessage = '';

  if (this.registerForm.invalid) {
    this.errorMessage = 'Completa todos los campos correctamente';
    return;
  }

  const {
    name,
    email,
    phone,
    password,
    confirmPassword
  } = this.registerForm.value;

  if (password !== confirmPassword) {
    this.errorMessage = 'Las contraseñas no coinciden';
    return;
  }

  const user = {
    name,
    email,
    phone,
    password
  };

  localStorage.setItem('user', JSON.stringify(user));

  this.successMessage = 'Cuenta creada correctamente';

  setTimeout(() => {
    this.router.navigate(['/']);
  }, 1500);

  }

  openTerms() {
  this.showTermsModal = true;
}

acceptTerms() {
  this.termsAccepted = true;
  this.registerForm.patchValue({
    terms: true
  });

  this.showTermsModal = false;
}

}