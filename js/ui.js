/**
 * Interface utilisateur - Gestion de l'affichage
 */

class TodoUI {
    constructor(todoManager) {
        this.todoManager = todoManager;
        this.init();
    }

    init() {
        this.renderTodos();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Formulaire d'ajout
        document.getElementById('addTodoForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const titre = document.getElementById('titre').value;
            const description = document.getElementById('description').value;
            
            if (titre.trim()) {
                this.todoManager.ajouter(titre, description);
                document.getElementById('addTodoForm').reset();
                this.renderTodos();
            }
        });

        // Modal
        document.querySelector('.close').addEventListener('click', () => {
            this.fermerModal();
        });

        window.addEventListener('click', (e) => {
            const modal = document.getElementById('editModal');
            if (e.target === modal) {
                this.fermerModal();
            }
        });

        // Formulaire d'édition
        document.getElementById('editTodoForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const id = document.getElementById('editId').value;
            const titre = document.getElementById('editTitre').value;
            const description = document.getElementById('editDescription').value;
            
            if (titre.trim()) {
                this.todoManager.modifier(id, titre, description);
                this.fermerModal();
                this.renderTodos();
            }
        });
    }

    ouvrirModal(id, titre, description) {
        document.getElementById('editId').value = id;
        document.getElementById('editTitre').value = titre;
        document.getElementById('editDescription').value = description || '';
        document.getElementById('editModal').classList.add('show');
    }

    fermerModal() {
        document.getElementById('editModal').classList.remove('show');
    }

    renderTodos() {
        const todos = this.todoManager.getTodos();
        const container = document.getElementById('todosList');
        const emptyState = document.getElementById('emptyState');
        const countElement = document.getElementById('todoCount');

        if (countElement) {
            countElement.textContent = todos.length;
        }

        if (todos.length === 0) {
            container.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        container.innerHTML = todos.map(todo => `
            <div class="todo-item ${todo.termine ? 'completed' : ''}">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.termine ? 'checked' : ''}
                    onchange="todoUI.todoManager.toggle('${todo.id}'); todoUI.renderTodos();"
                >
                <div class="todo-content">
                    <h3>${this.escapeHtml(todo.titre)}</h3>
                    ${todo.description ? `<p>${this.escapeHtml(todo.description)}</p>` : ''}
                    <div class="todo-meta">
                        Créé le ${this.formatDate(todo.dateCreation)}
                    </div>
                </div>
                <div class="todo-actions">
                    <button class="btn btn-success btn-small" onclick="todoUI.ouvrirModal('${todo.id}', '${this.escapeHtml(todo.titre).replace(/'/g, "\\'")}', '${this.escapeHtml(todo.description || '').replace(/'/g, "\\'")}')">
                        Modifier
                    </button>
                    <button class="btn btn-danger btn-small" onclick="if(confirm('Êtes-vous sûr ?')) { todoUI.todoManager.supprimer('${todo.id}'); todoUI.renderTodos(); }">
                        Supprimer
                    </button>
                </div>
            </div>
        `).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}
