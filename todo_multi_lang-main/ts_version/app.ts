interface Task {
    id: number;
    description: string;
    completed: boolean;
}

class TodoApp {
    private tasks: Task[] = [];
    private nextId: number = 1;

    private form: HTMLFormElement;
    private input: HTMLInputElement;
    private list: HTMLUListElement;
    private counter: HTMLElement;

    constructor() {
        this.form = document.getElementById('todo-form') as HTMLFormElement;
        this.input = document.getElementById('task-input') as HTMLInputElement;
        this.list = document.getElementById('task-list') as HTMLUListElement;
        this.counter = document.getElementById('pending-counter') as HTMLElement;

        this.form.addEventListener('submit', (e) => this.addTask(e));
    }

    private addTask(e: Event): void {
        e.preventDefault();
        const description = this.input.value.trim();
        if (!description) return;

        const newTask: Task = {
            id: this.nextId++,
            description,
            completed: false
        };

        this.tasks.push(newTask);
        this.input.value = '';
        this.render();
    }

    private toggleTask(id: number): void {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.render();
        }
    }

    private removeTask(id: number): void {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.render();
    }

    private render(): void {
        this.list.innerHTML = '';
        
        let pendingCount = 0;

        this.tasks.forEach(task => {
            if (!task.completed) pendingCount++;

            const li = document.createElement('li');
            if (task.completed) li.classList.add('completed');

            const span = document.createElement('span');
            span.className = 'task-text';
            span.textContent = task.description;
            span.onclick = () => this.toggleTask(task.id);

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Remover';
            deleteBtn.onclick = (e) => {
                e.stopPropagation();
                this.removeTask(task.id);
            };

            li.appendChild(span);
            li.appendChild(deleteBtn);
            this.list.appendChild(li);
        });

        this.counter.textContent = pendingCount.toString();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
