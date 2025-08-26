// javascript especifico para a pagina de produtos
// aqui ficam as funcionalidades de filtros, busca e exibicao dos produtos

let cart = JSON.parse(localStorage.getItem('cart')) || []; // carrinho salvo no armazenamento
let filteredProducts = [...allProducts]; // lista de produtos apos aplicar filtros
let currentPage = 1; // pagina atual (para paginacao)
const productsPerPage = 12; // quantos produtos mostrar por pagina
let currentFilters = { // filtros atualmente aplicados
    category: '', // categoria selecionada
    price: '', // faixa de preco
    brand: '', // marca
    search: '', // termo de busca
    sort: 'name' // como ordenar (nome, preco, etc)
};
let currentView = 'grid'; // tipo de visualizacao (grade ou lista)

// elementos HTML que controlamos via javascript
// pegamos referencias para todos os botoes, inputs e divs da pagina

const cartIcon = document.getElementById('cartIcon'); // icone do carrinho
const cartCount = document.getElementById('cartCount'); // numerinho do carrinho
const cartModal = document.getElementById('cartModal'); // modal do carrinho
const closeCart = document.getElementById('closeCart'); // botao fechar carrinho
const cartItems = document.getElementById('cartItems'); // lista de produtos no carrinho
const cartTotal = document.getElementById('cartTotal'); // total do carrinho
const searchInput = document.getElementById('searchInput'); // campo de pesquisa
const searchBtn = document.getElementById('searchBtn'); // botao pesquisar
const categoryFilter = document.getElementById('categoryFilter'); // filtro categoria
const priceFilter = document.getElementById('priceFilter'); // filtro preco
const brandFilter = document.getElementById('brandFilter'); // filtro marca
const sortFilter = document.getElementById('sortFilter'); // ordenacao
const productsGrid = document.getElementById('productsGrid'); // grade de produtos
const productCount = document.getElementById('productCount'); // contador "X de Y produtos"
const activeFilters = document.getElementById('activeFilters'); // filtros ativos (tags azuis)
const loadMoreBtn = document.getElementById('loadMoreBtn'); // botao "Carregar mais"
const loadingProducts = document.getElementById('loadingProducts'); // animacao carregando
const menuToggle = document.getElementById('menuToggle'); // botao menu mobile
const nav = document.querySelector('.nav'); // menu navegacao
const gridView = document.getElementById('gridView'); // botao visualizacao em grade
const listView = document.getElementById('listView'); // botao visualizacao em lista

// quando a pagina carregar, executa estas funcoes em ordem
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount(); // atualiza numerinho do carrinho
    setupEventListeners(); // configura cliques e eventos
    parseURLParams(); // le parametros da URL (ex: ?category=notebooks)
    applyFilters(); // aplica filtros e mostra produtos

    updateProductCount(); // mostra "X de Y produtos"
});

// configura todos os eventos da pagina (cliques, digitacao, etc)
function setupEventListeners() {
    // eventos do carrinho
    cartIcon.addEventListener('click', openCart); // abre carrinho
    closeCart.addEventListener('click', closeCartModal); // fecha carrinho
    
    // eventos de busca
    searchBtn.addEventListener('click', handleSearch); // buscar ao clicar lupa
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') { // buscar ao apertar Enter
            handleSearch();
        }
    });
    
    // busca enquanto digita (com delay para nao sobrecarregar)
    searchInput.addEventListener('input', debounce(handleSearch, 500));
    
    // eventos dos filtros
    categoryFilter.addEventListener('change', handleCategoryFilter);
    priceFilter.addEventListener('change', handlePriceFilter);
    brandFilter.addEventListener('change', handleBrandFilter);
    sortFilter.addEventListener('change', handleSort);
    
    // botoes de tipo de visualizacao
    gridView.addEventListener('click', () => setView('grid')); // grade
    listView.addEventListener('click', () => setView('list')); // lista
    
    // botao carregar mais produtos
    loadMoreBtn.addEventListener('click', loadMoreProducts);
    
    // menu mobile (hamburger)
    menuToggle.addEventListener('click', toggleMobileMenu);
    
    // fechar carrinho clicando fora dele
    window.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            closeCartModal();
        }
    });
    
    // botao finalizar compra
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
}

// configura os botoes de filtro rapido (Promocao, Novidades, etc)
function setupQuickFilters() {
    const quickFilterBtns = document.querySelectorAll('.quick-filter-btn');
    quickFilterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Pega qual filtro foi clicado (promoção, novidade, mais vendido, etc)
            const filter = this.getAttribute('data-filter');
            applyQuickFilter(filter); // Aplica o filtro
            
            // Destaca visualmente qual botão está ativo
            quickFilterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Aplicar filtro rápido
function applyQuickFilter(filter) {
    // Reset outros filtros
    categoryFilter.value = '';
    priceFilter.value = '';
    brandFilter.value = '';
    searchInput.value = '';
    
    // Aplicar filtro específico
    filteredProducts = filterByBadge(filter);
    currentPage = 1;
    renderProducts();
    updateActiveFilters();
    updateProductCount();
    updateURL();
}

// Parse URL parameters
function parseURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    
    if (urlParams.has('category')) {
        const category = urlParams.get('category');
        categoryFilter.value = category;
        currentFilters.category = category;
    }
    
    if (urlParams.has('search')) {
        const search = urlParams.get('search');
        searchInput.value = search;
        currentFilters.search = search;
    }
    
    if (urlParams.has('brand')) {
        const brand = urlParams.get('brand');
        brandFilter.value = brand;
        currentFilters.brand = brand;
    }
}

// Aplicar todos os filtros
function applyFilters() {
    filteredProducts = [...allProducts];
    
    // Aplicar busca
    if (currentFilters.search) {
        filteredProducts = searchProducts(currentFilters.search);
    }
    
    // Aplicar filtro de categoria
    if (currentFilters.category) {
        filteredProducts = filteredProducts.filter(product => product.category === currentFilters.category);
    }
    
    // Aplicar filtro de preço
    if (currentFilters.price) {
        const filtered = filterByPrice(currentFilters.price);
        filteredProducts = filteredProducts.filter(product => filtered.includes(product));
    }
    
    // Aplicar filtro de marca
    if (currentFilters.brand) {
        filteredProducts = filteredProducts.filter(product => product.brand === currentFilters.brand);
    }
    
    // Aplicar ordenação
    filteredProducts = sortProducts(filteredProducts, currentFilters.sort);
    
    currentPage = 1;
    renderProducts();
    updateActiveFilters();
    updateProductCount();
    updateURL();
}

// Handlers dos filtros
function handleSearch() {
    currentFilters.search = searchInput.value.toLowerCase().trim();
    applyFilters();
}

function handleCategoryFilter() {
    currentFilters.category = categoryFilter.value;
    applyFilters();
}

function handlePriceFilter() {
    currentFilters.price = priceFilter.value;
    applyFilters();
}

function handleBrandFilter() {
    currentFilters.brand = brandFilter.value;
    applyFilters();
}

function handleSort() {
    currentFilters.sort = sortFilter.value;
    applyFilters();
}

// Render produtos
function renderProducts() {
    const startIndex = 0;
    const endIndex = currentPage * productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 4rem; color: #ccc; margin-bottom: 1rem;"></i>
                <h3>Nenhum produto encontrado</h3>
                <p>Tente ajustar os filtros ou buscar por outros termos</p>
                <button onclick="clearAllFilters()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    Limpar Filtros
                </button>
            </div>
        `;
        loadMoreBtn.style.display = 'none';
        return;
    }
    
    if (currentView === 'grid') {
        productsGrid.className = 'products-grid';
        productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    } else {
        productsGrid.className = 'products-list';
        productsGrid.innerHTML = productsToShow.map(product => createProductListItem(product)).join('');
    }
    
    addProductEventListeners();
    
    // Mostrar/esconder botão "Carregar Mais"
    if (endIndex < filteredProducts.length) {
        loadMoreBtn.style.display = 'block';
    } else {
        loadMoreBtn.style.display = 'none';
    }
}

// Criar card de produto
function createProductCard(product) {
    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
    
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge ${product.badge}">${getBadgeText(product.badge)}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <div class="product-brand" style="font-size: 0.8rem; color: #666; margin-bottom: 0.5rem;">${getBrandName(product.brand)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-text">(${product.reviews} avaliações)</span>
                </div>
                <div class="product-price">
                    <span class="current-price">R$ ${formatPrice(product.price)}</span>
                    ${product.oldPrice ? `<span class="old-price">R$ ${formatPrice(product.oldPrice)}</span>` : ''}
                    ${discount > 0 ? `<span class="discount">-${discount}%</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> Adicionar
                    </button>
                    <button class="view-details" data-id="${product.id}">
                        <i class="fas fa-eye"></i> Detalhes
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Criar item de lista
function createProductListItem(product) {
    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
    
    return `
        <div class="product-list-item" data-id="${product.id}" style="display: flex; gap: 1.5rem; padding: 1.5rem; background: white; border-radius: 10px; margin-bottom: 1rem; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <div style="width: 200px; height: 150px; overflow: hidden; border-radius: 8px; position: relative;">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
                ${product.badge ? `<span class="product-badge ${product.badge}" style="position: absolute; top: 10px; left: 10px;">${getBadgeText(product.badge)}</span>` : ''}
            </div>
            <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                        <div>
                            <div class="product-category" style="color: #007bff; font-size: 0.9rem; font-weight: 500;">${getCategoryName(product.category)}</div>
                            <div class="product-brand" style="font-size: 0.8rem; color: #666;">${getBrandName(product.brand)}</div>
                        </div>
                        <div class="product-rating" style="text-align: right;">
                            <div class="stars">${generateStars(product.rating)}</div>
                            <span class="rating-text" style="font-size: 0.8rem;">(${product.reviews})</span>
                        </div>
                    </div>
                    <h3 style="font-size: 1.2rem; margin-bottom: 0.5rem; color: #333;">${product.name}</h3>
                    <p style="color: #666; line-height: 1.4; margin-bottom: 1rem;">${product.description}</p>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div class="product-price">
                        <span class="current-price" style="font-size: 1.4rem; font-weight: bold; color: #007bff;">R$ ${formatPrice(product.price)}</span>
                        ${product.oldPrice ? `<span class="old-price" style="margin-left: 0.5rem;">R$ ${formatPrice(product.oldPrice)}</span>` : ''}
                        ${discount > 0 ? `<span class="discount" style="margin-left: 0.5rem;">-${discount}%</span>` : ''}
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="add-to-cart" data-id="${product.id}" style="padding: 0.75rem 1.5rem; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: 500;">
                            <i class="fas fa-cart-plus"></i> Adicionar
                        </button>
                        <button class="view-details" data-id="${product.id}" style="padding: 0.75rem 1rem; background: #f8f9fa; color: #333; border: 2px solid #e9ecef; border-radius: 5px; cursor: pointer;">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

    // Adicionar eventos aos produtos
function addProductEventListeners() {
    // Botões adicionar ao carrinho
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
    
    // Botões ver detalhes
    const viewDetailsBtns = document.querySelectorAll('.view-details');
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            showProductDetails(productId);
        });
    });
}

// Carregar mais produtos
function loadMoreProducts() {
    loadingProducts.style.display = 'block';
    
    setTimeout(() => {
        currentPage++;
        renderProducts();
        loadingProducts.style.display = 'none';
    }, 800);
}

// Definir visualização
function setView(view) {
    currentView = view;
    
    if (view === 'grid') {
        gridView.classList.add('active');
        listView.classList.remove('active');
        gridView.style.background = '#007bff';
        gridView.style.color = 'white';
        listView.style.background = 'white';
        listView.style.color = '#666';
    } else {
        listView.classList.add('active');
        gridView.classList.remove('active');
        listView.style.background = '#007bff';
        listView.style.color = 'white';
        gridView.style.background = 'white';
        gridView.style.color = '#666';
    }
    
    renderProducts();
}

// Atualizar filtros ativos
function updateActiveFilters() {
    const filters = [];
    
    if (currentFilters.search) {
        filters.push({
            type: 'search',
            label: `Busca: "${currentFilters.search}"`,
            value: currentFilters.search
        });
    }
    
    if (currentFilters.category) {
        filters.push({
            type: 'category',
            label: `Categoria: ${getCategoryName(currentFilters.category)}`,
            value: currentFilters.category
        });
    }
    
    if (currentFilters.price) {
        const priceLabels = {
            '0-500': 'Até R$ 500',
            '500-1000': 'R$ 500 - R$ 1.000',
            '1000-2000': 'R$ 1.000 - R$ 2.000',
            '2000-5000': 'R$ 2.000 - R$ 5.000',
            '5000+': 'Acima de R$ 5.000'
        };
        filters.push({
            type: 'price',
            label: `Preço: ${priceLabels[currentFilters.price]}`,
            value: currentFilters.price
        });
    }
    
    if (currentFilters.brand) {
        filters.push({
            type: 'brand',
            label: `Marca: ${getBrandName(currentFilters.brand)}`,
            value: currentFilters.brand
        });
    }
    
    if (filters.length === 0) {
        activeFilters.innerHTML = '';
        return;
    }
    
    activeFilters.innerHTML = filters.map(filter => `
        <span class="filter-tag" style="display: inline-flex; align-items: center; gap: 0.5rem; background: #007bff; color: white; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.9rem;">
            ${filter.label}
            <button onclick="removeFilter('${filter.type}')" style="background: none; border: none; color: white; cursor: pointer; padding: 0; margin-left: 0.25rem;">
                <i class="fas fa-times"></i>
            </button>
        </span>
    `).join('');
}

// Remover filtro específico
function removeFilter(filterType) {
    switch(filterType) {
        case 'search':
            searchInput.value = '';
            currentFilters.search = '';
            break;
        case 'category':
            categoryFilter.value = '';
            currentFilters.category = '';
            break;
        case 'price':
            priceFilter.value = '';
            currentFilters.price = '';
            break;
        case 'brand':
            brandFilter.value = '';
            currentFilters.brand = '';
            break;
    }
    
    // Remover active dos quick filters
    document.querySelectorAll('.quick-filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    applyFilters();
}

// Limpar todos os filtros
function clearAllFilters() {
    searchInput.value = '';
    categoryFilter.value = '';
    priceFilter.value = '';
    brandFilter.value = '';
    sortFilter.value = 'name';
    
    currentFilters = {
        category: '',
        price: '',
        brand: '',
        search: '',
        sort: 'name'
    };
    
    document.querySelectorAll('.quick-filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    applyFilters();
}

// Atualizar contador de produtos
function updateProductCount() {
    const total = filteredProducts.length;
    const showing = Math.min(currentPage * productsPerPage, total);
    
    productCount.textContent = `${showing} de ${total} produtos`;
}

// Atualizar URL
function updateURL() {
    const params = new URLSearchParams();
    
    if (currentFilters.category) params.set('category', currentFilters.category);
    if (currentFilters.search) params.set('search', currentFilters.search);
    if (currentFilters.brand) params.set('brand', currentFilters.brand);
    if (currentFilters.price) params.set('price', currentFilters.price);
    if (currentFilters.sort !== 'name') params.set('sort', currentFilters.sort);
    
    const newURL = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
    window.history.replaceState({}, '', newURL);
}

// Funcionalidades do carrinho (mesmas do script principal)
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCart();
    showNotification('Produto adicionado ao carrinho!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCart();
    renderCartItems();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    updateCartCount();
    saveCart();
    renderCartItems();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (totalItems > 0) {
        cartCount.style.display = 'flex';
    } else {
        cartCount.style.display = 'none';
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function openCart() {
    renderCartItems();
    cartModal.style.display = 'block';
}

function closeCartModal() {
    cartModal.style.display = 'none';
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Carrinho vazio</h3>
                <p>Adicione produtos para começar suas compras</p>
            </div>
        `;
        cartTotal.textContent = '0,00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">R$ ${formatPrice(item.price)}</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatPrice(total);
}

// Checkout
function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Adicione produtos ao carrinho antes de finalizar a compra', 'warning');
        return;
    }
    
    const checkoutBtn = document.querySelector('.checkout-btn');
    const originalText = checkoutBtn.textContent;
    
    checkoutBtn.innerHTML = '<span class="loading"></span> Processando...';
    checkoutBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Compra realizada com sucesso! Obrigado pela preferência.', 'success');
        cart = [];
        updateCartCount();
        saveCart();
        closeCartModal();
        checkoutBtn.textContent = originalText;
        checkoutBtn.disabled = false;
    }, 3000);
}

// Menu mobile
function toggleMobileMenu() {
    nav.classList.toggle('active');
}

// Detalhes do produto
function showProductDetails(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${product.name}</h3>
                <span class="close">&times;</span>
            </div>
            <div class="modal-body">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start;">
                    <div>
                        <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 10px;">
                    </div>
                    <div>
                        <div style="margin-bottom: 1rem;">
                            <span class="product-category" style="color: #007bff; font-weight: 500;">${getCategoryName(product.category)}</span>
                            <span style="margin: 0 0.5rem; color: #ccc;">•</span>
                            <span style="color: #666;">${getBrandName(product.brand)}</span>
                        </div>
                        <div class="product-rating" style="margin-bottom: 1rem;">
                            <div class="stars">${generateStars(product.rating)}</div>
                            <span class="rating-text">(${product.reviews} avaliações)</span>
                        </div>
                        <p style="margin-bottom: 1.5rem; line-height: 1.6;">${product.description}</p>
                        <div class="product-price" style="margin-bottom: 1.5rem;">
                            <span class="current-price" style="font-size: 1.5rem;">R$ ${formatPrice(product.price)}</span>
                            ${product.oldPrice ? `<span class="old-price">R$ ${formatPrice(product.oldPrice)}</span>` : ''}
                        </div>
                        ${product.specs ? `
                            <div style="margin-bottom: 1.5rem;">
                                <h4 style="margin-bottom: 1rem;">Especificações:</h4>
                                <div style="display: grid; gap: 0.5rem;">
                                    ${Object.entries(product.specs).map(([key, value]) => `
                                        <div style="display: flex; justify-content: space-between; padding: 0.5rem; background: #f8f9fa; border-radius: 5px;">
                                            <span style="font-weight: 500;">${capitalizeFirst(key)}:</span>
                                            <span>${value}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                        <button class="add-to-cart" style="width: 100%; padding: 1rem;" onclick="addToCart(${product.id}); this.closest('.modal').remove();">
                            <i class="fas fa-cart-plus"></i> Adicionar ao Carrinho
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', () => modal.remove());
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Funções utilitárias
function getBadgeText(badge) {
    const badges = {
        'sale': 'Oferta',
        'new': 'Novo',
        'hot': 'Popular',
        'gaming': 'Gaming',
        'bestseller': 'Best Seller'
    };
    return badges[badge] || badge;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function formatPrice(price) {
    return price.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function capitalizeFirst(str) {
    const words = {
        'processor': 'Processador',
        'memory': 'Memória',
        'storage': 'Armazenamento',
        'graphics': 'Placa de Vídeo',
        'display': 'Tela',
        'chip': 'Chip',
        'camera': 'Câmera',
        'size': 'Tamanho',
        'resolution': 'Resolução',
        'refresh': 'Taxa de Atualização',
        'panel': 'Painel',
        'switches': 'Switches',
        'lighting': 'Iluminação',
        'connection': 'Conexão',
        'layout': 'Layout',
        'cuda': 'CUDA Cores',
        'boost': 'Boost Clock',
        'power': 'Consumo',
        'connectivity': 'Conectividade',
        'battery': 'Bateria',
        'drivers': 'Drivers',
        'surround': 'Som Surround',
        'dpi': 'DPI',
        'buttons': 'Botões',
        'inputs': 'Entradas',
        'cores': 'Núcleos',
        'baseClock': 'Clock Base',
        'boostClock': 'Clock Boost',
        'socket': 'Soquete',
        'waterproof': 'À Prova D\'água',
        'fps': 'FPS',
        'microphone': 'Microfone',
        'fov': 'Campo de Visão',
        'capacity': 'Capacidade',
        'interface': 'Interface',
        'read': 'Leitura',
        'write': 'Escrita'
    };
    return words[str] || str.charAt(0).toUpperCase() + str.slice(1);
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for global access
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.addToCart = addToCart;
window.removeFilter = removeFilter;
window.clearAllFilters = clearAllFilters;
