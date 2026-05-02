import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
    constructor(private api: Api, private router: Router) {}

  login(form: any) {
    this.api.login(form).subscribe({
      next: (res: any) => {
        localStorage.setItem("token", res.token);
        this.router.navigate(["/"]);
      },
      error: (err: { error: { message: any; }; }) => {
        alert(err.error?.message || "Login failed");
      }
    });
  }
}
