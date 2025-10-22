import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private timeoutId: any;

  constructor(private router: Router) {}

  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  login() {
    localStorage.setItem('isLoggedIn', 'true');
    this.startIdleTimer();
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    clearTimeout(this.timeoutId);
    this.router.navigate(['/login']); // ✅ Angular navigation
  }

  startIdleTimer() {
    clearTimeout(this.timeoutId);
    this.timeoutId = setTimeout(() => {
      alert('Session expired due to inactivity.');
      this.logout();
    }, 20 * 60 * 1000); // 20 minutes
  }

  resetIdleTimer() {
    this.startIdleTimer();
  }
}
