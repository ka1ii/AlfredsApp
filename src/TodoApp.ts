import { Todo, FilterType } from './types.js';

export class TodoApp {
    private todos: Todo[] = [];
    private currentFilter: FilterType = 'all';
    private todoListElement: HTMLUListElement;
    private todoInputElement: HTMLInputElement;
    private addButtonElement: HTMLButtonElement;
    private todoCountElement: HTMLSpanElement;
    private clearCompletedButton: HTMLButtonElement;
    private filterButtons: NodeListOf<HTMLButtonElement>;

    constructor() {
        this.todoListElement = document.getElementById('todoList') as HTMLUListElement;
        this.todoInputElement = document.getElementById('todoInput') as HTMLInputElement;
        this.addButtonElement = document.getElementById('addButton') as HTMLButtonElement;
        this.todoCountElement = document.getElementById('todoCount') as HTMLSpanElement;
        this.clearCompletedButton = document.getElementById('clearCompleted') as HTMLButtonElement;
        this.filterButtons = document.querySelectorAll('.filter-btn') as NodeListOf<HTMLButtonElement>;

        this.loadTodos();
        this.setupEventListeners();
        this.render();
    }

    private setupEventListeners(): void {
        // Add todo
        this.addButtonElement.addEventListener('click', () => this.addTodo());
        this.todoInputElement.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });

        // Filter buttons
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter') as FilterType;
                this.setFilter(filter);
            });
        });

        // Clear completed
        this.clearCompletedButton.addEventListener('click', () => this.clearCompleted());
    }

    private addTodo(): void {
        const text = this.todoInputElement.value.trim();
        if (!text) return;

        const todo: Todo = {
            id: Date.now().toString(),
            text,
            completed: false,
            createdAt: new Date()
        };

        this.todos.push(todo);
        this.todoInputElement.value = '';
        this.saveTodos();
        this.render();
    }

    private toggleTodo(id: string): void {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }

    private deleteTodo(id: string): void {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.render();
    }

    private clearCompleted(): void {
        this.todos = this.todos.filter(t => !t.completed);
        this.saveTodos();
        this.render();
    }

    private setFilter(filter: FilterType): void {
        this.currentFilter = filter;
        
        // Update active filter button
        this.filterButtons.forEach(btn => {
            if (btn.getAttribute('data-filter') === filter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        this.render();
    }

    private getFilteredTodos(): Todo[] {
        switch (this.currentFilter) {
            case 'active':
                return this.todos.filter(t => !t.completed);
            case 'completed':
                return this.todos.filter(t => t.completed);
            default:
                return this.todos;
        }
    }

    private getActiveTodoCount(): number {
        return this.todos.filter(t => !t.completed).length;
    }

    private render(): void {
        const filteredTodos = this.getFilteredTodos();
        
        // Clear the list
        this.todoListElement.innerHTML = '';

        // Render todos
        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'todo-checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => this.toggleTodo(todo.id));

            const text = document.createElement('span');
            text.className = 'todo-text';
            text.textContent = todo.text;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'todo-delete';
            deleteBtn.textContent = 'Delete';
            deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));

            li.appendChild(checkbox);
            li.appendChild(text);
            li.appendChild(deleteBtn);
            this.todoListElement.appendChild(li);
        });

        // Update count
        const activeCount = this.getActiveTodoCount();
        this.todoCountElement.textContent = `${activeCount} ${activeCount === 1 ? 'item' : 'items'} left`;

        // Update clear completed button
        const hasCompleted = this.todos.some(t => t.completed);
        this.clearCompletedButton.disabled = !hasCompleted;
    }

    private saveTodos(): void {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    private loadTodos(): void {
        const stored = localStorage.getItem('todos');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                this.todos = parsed.map((t: any) => ({
                    ...t,
                    createdAt: new Date(t.createdAt)
                }));
            } catch (e) {
                console.error('Failed to load todos:', e);
                this.todos = [];
            }
        }
    }
}

