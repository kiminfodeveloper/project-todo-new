import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  CdkDragDrop, 
  moveItemInArray, 
  transferArrayItem, 
  DragDropModule 
} from '@angular/cdk/drag-drop';
import { TaskService } from '../../services/task.service';
import { LanguageService } from '../../services/language.service';
import { Task, Column } from '../../models/kanban.model';
import { KanbanColumnComponent } from '../kanban-column/kanban-column.component';
import { FormsModule } from '@angular/forms';
import { Language } from '../../models/language.model';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [CommonModule, DragDropModule, KanbanColumnComponent, FormsModule],
  template: `
    <div class="h-screen flex flex-col overflow-hidden">
      <!-- Top Navigation -->
      <nav class="bg-slate-950/50 backdrop-blur-xl border-b border-slate-800 px-8 py-4 flex justify-between items-center z-20">
        <div class="flex items-center gap-4">
          <div class="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center">
            <span class="text-slate-950 font-black">K</span>
          </div>
          <h1 class="text-xl font-bold tracking-tight text-white">
            {{ ls.t.title }}
          </h1>
        </div>
        
        <div class="flex items-center gap-6">
          <!-- Data Actions -->
          <div class="flex items-center gap-2 border-r border-slate-800 pr-6">
            <button 
              (click)="exportData()"
              class="p-2 text-slate-400 hover:text-sky-400 hover:bg-slate-900 rounded-lg transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span class="hidden lg:inline">{{ ls.t.export }}</span>
            </button>
            
            <label class="p-2 text-slate-400 hover:text-sky-400 hover:bg-slate-900 rounded-lg transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-widest cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <span class="hidden lg:inline">{{ ls.t.import }}</span>
              <input type="file" (change)="importData($event)" class="hidden" accept=".json">
            </label>
          </div>

          <!-- Language Selector -->
          <div class="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
            <button 
              (click)="setLang('pt')"
              [class.bg-slate-800]="ls.currentLang === 'pt'"
              [class.text-white]="ls.currentLang === 'pt'"
              class="px-3 py-1 text-xs font-bold rounded-md transition-all text-slate-500 hover:text-slate-300">
              PT
            </button>
            <button 
              (click)="setLang('en')"
              [class.bg-slate-800]="ls.currentLang === 'en'"
              [class.text-white]="ls.currentLang === 'en'"
              class="px-3 py-1 text-xs font-bold rounded-md transition-all text-slate-500 hover:text-slate-300">
              EN
            </button>
          </div>
          
          <button 
            (click)="showAddTaskForm = true"
            class="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-lg transition-all shadow-lg shadow-sky-500/10 text-sm">
            + {{ ls.t.addTask }}
          </button>
        </div>
      </nav>

      <!-- Modal Add Task -->
      <div *ngIf="showAddTaskForm" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
        <div class="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl shadow-2xl p-6 animate-slide-up">
          <h2 class="text-xl font-bold text-white mb-6">{{ ls.t.addTask }}</h2>
          <div class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{{ ls.t.placeholderTitle }}</label>
              <input 
                [(ngModel)]="newTitle"
                [placeholder]="ls.t.placeholderTitle"
                class="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-1 focus:ring-sky-500 focus:border-sky-500 outline-none text-white font-medium"
              />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{{ ls.t.placeholderDesc }}</label>
              <textarea 
                [(ngModel)]="newDescription"
                [placeholder]="ls.t.placeholderDesc"
                class="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-1 focus:ring-sky-500 focus:border-sky-500 outline-none text-slate-300 h-32 resize-none"
              ></textarea>
            </div>
          </div>
          <div class="flex justify-end gap-3 mt-8">
            <button (click)="showAddTaskForm = false" class="px-5 py-2 text-slate-400 font-bold hover:text-white transition-colors">
              {{ ls.t.cancel }}
            </button>
            <button (click)="addTask()" class="px-6 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-sky-500/20">
              {{ ls.t.save }}
            </button>
          </div>
        </div>
      </div>

      <!-- Main Board Area -->
      <div class="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar">
        <div class="flex gap-8 p-8 h-full min-w-max" cdkDropListGroup>
          <app-kanban-column 
            *ngFor="let column of columns" 
            [column]="column"
            (drop)="onTaskDrop($event)"
            (deleteTask)="onDeleteTask($event)">
          </app-kanban-column>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      background-color: #020617;
    }
    .custom-scrollbar::-webkit-scrollbar {
      height: 8px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #1e293b;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #334155;
    }
  `]
})
export class KanbanBoardComponent implements OnInit {
  columns: Column[] = [];
  showAddTaskForm = false;
  newTitle = '';
  newDescription = '';

  constructor(
    private taskService: TaskService,
    public ls: LanguageService
  ) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.updateColumns(tasks);
    });
    
    // Subscribe to lang changes to update column titles
    this.ls.currentLang$.subscribe(() => {
      this.taskService.getTasks().subscribe(tasks => this.updateColumns(tasks));
    });
  }

  updateColumns(tasks: Task[]) {
    this.columns = [
      { id: 'todo', title: this.ls.t.todo, tasks: tasks.filter(t => t.status === 'todo') },
      { id: 'doing', title: this.ls.t.doing, tasks: tasks.filter(t => t.status === 'doing') },
      { id: 'done', title: this.ls.t.done, tasks: tasks.filter(t => t.status === 'done') }
    ];
  }

  setLang(lang: Language) {
    this.ls.setLanguage(lang);
  }

  onTaskDrop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      const task = event.previousContainer.data[event.previousIndex];
      const newStatus = (event.container.id) as Task['status'];
      
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      
      this.taskService.updateTaskStatus(task.id, newStatus);
    }
  }

  addTask() {
    if (!this.newTitle.trim()) return;
    this.taskService.addTask({
      title: this.newTitle,
      description: this.newDescription
    });
    this.newTitle = '';
    this.newDescription = '';
    this.showAddTaskForm = false;
  }

  onDeleteTask(taskId: string) {
    this.taskService.deleteTask(taskId);
  }

  exportData() {
    this.taskService.exportTasks();
  }

  importData(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      this.taskService.importTasks(file).then(() => {
        // Reset file input
        event.target.value = '';
      }).catch(err => {
        console.error('Import failed', err);
        alert('Erro ao importar arquivo. Verifique o formato.');
      });
    }
  }
}
