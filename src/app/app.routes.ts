import { Routes } from '@angular/router';
import { ArticleListComponent } from './article-list/article-list.component';
import { ArticleDetailComponent } from './article-detail/article-detail.component';

export const routes: Routes = [
  { path: '', component: ArticleListComponent },
  { path: 'article/:id', component: ArticleDetailComponent },
  { path: '**', redirectTo: '' } ,// Redirige vers l'accueil si l'URL est fausse
 
  { path: 'catalogue', component: ArticleListComponent } // Remplacez par votre composant
];