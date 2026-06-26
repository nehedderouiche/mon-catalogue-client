import { Routes } from '@angular/router';
import { ArticleListComponent } from './article-list/article-list.component';
import { ArticleDetailComponent } from './article-detail/article-detail.component';
import { LoginComponent } from './login/login.component'; // <--- Importez votre nouveau composant

export const routes: Routes = [
  { path: '', component: LoginComponent },            // La page d'accueil est maintenant le Login
  { path: 'catalogue', component: ArticleListComponent }, // La liste des articles est accessible après
  { path: 'article/:id', component: ArticleDetailComponent },
  { path: '**', redirectTo: '' }                      // Redirige tout le reste vers le Login
];