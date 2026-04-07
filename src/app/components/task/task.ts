// composant pour afficher une seule tache dans une colonne - Projet Kanban
import { Component, Input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TaskInfo } from '../../data/task-info';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class Task {

  // la tache est passee depuis le composant parent TaskList
  @Input({ required: true })
  task!: TaskInfo;

  private router = inject(Router);
  private service = inject(TaskService);

  // on navigue vers le formulaire avec l id de la tache pour la modifier
  onEdit(): void {
    this.router.navigate(['/form', { id: this.task.id }]);
  }

  // on supprime la tache via le service
  onDelete(): void {
    this.service.deleteTask(this.task.id);
  }
}
