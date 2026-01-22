/**
 * Logique métier - Gestion des todos
 */

class TodoManager {
    constructor() {
        this.todos = [];
        this.loadTodos();
    }

    // Charger les todos depuis localStorage
    loadTodos() {
        const stored = localStorage.getItem('todos');
        this.todos = stored ? JSON.parse(stored) : [];
    }

    // Sauvegarder les todos dans localStorage
    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    // Ajouter une nouvelle tâche
    ajouter(titre, description = '') {
        const nouveauTodo = {
            id: Date.now().toString(),
            titre: titre.trim(),
            description: description.trim(),
            termine: false,
            dateCreation: new Date().toISOString()
        };
        
        this.todos.push(nouveauTodo);
        this.saveTodos();
        return nouveauTodo;
    }

    // Modifier une tâche
    modifier(id, titre, description = '') {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.titre = titre.trim();
            todo.description = description.trim();
            this.saveTodos();
            return true;
        }
        return false;
    }

    // Basculer le statut d'une tâche
    toggle(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.termine = !todo.termine;
            this.saveTodos();
            return true;
        }
        return false;
    }

    // Supprimer une tâche
    supprimer(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        return true;
    }

    // Obtenir toutes les tâches
    getTodos() {
        return this.todos;
    }
}
