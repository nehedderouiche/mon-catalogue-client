import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Requis pour *ngIf
import { FormsModule } from '@angular/forms';   // Requis pour [(ngModel)]
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true, // Ceci est essentiel pour les nouveaux projets Angular
  imports: [CommonModule, FormsModule], // Indispensable pour éviter l'erreur de build
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  onLogin() {
    if (this.username === 'lilot' && this.password === 'lilot@') {
      console.log('Connexion réussie');
      this.router.navigate(['/catalogue']);
    } else {
      this.errorMessage = 'Nom d\'utilisateur ou mot de passe incorrect.';
    }
  }
}