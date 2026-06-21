import { Component, OnInit } from '@angular/core';
import { ArticleService } from '../services/article.service'; // Vérifie le chemin
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-article-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.css']
})
export class ArticleListComponent implements OnInit {
  articles: any[] = [];
  filteredArticles: any[] = [];
  recherche: string = '';

  constructor(private articleService: ArticleService) {}

  ngOnInit(): void {
    this.chargerArticles();
  }

  chargerArticles() {
    this.articleService.getArticles().subscribe({
      next: (data) => {
        this.articles = data;
        this.filteredArticles = data; // Indispensable pour l'affichage initial
        console.log('Données reçues :', data);
      },
      error: (err) => {
        console.error('Erreur de connexion au serveur :', err);
      }
    });
  }

  filtrer() {
    const query = this.recherche.toLowerCase().trim();
    
    if (!query) {
      this.filteredArticles = this.articles;
      return;
    }

    this.filteredArticles = this.articles.filter(art => 
      (art.nom && art.nom.toLowerCase().includes(query)) || 
      (art.code && art.code.toLowerCase().includes(query)) ||
      (art.type && art.type.toLowerCase().includes(query))
    );
  }
}