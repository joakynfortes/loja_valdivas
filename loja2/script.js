// base de dados dos produtos da loja
// aqui ficam todos os produtos disponiveis para compra
const products = [
    {
        id: 1,
        name: "Notebook Gamer Pro X15",
        category: "notebooks",
        price: 4599.99,
        oldPrice: 5299.99,
        description: "Notebook gamer com RTX 4060, Intel i7-12700H, 16GB RAM, SSD 512GB",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.8,
        reviews: 156,
        badge: "sale",
        featured: true,
        specs: {
            processor: "Intel Core i7-12700H",
            memory: "16GB DDR4",
            storage: "512GB SSD NVMe",
            graphics: "NVIDIA RTX 4060 6GB"
        }
    },
    {
        id: 2,
        name: "iPhone 15 Pro Max 256GB",
        category: "smartphones",
        price: 8999.99,
        description: "iPhone 15 Pro Max com chip A17 Pro, câmera de 48MP e tela de 6.7 polegadas",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.9,
        reviews: 89,
        badge: "new",
        featured: true,
        specs: {
            chip: "A17 Pro",
            storage: "256GB",
            camera: "48MP Principal",
            display: "6.7 polegadas Super Retina XDR"
        }
    },
    {
        id: 3,
        name: "Monitor Gamer 27 4K 144Hz",
        category: "monitores",
        price: 1899.99,
        oldPrice: 2299.99,
        description: "Monitor gamer 27 polegadas 4K com 144Hz, HDR10 e G-Sync compatível",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        reviews: 203,
        badge: "sale",
        featured: true,
        specs: {
            size: "27 polegadas",
            resolution: "3840x2160 (4K)",
            refresh: "144Hz",
            panel: "IPS HDR10"
        }
    },
    {
        id: 4,
        name: "Teclado Mecânico RGB",
        category: "perifericos",
        price: 299.99,
        description: "Teclado mecânico com switches blue, RGB personalizável e teclas anti-ghosting",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.6,
        reviews: 342,
        featured: true,
        specs: {
            switches: "Mecânico Blue",
            lighting: "RGB 16.7M cores",
            connection: "USB-C",
            layout: "ABNT2"
        }
    },
    {
        id: 5,
        name: "Placa de Vídeo RTX 4080",
        category: "componentes",
        price: 6999.99,
        description: "NVIDIA GeForce RTX 4080 16GB GDDR6X com Ray Tracing e DLSS 3.0",
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.9,
        reviews: 78,
        badge: "new",
        featured: true,
        specs: {
            memory: "16GB GDDR6X",
            cuda: "9728 CUDA Cores",
            boost: "2505 MHz",
            power: "320W TGP"
        }
    },
    {
        id: 6,
        name: "Headset Gamer Wireless",
        category: "audio",
        price: 449.99,
        oldPrice: 599.99,
        description: "Headset gamer sem fio com audio 7.1 surround, microfone destacável e até 20h de bateria",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.5,
        reviews: 187,
        badge: "sale",
        featured: true,
        specs: {
            connectivity: "2.4GHz Wireless",
            battery: "20 horas",
            drivers: "50mm",
            surround: "7.1 Virtual"
        }
    },
    // produtos adicionais
    {
        id: 7,
        name: "Notebook Ultrabook Slim",
        category: "notebooks",
        price: 2799.99,
        description: "Ultrabook fino e leve com Intel i5-1235U, 8GB RAM, SSD 256GB e tela 14 Full HD",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.4,
        reviews: 94,
        specs: {
            processor: "Intel Core i5-1235U",
            memory: "8GB DDR4",
            storage: "256GB SSD",
            display: "14\" Full HD IPS"
        }
    },
    {
        id: 8,
        name: "Samsung Galaxy S24 Ultra",
        category: "smartphones",
        price: 7299.99,
        description: "Galaxy S24 Ultra com S Pen, câmera de 200MP, tela de 6.8 polegadas e 512GB",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        reviews: 156,
        specs: {
            processor: "Snapdragon 8 Gen 3",
            storage: "512GB",
            camera: "200MP Principal",
            display: "6.8\" Dynamic AMOLED 2X"
        }
    },
    {
        id: 9,
        name: "Mouse Gamer RGB 16000 DPI",
        category: "perifericos",
        price: 189.99,
        description: "Mouse gamer com sensor óptico de alta precisão, 7 botões programáveis e RGB",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.3,
        reviews: 287,
        specs: {
            dpi: "16000 DPI",
            buttons: "7 programáveis",
            lighting: "RGB",
            connection: "USB com fio"
        }
    },
    {
        id: 10,
        name: "Monitor 24 Full HD 75Hz",
        category: "monitores",
        price: 599.99,
        description: "Monitor 24 polegadas Full HD com 75Hz, HDMI e VGA, ideal para trabalho",
        image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.2,
        reviews: 145,
        specs: {
            size: "24 polegadas",
            resolution: "1920x1080 Full HD",
            refresh: "75Hz",
            inputs: "HDMI, VGA"
        }
    },
    {
        id: 11,
        name: "Processador AMD Ryzen 7 5800X",
        category: "componentes",
        price: 1299.99,
        description: "Processador AMD Ryzen 7 5800X com 8 núcleos, 16 threads e frequência de até 4.7GHz",
        image: "https://images.unsplash.com/photo-1555617778-02518db0d649?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.8,
        reviews: 234,
        specs: {
            cores: "8 núcleos / 16 threads",
            baseClock: "3.8 GHz",
            boostClock: "4.7 GHz",
            socket: "AM4"
        }
    },
    {
        id: 12,
        name: "Caixa de Som Bluetooth 50W",
        category: "audio",
        price: 249.99,
        description: "Caixa de som portátil com Bluetooth 5.0, à prova d'água IPX7 e 12h de bateria",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.4,
        reviews: 198,
        specs: {
            power: "50W RMS",
            battery: "12 horas",
            connectivity: "Bluetooth 5.0",
            waterproof: "IPX7"
        }
    },
    {
        id: 13,
        name: "Webcam 4K Ultra HD",
        category: "perifericos",
        price: 399.99,
        description: "Webcam 4K com autofoco, microfone integrado e ângulo de visão de 90 graus",
        image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.6,
        reviews: 87,
        specs: {
            resolution: "4K Ultra HD",
            fps: "30fps em 4K",
            microphone: "Estéreo integrado",
            fov: "90 graus"
        }
    },
    {
        id: 14,
        name: "SSD NVMe 1TB PCIe 4.0",
        category: "componentes",
        price: 899.99,
        description: "SSD NVMe M.2 de 1TB com interface PCIe 4.0 e velocidades de até 7000 MB/s",
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        reviews: 112,
        specs: {
            capacity: "1TB",
            interface: "M.2 PCIe 4.0",
            read: "7000 MB/s",
            write: "6500 MB/s"
        }
    },
    {
        id: 15,
        name: "Tablet Android 10.1 128GB",
        category: "smartphones",
        price: 1099.99,
        description: "Tablet Android com tela de 10.1 polegadas, 6GB RAM, 128GB storage e câmera de 13MP",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.3,
        reviews: 76,
        specs: {
            display: "10.1\" IPS LCD",
            memory: "6GB RAM",
            storage: "128GB",
            camera: "13MP traseira"
        }
    }
];

// variaveis globais - onde guardamos o estado da aplicacao
let cart = JSON.parse(localStorage.getItem('cart')) || []; // carrinho de compras salvo no navegador
let filteredProducts = [...products]; // lista de produtos depois de aplicar filtros
let currentCategory = ''; // categoria que ta selecionada no momento
let currentSort = 'name'; // tipo de ordenacao atual (nome, preco, etc)

// pegando referencias dos elementos HTML que vamos usar
const cartIcon = document.getElementById('cartIcon'); // icone do carrinho no header
const cartCount = document.getElementById('cartCount'); // numerinho vermelho mostrando quantidade
const cartModal = document.getElementById('cartModal'); // modal do carrinho que abre
const closeCart = document.getElementById('closeCart'); // botao X pra fechar o modal
const cartItems = document.getElementById('cartItems'); // div onde ficam os itens do carrinho
const cartTotal = document.getElementById('cartTotal'); // span que mostra o valor total
const searchInput = document.getElementById('searchInput'); // campo de busca
const searchBtn = document.getElementById('searchBtn'); // botao da lupa
const categoryFilter = document.getElementById('categoryFilter'); // select de categoria  
const sortFilter = document.getElementById('sortFilter'); // select de ordenacao
const productsGrid = document.getElementById('productsGrid'); // grid dos produtos
const featuredProducts = document.getElementById('featuredProducts'); // secao de produtos em destaque
const menuToggle = document.getElementById('menuToggle'); // botao hamburguer do mobile
const nav = document.querySelector('.nav'); // navegacao principal

// quando a pagina terminar de carregar, executa tudo isso
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount(); // atualiza contador do carrinho
    renderFeaturedProducts(); // renderiza produtos em destaque
    if (productsGrid) renderProducts(); // se a grade existir, renderiza produtos
    setupEventListeners(); // configura todos os eventos
    setupSmoothScrolling(); // configura scroll suave
    setupCategoryCards(); // configura cliques nos cards de categoria
});

// configura todos os eventos da pagina
function setupEventListeners() {
    // eventos do carrinho
    cartIcon.addEventListener('click', openCart); // abre o modal do carrinho
    closeCart.addEventListener('click', closeCartModal); // fecha o modal
    
    // eventos de busca
    searchBtn.addEventListener('click', handleSearch); // busca ao clicar na lupa
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') { // busca ao pressionar Enter
            handleSearch();
        }
    });
    
    // filtros (so se existirem na pagina)
    if (categoryFilter) categoryFilter.addEventListener('change', handleCategoryFilter);
    if (sortFilter) sortFilter.addEventListener('change', handleSort);
    
    // menu mobile
    menuToggle.addEventListener('click', toggleMobileMenu);
    
    // fecha modal clicando fora dele
    window.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            closeCartModal();
        }
    });
    
    // formulario de contato (se existir)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) contactForm.addEventListener('submit', handleContactForm);
    
    // newsletter (se existir)
    const newsletter = document.querySelector('.newsletter');
    if (newsletter) newsletter.addEventListener('submit', handleNewsletter);
}

// configuracao do scroll suave para os links do menu
function setupSmoothScrolling() {
    // pega todos os links que comecam com # (links internos da pagina)
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // previne o comportamento padrao do link
            const targetId = this.getAttribute('href'); // pega o ID da secao destino
            const targetSection = document.querySelector(targetId); // encontra a secao
            if (targetSection) {
                // calcula a posicao considerando a altura do header fixo
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth' // faz o scroll ser suave
                });
            }
            // fecha o menu mobile se estiver aberto
            nav.classList.remove('active');
        });
    });
}

// configuracao dos cliques nos cards de categoria
function setupCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            // pega a categoria do atributo data-category
            const category = this.getAttribute('data-category');
            // redireciona para a pagina de produtos com a categoria selecionada
            window.location.href = `produtos.html?category=${category}`;
        });
    });
}

// renderiza os produtos em destaque na pagina inicial
function renderFeaturedProducts() {
    // filtra apenas os produtos marcados como featured
    const featured = products.filter(product => product.featured);
    // gera o HTML de cada produto e adiciona na pagina
    featuredProducts.innerHTML = featured.map(product => createProductCard(product)).join('');
    // adiciona os eventos aos botoes
    addProductEventListeners();
}

// renderiza todos os produtos na grade
function renderProducts() {
    if (!productsGrid) return; // se a grade nao existir, nao faz nada
    
    // se nao ha produtos filtrados, mostra estado vazio
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <h3>Nenhum produto encontrado</h3>
                <p>Tente ajustar os filtros ou buscar por outros termos</p>
            </div>
        `;
        return;
    }
    
    // renderiza os produtos filtrados
    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    // adiciona os eventos
    addProductEventListeners();
}

// cria o HTML de um card de produto
function createProductCard(product) {
    // calcula a porcentagem de desconto se houver preco antigo
    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
    
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge ${product.badge}">${getBadgeText(product.badge)}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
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

    // adiciona eventos aos botoes dos produtos
function addProductEventListeners() {
    // botoes "Adicionar ao carrinho"
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // pega o ID do produto do atributo data-id
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId); // adiciona ao carrinho
        });
    });
    
    // botoes "Ver detalhes"
    const viewDetailsBtns = document.querySelectorAll('.view-details');
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // pega o ID e mostra os detalhes
            const productId = parseInt(this.getAttribute('data-id'));
            showProductDetails(productId);
        });
    });
}

// funcoes utilitarias - pequenas funcoes que auxiliam outras
    // converte badges para texto em portugues
function getBadgeText(badge) {
    const badges = {
        'sale': 'Oferta',
        'new': 'Novo',
        'hot': 'Popular'
    };
    return badges[badge] || badge; // se nao encontrar, retorna o original
}

// converte nomes de categoria para exibicao
function getCategoryName(category) {
    const categories = {
        'notebooks': 'Notebooks',
        'smartphones': 'Smartphones',
        'perifericos': 'Perifericos',
        'monitores': 'Monitores',
        'componentes': 'Componentes',
        'audio': 'Audio'
    };
    return categories[category] || category; // se nao encontrar, usa o original
}

// gera as estrelas de avaliacao baseado na nota
function generateStars(rating) {
    const fullStars = Math.floor(rating); // numero de estrelas cheias
    const hasHalfStar = rating % 1 !== 0; // se tem meia estrela
    let stars = '';
    
    // adiciona estrelas cheias
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    // adiciona meia estrela se necessario
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // completa com estrelas vazias ate 5
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// formata preco para o padrao brasileiro
function formatPrice(price) {
    return price.toLocaleString('pt-BR', {
        minimumFractionDigits: 2, // sempre mostra 2 casas decimais
        maximumFractionDigits: 2
    });
}

// ===== FUNCIONALIDADES DO CARRINHO =====

// adiciona um produto ao carrinho de compras
function addToCart(productId) {
    // procura o produto na lista pelo ID
    const product = products.find(p => p.id === productId);
    if (!product) return; // se nao encontrou, sai da funcao
    
    // verifica se o produto ja esta no carrinho
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        // se ja existe, aumenta a quantidade
        existingItem.quantity += 1;
    } else {
        // se nao existe, adiciona como novo item
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCartCount(); // atualiza o contador do header
    saveCart(); // salva no armazenamento
    showNotification('Produto adicionado ao carrinho!', 'success'); // mostra notificacao
}

// remove um produto completamente do carrinho
function removeFromCart(productId) {
    // filtra o carrinho removendo o item com esse ID
    cart = cart.filter(item => item.id !== productId);
    updateCartCount(); // atualiza contador
    saveCart(); // salva mudancas
    renderCartItems(); // atualiza interface
}

// atualiza a quantidade de um produto (botoes + e -)
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return; // se nao achou o item, sai
    
    item.quantity += change; // adiciona ou remove da quantidade
    
    // se a quantidade chegou a 0 ou menos, remove do carrinho
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    updateCartCount(); // atualiza contador
    saveCart(); // salva mudancas
    renderCartItems(); // re-renderiza os itens
}

// atualiza o numero no icone do carrinho
function updateCartCount() {
    // soma todas as quantidades dos produtos
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems; // mostra o numero
    
    // se tem itens, mostra o badge. se nao tem, esconde
    if (totalItems > 0) {
        cartCount.style.display = 'flex';
    } else {
        cartCount.style.display = 'none';
    }
}

    // salva o carrinho no armazenamento do navegador
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// abre o modal do carrinho
function openCart() {
    renderCartItems(); // renderiza os itens antes de abrir
    cartModal.style.display = 'block'; // mostra o modal
}

// fecha o modal do carrinho
function closeCartModal() {
    cartModal.style.display = 'none'; // esconde o modal
}

// renderiza os itens do carrinho no modal
function renderCartItems() {
    if (cart.length === 0) {
        // se o carrinho estiver vazio, mostra estado vazio
        cartItems.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Carrinho vazio</h3>
                <p>Adicione produtos para comecar suas compras</p>
            </div>
        `;
        cartTotal.textContent = '0,00';
        return;
    }
    
    // se tem itens, renderiza a lista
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
    
    // calcula e mostra o total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatPrice(total);
}

// Funcionalidades de busca e filtros
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (query === '') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            getCategoryName(product.category).toLowerCase().includes(query)
        );
    }
    
    applyCurrentFilters();
    renderProducts();
}

function handleCategoryFilter() {
    currentCategory = categoryFilter.value;
    applyCurrentFilters();
    renderProducts();
}

function handleSort() {
    currentSort = sortFilter.value;
    applySorting();
    renderProducts();
}

function applyCurrentFilters() {
    let filtered = [...products];
    
    // Aplicar filtro de busca
    const query = searchInput.value.toLowerCase().trim();
    if (query !== '') {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            getCategoryName(product.category).toLowerCase().includes(query)
        );
    }
    
    // Aplicar filtro de categoria
    if (currentCategory !== '') {
        filtered = filtered.filter(product => product.category === currentCategory);
    }
    
    filteredProducts = filtered;
    applySorting();
}

function applySorting() {
    switch (currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
        default:
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
}

// Menu mobile
function toggleMobileMenu() {
    nav.classList.toggle('active');
}

// Detalhes do produto
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Criar modal de detalhes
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
                        <div class="product-category" style="margin-bottom: 1rem;">${getCategoryName(product.category)}</div>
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
    
    // Fechar modal
    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', () => modal.remove());
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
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

// Notificações
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Formulário de contato
function handleContactForm(e) {
    e.preventDefault();
    
    // Simular envio
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.innerHTML = '<span class="loading"></span> Enviando...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
        e.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Newsletter
function handleNewsletter(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    const submitBtn = e.target.querySelector('button');
    const originalText = submitBtn.textContent;
    
    submitBtn.innerHTML = '<span class="loading"></span>';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Inscrição realizada com sucesso!', 'success');
        e.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// CTA Button no hero - agora redireciona para página de produtos
document.addEventListener('DOMContentLoaded', function() {
    // O botão agora é um link direto para produtos.html
    // Não precisa de JavaScript adicional
});

// Scroll para o topo quando carregar a página
window.addEventListener('load', function() {
    window.scrollTo(0, 0);
});

// Efeito parallax no hero (opcional)
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image img');
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Lazy loading para imagens
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.src;
                    image.classList.remove('lazy');
                    imageObserver.unobserve(image);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Inicializar lazy loading quando a página carregar
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Função para checkout (simulado)
function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Adicione produtos ao carrinho antes de finalizar a compra', 'warning');
        return;
    }
    
    // Simular processo de checkout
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

// Adicionar event listener para checkout
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
});

// Animações ao scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.category-card, .product-card, .feature');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Inicializar animações
document.addEventListener('DOMContentLoaded', animateOnScroll);

// Performance: debounce para busca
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

// Aplicar debounce na busca
const debouncedSearch = debounce(handleSearch, 300);
searchInput.addEventListener('input', debouncedSearch);

// PWA support (service worker registration)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Exporta funções para acesso global (para usar nos onclicks do HTML)
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.addToCart = addToCart;
