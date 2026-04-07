import { Injectable } from '@angular/core';
import { TaskInfo } from '../data/task-info';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private nextId: number = 7;

  private _tasks:TaskInfo[] = [
    { id: 1,title:'faire le tp web',description: 'Commencer le projet Kanban',status:'TODO'},
    { id: 2,title:'la soutenance tp recherche opérationnel',description: 'relire les tps',status:'TODO' },
    { id: 3,title:'soutenance communication',description:'ameleoré présentation',status:'DOING'},
    { id: 4,title:'rendre le tp deep learning',description: 'modifier la partie cnn',status:'DOING' },
    { id: 5,title:'cherche de stage', description: 'entretien',status:'DONE' },
    { id: 6,title:'examen web ', description: 'relire les cours',status:'DONE' }
  ];


  get tasks(): ReadonlyArray<TaskInfo> {
    return this._tasks;
  }

  getTask(id: number): TaskInfo | undefined {
    return this._tasks.find(task => task.id === id);
  }

  addTask(title: string, description: string, status: 'TODO' | 'DOING' | 'DONE'): void {
    this._tasks.push({
      id: this.nextId++,
      title: title,
      description: description,
      status: status
    });
  }

  updateTask(id: number, title: string, description: string, status: 'TODO' | 'DOING' | 'DONE'): void {
    const task = this._tasks.find(task => task.id === id);

    if (task) {
      task.title = title;
      task.description = description;
      task.status = status;
    }
  }

  deleteTask(id: number): void {
    const index = this._tasks.findIndex(task => task.id === id);

    if (index !== -1) {
      this._tasks.splice(index, 1);
    }
  }
}
