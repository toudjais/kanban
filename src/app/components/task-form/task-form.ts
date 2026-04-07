// formulaire pour creer ou modifier une tache - Projet Kanban
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {

  // champs du formulaire lies avec [(ngModel)]
  title: string = '';
  description: string = '';
  status: 'TODO' | 'DOING' | 'DONE' = 'TODO';

  // si on a un id dans l url ca veut dire on modifie une tache existante
  idModif: number | null = null;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(TaskService);

  // on verifie si on est en mode edition ou creation
  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.idModif = parseInt(idParam);
      const tache = this.service.getTask(this.idModif);
      if (tache) {
        // on pre-remplit le formulaire avec les donnees de la tache
        this.title = tache.title;
        this.description = tache.description;
        this.status = tache.status;
      }
    }
  }

  // on soumet le formulaire - creation ou modification selon idModif
  onSubmit(): void {
    if (this.idModif !== null) {
      this.service.updateTask(this.idModif, this.title, this.description, this.status);
    } else {
      this.service.addTask(this.title, this.description, this.status);
    }
    this.router.navigate(['/tasks']);
  }

  // bouton annuler - on revient a la liste
  onCancel(): void {
    this.router.navigate(['/tasks']);
  }
}
