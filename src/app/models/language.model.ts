export type Language = 'en' | 'pt';

export interface Translations {
  title: string;
  addTask: string;
  cancel: string;
  save: string;
  todo: string;
  doing: string;
  done: string;
  placeholderTitle: string;
  placeholderDesc: string;
  noTasks: string;
  createdAt: string;
  export: string;
  import: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    title: 'Kanban Manager',
    addTask: 'Add Task',
    cancel: 'Cancel',
    save: 'Save Task',
    todo: 'To Do',
    doing: 'In Progress',
    done: 'Completed',
    placeholderTitle: 'Task title...',
    placeholderDesc: 'Description...',
    noTasks: 'No tasks here',
    createdAt: 'Created at',
    export: 'Export Data',
    import: 'Import Data'
  },
  pt: {
    title: 'Gerenciador Kanban',
    addTask: 'Nova Tarefa',
    cancel: 'Cancelar',
    save: 'Salvar Tarefa',
    todo: 'A Fazer',
    doing: 'Em Progresso',
    done: 'Concluído',
    placeholderTitle: 'Título da tarefa...',
    placeholderDesc: 'Descrição...',
    noTasks: 'Sem tarefas aqui',
    createdAt: 'Criado em',
    export: 'Exportar Dados',
    import: 'Importar Dados'
  }
};
