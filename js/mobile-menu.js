// ===================================
// MENU HAMBÚRGUER MOBILE
// ===================================

let sidebarOpen = false;

/**
 * Inicializa o menu mobile
 */
function initMobileMenu() {
    createHamburgerButton();
    createOverlay();
    setupMobileListeners();
    handleResize();
}

/**
 * Cria o botão hambúrguer
 */
function createHamburgerButton() {
    const appContainer = document.getElementById('app-container');
    if (!appContainer) return;
    
    // Verifica se já existe
    if (document.getElementById('mobile-menu-toggle')) return;
    
    const hamburgerBtn = document.createElement('button');
    hamburgerBtn.id = 'mobile-menu-toggle';
    hamburgerBtn.className = 'mobile-menu-toggle';
    hamburgerBtn.setAttribute('aria-label', 'Abrir menu');
    hamburgerBtn.innerHTML = `
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
    `;
    
    appContainer.appendChild(hamburgerBtn);
}

/**
 * Cria o overlay (fundo escuro)
 */
function createOverlay() {
    const appContainer = document.getElementById('app-container');
    if (!appContainer) return;
    
    // Verifica se já existe
    if (document.getElementById('sidebar-overlay')) return;
    
    const overlay = document.createElement('div');
    overlay.id = 'sidebar-overlay';
    overlay.className = 'sidebar-overlay';
    
    appContainer.appendChild(overlay);
}

/**
 * Configura os event listeners
 */
function setupMobileListeners() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const overlay = document.getElementById('sidebar-overlay');
    const sidebar = document.querySelector('#app-container .sidebar');
    
    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleSidebar);
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }
    
    // Fecha sidebar ao clicar em um item do menu (mobile)
    if (sidebar) {
        sidebar.addEventListener('click', (e) => {
            if (e.target.classList.contains('menu-item') && window.innerWidth <= 768) {
                setTimeout(() => closeSidebar(), 200);
            }
        });
    }
    
    // Ajusta ao redimensionar
    window.addEventListener('resize', handleResize);
    
    // Fecha com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sidebarOpen) {
            closeSidebar();
        }
    });
}

/**
 * Alterna o estado da sidebar
 */
function toggleSidebar() {
    if (sidebarOpen) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

/**
 * Abre a sidebar
 */
function openSidebar() {
    const sidebar = document.querySelector('#app-container .sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    
    if (sidebar) {
        sidebar.classList.add('sidebar-open');
        document.body.classList.add('sidebar-is-open');
    }
    
    if (overlay) {
        overlay.classList.add('overlay-active');
    }
    
    if (toggleBtn) {
        toggleBtn.classList.add('is-active');
        toggleBtn.setAttribute('aria-label', 'Fechar menu');
    }
    
    sidebarOpen = true;
}

/**
 * Fecha a sidebar
 */
function closeSidebar() {
    const sidebar = document.querySelector('#app-container .sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    
    if (sidebar) {
        sidebar.classList.remove('sidebar-open');
        document.body.classList.remove('sidebar-is-open');
    }
    
    if (overlay) {
        overlay.classList.remove('overlay-active');
    }
    
    if (toggleBtn) {
        toggleBtn.classList.remove('is-active');
        toggleBtn.setAttribute('aria-label', 'Abrir menu');
    }
    
    sidebarOpen = false;
}

/**
 * Ajusta o comportamento ao redimensionar
 */
function handleResize() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const sidebar = document.querySelector('#app-container .sidebar');
    
    if (window.innerWidth > 768) {
        // Desktop: mostra sidebar, esconde botão
        if (toggleBtn) {
            toggleBtn.style.display = 'none';
        }
        closeSidebar();
        if (sidebar) {
            sidebar.classList.remove('sidebar-mobile');
        }
    } else {
        // Mobile: mostra botão, prepara sidebar
        if (toggleBtn) {
            toggleBtn.style.display = 'flex';
        }
        if (sidebar) {
            sidebar.classList.add('sidebar-mobile');
        }
    }
}

// Inicializa quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
} else {
    initMobileMenu();
}

// Reinicializa ao trocar de setor (quando sidebar é recriada)
const originalLoadMenu = window.loadMenu;
if (originalLoadMenu) {
    window.loadMenu = function(...args) {
        originalLoadMenu(...args);
        setTimeout(() => {
            initMobileMenu();
        }, 100);
    };
}