import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  CdkDragDrop, 
  DragDropModule 
} from '@angular/cdk/drag-drop';
import { Task, Column } from '../../models/kanban.model';
import { KanbanCardComponent } from '../kanban-card/kanban-card.component';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-kanban-column',
  standalone: true,
  imports: [CommonModule, DragDropModule, KanbanCardComponent],
  template: `
    <div class="flex flex-col w-[320px] h-full">
      <!-- Column Header -->
      <div class="flex items-center justify-between mb-5 px-1">
        <div class="flex items-center gap-3">
          <h2 class="text-sm font-black uppercase tracking-widest text-white">{{ column.title }}</h2>
          <span class="bg-slate-800 text-slate-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
            {{ column.tasks.length }}
          </span>
        </div>
        <div class="flex gap-1">
          <div class="w-1 h-1 rounded-full bg-slate-700"></div>
          <div class="w-1 h-1 rounded-full bg-slate-700"></div>
          <div class="w-1 h-1 rounded-full bg-slate-700"></div>
        </div>
      </div>

      <!-- Drop List Container -->
      <div
        [id]="column.id"
        cdkDropList
        [cdkDropListData]="column.tasks"
        class="flex-1 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar-v min-h-[150px]"
        (cdkDropListDropped)="onDrop($event)">
        
        <app-kanban-card 
          *ngFor="let task of column.tasks" 
          [task]="task"
          (delete)="onDeleteTask($event)"
          cdkDrag>
        </app-kanban-card>

        <!-- Empty State -->
        <div *ngIf="column.tasks.length === 0" 
             class="flex-1 border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center p-8 text-slate-700">
           <span class="text-[10px] font-black uppercase tracking-widest">{{ ls.t.noTasks }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .custom-scrollbar-v::-webkit-scrollbar {
      width: 4px;
    }
    .custom-scrollbar-v::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar-v::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.03);
      border-radius: 10px;
    }
  `]
})
export class KanbanColumnComponent {
  @Input() column!: Column;
  @Output() drop = new EventEmitter<CdkDragDrop<Task[]>>();
  @Output() deleteTask = new EventEmitter<string>();

  constructor(public ls: LanguageService) {}

  onDrop(event: CdkDragDrop<Task[]>) {
    this.drop.emit(event);
  }

  onDeleteTask(taskId: string) {
    this.deleteTask.emit(taskId);
  }
}
