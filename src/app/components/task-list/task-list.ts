// composant qui affiche toutes les taches groupees par statut - Projet Kanban
import { Component, inject } from '@angular/core';
import { TaskInfo } from '../../data/task-info';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {

  private service = inject(TaskService);

  // on filtre les taches selon le statut pour chaque colonne
  get tachesTodo(): TaskInfo[] {
    return [...this.service.tasks].filter(t => t.status === 'TODO');
  }

  get tachesDoing(): TaskInfo[] {
    return [...this.service.tasks].filter(t => t.status === 'DOING');
  }

  get tachesDone(): TaskInfo[] {
    return [...this.service.tasks].filter(t => t.status === 'DONE');
  }
}
