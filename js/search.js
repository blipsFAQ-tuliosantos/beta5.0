// ===================================
// SISTEMA DE BUSCA INTELIGENTE
// ===================================

let searchIndex = [];
let currentSearchResults = [];

/**
 * Inicializa o sistema de busca
 */
function initializeSearch() {
    buildSearchIndex();
    setupSearchListeners();
}

/**
 * Constrói o índice de busca com todo o conteúdo
 */
function buildSearchIndex() {
    searchIndex = [
        // Seções principais
        { id: 'colaboradores', title: 'Colaboradores', keywords: ['equipe', 'time', 'contato', 'telefone', 'whatsapp'], type: 'section' },
        { id: 'pré_despacho', title: 'Pré Despacho', keywords: ['fases', 'status', 'neuronio', 'checklist', 'remessa'], type: 'section' },
        { id: 'maquina_chegou', title: 'Máquina Chegou', keywords: ['instalacao', 'atender', 'testes', 'cliente'], type: 'section' },
        { id: 'conclusao', title: 'Conclusão', keywords: ['finalizar', 'encerrar', 'terminar'], type: 'section' },
        { id: 'links_uteis', title: 'Links Úteis', keywords: ['sistemas', 'plataforma', 'bitrix', 'blips', 'hyperflow'], type: 'section' },
        { id: 'dicas', title: 'Dicas', keywords: ['ajuda', 'tutorial', 'guia'], type: 'section' },
        
        // Colaboradores
        { id: 'diretor', title: 'Fernando Motta - Diretor', keywords: ['fernando', 'motta', 'diretor', 'operacoes'], type: 'hierarchy' },
        { id: 'tecnico', title: 'Marcelo Ramos - Técnicos', keywords: ['marcelo', 'ramos', 'tecnico', 'kathiucia'], type: 'hierarchy' },
        { id: 'logistica', title: 'Thiago Machado - Logística', keywords: ['thiago', 'machado', 'logistica', 'despacho'], type: 'hierarchy' },
        { id: 'estoque', title: 'Fabiano - Estoque', keywords: ['fabiano', 'boi', 'estoque', 'sedex'], type: 'hierarchy' },
        { id: 'cs', title: 'Customer Services', keywords: ['cs', 'mayara', 'sac', 'ongoing', 'suporte'], type: 'hierarchy' },
        
        // Máquinas CV
        { id: 'teste_i1600_i3200', title: 'Plotter i1600/i3200 Ecossolvente', keywords: ['plotter', 'impressao', 'i1600', 'i3200', 'ecossolvente', 'tinta'], type: 'machine' },
        { id: 'teste_xp600', title: 'Plotter XP600', keywords: ['plotter', 'impressao', 'xp600'], type: 'machine' },
        { id: 'teste_servo', title: 'Plotter Recorte SERVO', keywords: ['plotter', 'recorte', 'servo', 'remoto'], type: 'machine' },
        { id: 'teste_passo', title: 'Plotter Recorte PASSO', keywords: ['plotter', 'recorte', 'passo', 'remoto'], type: 'machine' },
        { id: 'teste_cnc_10060', title: 'CNC 10060', keywords: ['cnc', '10060', 'remoto'], type: 'machine' },
        { id: 'teste_cnc_6040', title: 'CNC 6040', keywords: ['cnc', '6040', 'remoto'], type: 'machine' },
        { id: 'teste_cnc_4040', title: 'CNC 4040', keywords: ['cnc', '4040', 'remoto'], type: 'machine' },
        { id: 'teste_fiber_desktop', title: 'Fiber Desktop', keywords: ['fiber', 'desktop', 'laser', 'remoto'], type: 'machine' },
        { id: 'teste_fiber_50w', title: 'Fiber 50W', keywords: ['fiber', '50w', 'laser', 'remoto'], type: 'machine' },
        { id: 'teste_fiber_30w', title: 'Fiber 30W', keywords: ['fiber', '30w', 'laser', 'remoto'], type: 'machine' },
        { id: 'teste_fiber_5w_uv', title: 'Fiber 5W UV', keywords: ['fiber', '5w', 'uv', 'laser', 'remoto'], type: 'machine' },
        { id: 'teste_flatbed', title: 'FLATBED', keywords: ['flatbed', 'impressao', 'presencial'], type: 'machine' },
        { id: 'teste_dtf_uv', title: 'DTF UV', keywords: ['dtf', 'uv', 'impressao', 'presencial'], type: 'machine' },
        
        // Máquinas CC
        { id: 'teste_miniescavadeira', title: 'MiniEscavadeira Vuze', keywords: ['miniescavadeira', 'vuze', 'construcao', 'civil', 'remoto'], type: 'machine' },
        
        // Máquinas CF
        { id: 'teste_sublimatica', title: 'Plotter Sublimática', keywords: ['plotter', 'sublimatica', 'impressao', 'textil', 'presencial'], type: 'machine' },
        { id: 'teste_dtf_textil', title: 'DTF Têxtil', keywords: ['dtf', 'textil', 'impressao', 'confeccao', 'presencial'], type: 'machine' },
    ];
}

/**
 * Configura os eventos de busca
 */
function setupSearchListeners() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    const clearButton = document.getElementById('search-clear');
    
    if (searchInput) {
        // Busca ao digitar (com debounce)
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                performSearch(e.target.value);
            }, 300);
        });
        
        // Busca ao pressionar Enter
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(e.target.value);
            }
        });
    }
    
    if (searchButton) {
        searchButton.addEventListener('click', () => {
            const query = document.getElementById('search-input').value;
            performSearch(query);
        });
    }
    
    if (clearButton) {
        clearButton.addEventListener('click', () => {
            clearSearch();
        });
    }
    
    // Atalho de teclado: Ctrl/Cmd + K
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('search-input')?.focus();
        }
        
        // ESC para fechar resultados
        if (e.key === 'Escape') {
            closeSearchResults();
        }
    });
}

/**
 * Realiza a busca
 */
function performSearch(query) {
    const searchResults = document.getElementById('search-results');
    
    if (!query || query.trim().length < 2) {
        closeSearchResults();
        return;
    }
    
    const normalizedQuery = query.toLowerCase().trim();
    
    // Busca nos itens indexados
    currentSearchResults = searchIndex.filter(item => {
        const titleMatch = item.title.toLowerCase().includes(normalizedQuery);
        const keywordMatch = item.keywords.some(keyword => 
            keyword.toLowerCase().includes(normalizedQuery)
        );
        return titleMatch || keywordMatch;
    });
    
    displaySearchResults(currentSearchResults);
}

/**
 * Exibe os resultados da busca
 */
function displaySearchResults(results) {
    const searchResults = document.getElementById('search-results');
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="search-no-results">
                <p>🔍 Nenhum resultado encontrado</p>
                <small>Tente usar palavras-chave diferentes</small>
            </div>
        `;
        searchResults.classList.remove('oculto');
        return;
    }
    
    const resultsHTML = results.map(result => {
        const icon = getIconForType(result.type);
        return `
            <div class="search-result-item" onclick="navigateToResult('${result.id}', '${result.type}')">
                <span class="search-icon">${icon}</span>
                <div class="search-info">
                    <strong>${result.title}</strong>
                    <small>${getTypeLabel(result.type)}</small>
                </div>
            </div>
        `;
    }).join('');
    
    searchResults.innerHTML = `
        <div class="search-results-header">
            <span>${results.length} resultado(s) encontrado(s)</span>
        </div>
        ${resultsHTML}
    `;
    
    searchResults.classList.remove('oculto');
}

/**
 * Navega para o resultado selecionado
 */
function navigateToResult(id, type) {
    closeSearchResults();
    clearSearch();
    
    if (type === 'section') {
        // Carrega a seção diretamente
        const menuItem = document.querySelector(`[onclick*="loadContent('${id}'"]`);
        if (menuItem) {
            loadContent(id, menuItem);
        }
    } else if (type === 'hierarchy') {
        // Abre a seção colaboradores e expande o item
        const menuItem = document.querySelector(`[onclick*="loadContent('colaboradores'"]`);
        if (menuItem) {
            loadContent('colaboradores', menuItem);
            setTimeout(() => {
                const hierarchyBtn = document.getElementById(`btn-${id}`) || document.querySelector(`[onclick*="toggleNivel('${id}'"]`);
                if (hierarchyBtn) {
                    hierarchyBtn.click();
                    hierarchyBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 300);
        }
    } else if (type === 'machine') {
        // Abre a seção máquina chegou e carrega o teste
        const menuItem = document.querySelector(`[onclick*="loadContent('maquina_chegou'"]`);
        if (menuItem) {
            loadContent('maquina_chegou', menuItem);
            setTimeout(() => {
                const machineBtn = document.querySelector(`[onclick*="loadContent('${id}'"]`);
                if (machineBtn) {
                    machineBtn.click();
                    setTimeout(() => {
                        machineBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 100);
                }
            }, 300);
        }
    }
}

/**
 * Fecha os resultados da busca
 */
function closeSearchResults() {
    const searchResults = document.getElementById('search-results');
    if (searchResults) {
        searchResults.classList.add('oculto');
    }
}

/**
 * Limpa a busca
 */
function clearSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = '';
    }
    closeSearchResults();
}

/**
 * Retorna o ícone apropriado para cada tipo
 */
function getIconForType(type) {
    const icons = {
        'section': '📄',
        'hierarchy': '👤',
        'machine': '🔧'
    };
    return icons[type] || '📌';
}

/**
 * Retorna o label do tipo
 */
function getTypeLabel(type) {
    const labels = {
        'section': 'Seção',
        'hierarchy': 'Colaborador',
        'machine': 'Máquina'
    };
    return labels[type] || 'Item';
}

// Inicializa quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSearch);
} else {
    initializeSearch();
}