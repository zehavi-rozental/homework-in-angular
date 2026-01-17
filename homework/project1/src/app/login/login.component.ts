import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  name: string = '';
  phone: string = '';
  email: string = '';

  constructor(
    private router: Router,
    private userService: UserService
  ) {}

  onSubmit() {
    if (this.name.trim() && this.phone.trim() && this.email.trim()) {
      this.userService.setUserName(this.name);
      this.router.navigate(['/success']);
    } else {
      alert('אנא מלאו את כל השדות');
    }
  }
}
