import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  username = '';
  password = '';
  constructor(private auth: AuthService, private router: Router) {}
  login() {
    if (this.username && this.password) {
      this.auth.login();
      this.router.navigate(['/home']); // ✅ Angular router
    } else {
      alert('Please enter credentials');
    }
  }

  ngOnInit() {}
}
