import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // <--- Ajoute cet import !
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule,FormsModule], // <--- RouterModule permet d'utiliser <router-outlet>
  template: `<router-outlet></router-outlet>`, // Affiche soit la liste, soit le détail
  styleUrls: ['./app.component.css']
})
export class AppComponent {}