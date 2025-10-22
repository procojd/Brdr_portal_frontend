import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login-page',
  imports: [CommonModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  activePortal: 'user' | 'carrier' = 'user';

  // State for password visibility
  passwordFieldType: 'password' | 'text' = 'password';
  
  // Property for the button text based on the active portal
  get portalButtonText(): string {
    return this.activePortal === 'user' ? 'User Portal' : 'Carrier Portal';
  }

  // Method to toggle the portal
  togglePortal(): void {
    this.activePortal = this.activePortal === 'user' ? 'carrier' : 'user';
    console.log(`Switched to ${this.activePortal} portal.`);
    // In a real application, you might update a service or router here
  }

  // Method to toggle password visibility
  togglePasswordVisibility(): void {
    this.passwordFieldType = this.passwordFieldType === 'password' ? 'text' : 'password';
  }

}
