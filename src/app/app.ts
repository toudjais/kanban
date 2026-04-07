// Composant racine avec la barre d'outils
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private router = inject(Router);

  // Navigue vers la liste des tâches
  goHome(): void {
    this.router.navigate(['/tasks']);
  }

  // Navigue vers le formulaire de création
  goNewTask(): void {
    this.router.navigate(['/form']);
  }
}
