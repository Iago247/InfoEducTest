// accessibility.js - Controles de Temas Simplificados SEM localStorage

class ThemeManager {
    constructor() {
        this.currentTheme = 'noturno'; // Tema padrão
        this.init();
    }

    init() {
        this.applyTheme();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Controles de tema
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const theme = e.target.dataset.theme;
                this.setTheme(theme);
            });
        });
    }

    setTheme(theme) {
        this.currentTheme = theme;
        this.applyTheme();
        this.updateActiveThemeButton(theme);
    }

    applyTheme() {
        document.documentElement.setAttribute('data-tema', this.currentTheme);
    }

    updateActiveThemeButton(theme) {
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === theme);
        });
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'noturno' ? 'claro' : 'noturno';
        this.setTheme(newTheme);
    }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
});

// Exportar para uso global
window.ThemeManager = ThemeManager;