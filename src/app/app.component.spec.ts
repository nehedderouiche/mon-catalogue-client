import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from './services/article.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  articles: any[] = [];

  constructor(private articleService: ArticleService) {}

  ngOnInit(): void {
    this.chargerArticles();
  }

  chargerArticles(): void {
    this.articleService.getArticles().subscribe({
      next: (data: any[]) => {
        this.articles = data;
        console.log("Données reçues :", data);
      },
      error: (err: any) => {
        console.error('Erreur lors de la récupération des articles', err);
      }
    });
  }
}