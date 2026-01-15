import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/kanban.model';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-kanban-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="group bg-slate-900 border border-slate-800 p-5 rounded-2xl transition-all duration-300 hover:border-sky-500/50 hover:shadow-2xl hover:shadow-sky-500/10 cursor-grab active:cursor-grabbing">
      <div class="flex justify-between items-start mb-3">
        <h3 class="font-bold text-white text-base leading-tight">{{ task.title }}</h3>
        <button 
          (click)="onDelete()"
          class="opacity-0 group-hover:opacity-100 p-1.5 bg-slate-800 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all border border-slate-700 hover:border-red-400/30">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
        </button>
      </div>
      
      <p class="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-4">
        {{ task.description }}
      </p>
      
      <div class="flex items-center justify-between pt-4 border-t border-slate-800">
        <div class="flex items-center gap-1.5">
          <span class="text-[9px] font-black uppercase tracking-widest text-slate-500">{{ ls.t.createdAt }}</span>
          <span class="text-[9px] font-bold text-slate-400 tabular-nums">{{ task.createdAt | date:'dd/MM' }}</span>
        </div>
        
        <div class="w-2 h-2 rounded-full" [ngClass]="{
          'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.5)]': task.status === 'todo',
          'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]': task.status === 'doing',
          'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]': task.status === 'done'
        }"></div>
      </div>
    </div>
  `
})
export class KanbanCardComponent {
  @Input() task!: Task;
  @Output() delete = new EventEmitter<string>();

  constructor(public ls: LanguageService) {}

  onDelete() {
    this.delete.emit(this.task.id);
  }
}
