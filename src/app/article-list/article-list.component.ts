import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArticleService } from '../services/article.service';

@Component({
  selector: 'app-article-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.scss']
})
export class ArticleListComponent implements OnInit {
  articles: any[] = [];
  filteredArticles: any[] = [];
  types: string[] = []; // Liste des types uniques
  
  recherche: string = '';
  typeSelectionne: string = ''; // Pour la liste déroulante

  constructor(private articleService: ArticleService) {}

  ngOnInit(): void {
    this.articleService.getArticles().subscribe({
      next: (data) => {
        this.articles = data;
        this.filteredArticles = data;
        // On récupère les types uniques présents dans les données
        this.types = [...new Set(data.map(art => art.type).filter(t => !!t))].sort();
      },
      error: (err) => console.error('Erreur de chargement', err)
    });
  }

  filtrer(): void {
    const term = this.recherche.toLowerCase().trim();
    const type = this.typeSelectionne;

    this.filteredArticles = this.articles.filter(art => {
      // Vérification du texte (nom ou code)
      const matchTexte = !term || 
        (art.nom?.toLowerCase().includes(term) || art.code?.toLowerCase().includes(term));
      
      // Vérification du type
      const matchType = !type || art.type === type;

      return matchTexte && matchType;
    });
  }
}