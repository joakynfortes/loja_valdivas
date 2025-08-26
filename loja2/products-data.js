// base de dados completa da loja virtual
// aqui ficam TODOS os produtos disponiveis para venda
// cada produto tem: ID, nome, categoria, marca, preco, descricao, imagem, avaliacao, etc.

const allProducts = [
    // ===== CATEGORIA: NOTEBOOKS =====
    // notebooks, ultrabooks e notebooks gamer
    {
        id: 1,
        name: "Notebook Gamer Pro X15",
        category: "notebooks",
        brand: "dell",
        price: 4599.99,
        oldPrice: 5299.99,
        description: "Notebook gamer com RTX 4060, Intel i7-12700H, 16GB RAM, SSD 512GB",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.8,
        reviews: 156,
        badge: "sale",
        featured: true,
        dateAdded: "2024-01-15",
        specs: {
            processor: "Intel Core i7-12700H",
            memory: "16GB DDR4",
            storage: "512GB SSD NVMe",
            graphics: "NVIDIA RTX 4060 6GB"
        }
    },
    {
        id: 7,
        name: "Notebook Ultrabook Slim",
        category: "notebooks",
        brand: "hp",
        price: 2799.99,
        description: "Ultrabook fino e leve com Intel i5-1235U, 8GB RAM, SSD 256GB e tela 14 Full HD",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.4,
        reviews: 94,
        dateAdded: "2024-02-01",
        specs: {
            processor: "Intel Core i5-1235U",
            memory: "8GB DDR4",
            storage: "256GB SSD",
            display: "14\" Full HD IPS"
        }
    },
    {
        id: 16,
        name: "MacBook Air M2 2024",
        category: "notebooks",
        brand: "apple",
        price: 8999.99,
        description: "MacBook Air com chip M2, 8GB RAM unificada, SSD 256GB e tela Liquid Retina de 13,6 polegadas",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.9,
        reviews: 267,
        badge: "new",
        dateAdded: "2024-03-01",
        specs: {
            processor: "Apple M2",
            memory: "8GB RAM Unificada",
            storage: "256GB SSD",
            display: "13,6\" Liquid Retina"
        }
    },
    {
        id: 17,
        name: "ASUS ROG Strix G15",
        category: "notebooks",
        brand: "asus",
        price: 5299.99,
        oldPrice: 6199.99,
        description: "Notebook gamer ASUS ROG com AMD Ryzen 7, RTX 4070, 16GB RAM e SSD 1TB",
        image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        reviews: 189,
        badge: "gaming",
        dateAdded: "2024-01-20",
        specs: {
            processor: "AMD Ryzen 7 6800H",
            memory: "16GB DDR5",
            storage: "1TB SSD NVMe",
            graphics: "NVIDIA RTX 4070 8GB"
        }
    },
    {
        id: 18,
        name: "Lenovo ThinkPad X1 Carbon",
        category: "notebooks",
        brand: "lenovo",
        price: 7499.99,
        description: "Ultrabook empresarial com Intel i7, 16GB RAM, SSD 512GB e tela 14 WQHD",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.6,
        reviews: 142,
        dateAdded: "2024-02-15",
        specs: {
            processor: "Intel Core i7-1260P",
            memory: "16GB LPDDR5",
            storage: "512GB SSD",
            display: "14\" WQHD IPS"
        }
    },
    {
        id: 19,
        name: "Acer Predator Helios 300",
        category: "notebooks",
        brand: "acer",
        price: 4199.99,
        oldPrice: 4899.99,
        description: "Notebook gamer Acer Predator com Intel i5, RTX 4060, 16GB RAM e tela 144Hz",
        image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.5,
        reviews: 178,
        badge: "sale",
        dateAdded: "2024-01-10",
        specs: {
            processor: "Intel Core i5-12500H",
            memory: "16GB DDR4",
            storage: "512GB SSD",
            graphics: "NVIDIA RTX 4060 6GB"
        }
    },

    // ===== CATEGORIA: SMARTPHONES =====
    // celulares, tablets e dispositivos moveis
    {
        id: 2,
        name: "iPhone 15 Pro Max 256GB",
        category: "smartphones",
        brand: "apple",
        price: 8999.99,
        description: "iPhone 15 Pro Max com chip A17 Pro, câmera de 48MP e tela de 6.7 polegadas",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.9,
        reviews: 89,
        badge: "new",
        featured: true,
        dateAdded: "2024-03-15",
        specs: {
            chip: "A17 Pro",
            storage: "256GB",
            camera: "48MP Principal",
            display: "6.7 polegadas Super Retina XDR"
        }
    },
    {
        id: 8,
        name: "Samsung Galaxy S24 Ultra",
        category: "smartphones",
        brand: "samsung",
        price: 7299.99,
        description: "Galaxy S24 Ultra com S Pen, câmera de 200MP, tela de 6.8 polegadas e 512GB",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        reviews: 156,
        dateAdded: "2024-02-20",
        specs: {
            processor: "Snapdragon 8 Gen 3",
            storage: "512GB",
            camera: "200MP Principal",
            display: "6.8\" Dynamic AMOLED 2X"
        }
    },
    {
        id: 20,
        name: "iPhone 14 128GB",
        category: "smartphones",
        brand: "apple",
        price: 4999.99,
        oldPrice: 5799.99,
        description: "iPhone 14 com chip A15 Bionic, câmera dupla de 12MP e tela de 6.1 polegadas",
        image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.6,
        reviews: 234,
        badge: "sale",
        dateAdded: "2024-01-05",
        specs: {
            chip: "A15 Bionic",
            storage: "128GB",
            camera: "12MP Dupla",
            display: "6.1 polegadas Super Retina XDR"
        }
    },
    {
        id: 21,
        name: "Samsung Galaxy A54 5G",
        category: "smartphones",
        brand: "samsung",
        price: 1899.99,
        description: "Galaxy A54 com câmera tripla de 50MP, tela de 6.4 polegadas e 256GB",
        image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.3,
        reviews: 298,
        dateAdded: "2024-02-10",
        specs: {
            processor: "Exynos 1380",
            storage: "256GB",
            camera: "50MP Tripla",
            display: "6.4\" Super AMOLED"
        }
    },
    {
        id: 22,
        name: "Xiaomi 13 Pro 256GB",
        category: "smartphones",
        brand: "samsung",
        price: 3799.99,
        description: "Xiaomi 13 Pro com Snapdragon 8 Gen 2, câmera Leica de 50MP e carregamento 120W",
        image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.5,
        reviews: 167,
        badge: "bestseller",
        dateAdded: "2024-01-25",
        specs: {
            processor: "Snapdragon 8 Gen 2",
            storage: "256GB",
            camera: "50MP Leica",
            display: "6.73\" AMOLED 120Hz"
        }
    },
    {
        id: 15,
        name: "Tablet Android 10.1 128GB",
        category: "smartphones",
        brand: "samsung",
        price: 1099.99,
        description: "Tablet Android com tela de 10.1 polegadas, 6GB RAM, 128GB storage e câmera de 13MP",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.3,
        reviews: 76,
        dateAdded: "2024-02-05",
        specs: {
            display: "10.1\" IPS LCD",
            memory: "6GB RAM",
            storage: "128GB",
            camera: "13MP traseira"
        }
    },

    // ===== CATEGORIA: MONITORES =====
    // monitores gamer, profissionais e para escritorio
    {
        id: 3,
        name: "Monitor Gamer 27 4K 144Hz",
        category: "monitores",
        brand: "lg",
        price: 1899.99,
        oldPrice: 2299.99,
        description: "Monitor gamer 27 polegadas 4K com 144Hz, HDR10 e G-Sync compatível",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        reviews: 203,
        badge: "sale",
        featured: true,
        dateAdded: "2024-01-12",
        specs: {
            size: "27 polegadas",
            resolution: "3840x2160 (4K)",
            refresh: "144Hz",
            panel: "IPS HDR10"
        }
    },
    {
        id: 10,
        name: "Monitor 24 Full HD 75Hz",
        category: "monitores",
        brand: "lg",
        price: 599.99,
        description: "Monitor 24 polegadas Full HD com 75Hz, HDMI e VGA, ideal para trabalho",
        image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.2,
        reviews: 145,
        dateAdded: "2024-01-08",
        specs: {
            size: "24 polegadas",
            resolution: "1920x1080 Full HD",
            refresh: "75Hz",
            inputs: "HDMI, VGA"
        }
    },
    {
        id: 23,
        name: "Monitor Ultrawide 34 WQHD",
        category: "monitores",
        brand: "lg",
        price: 2499.99,
        description: "Monitor ultrawide 34 polegadas WQHD com 144Hz, curved e compatível com FreeSync",
        image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.8,
        reviews: 124,
        badge: "new",
        dateAdded: "2024-03-10",
        specs: {
            size: "34 polegadas",
            resolution: "3440x1440 WQHD",
            refresh: "144Hz",
            panel: "VA Curved"
        }
    },
    {
        id: 24,
        name: "Monitor 32 4K Professional",
        category: "monitores",
        brand: "dell",
        price: 3299.99,
        description: "Monitor profissional 32 polegadas 4K com precisão de cor 99% sRGB e USB-C",
        image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.9,
        reviews: 87,
        dateAdded: "2024-02-25",
        specs: {
            size: "32 polegadas",
            resolution: "3840x2160 4K",
            refresh: "60Hz",
            panel: "IPS 99% sRGB"
        }
    },

    // ===== CATEGORIA: PERIFERICOS =====
    // teclados, mouses, webcams, microfones
    {
        id: 4,
        name: "Teclado Mecânico RGB",
        category: "perifericos",
        brand: "corsair",
        price: 299.99,
        description: "Teclado mecânico com switches blue, RGB personalizável e teclas anti-ghosting",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.6,
        reviews: 342,
        featured: true,
        dateAdded: "2024-01-18",
        specs: {
            switches: "Mecânico Blue",
            lighting: "RGB 16.7M cores",
            connection: "USB-C",
            layout: "ABNT2"
        }
    },
    {
        id: 9,
        name: "Mouse Gamer RGB 16000 DPI",
        category: "perifericos",
        brand: "logitech",
        price: 189.99,
        description: "Mouse gamer com sensor óptico de alta precisão, 7 botões programáveis e RGB",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.3,
        reviews: 287,
        dateAdded: "2024-01-22",
        specs: {
            dpi: "16000 DPI",
            buttons: "7 programáveis",
            lighting: "RGB",
            connection: "USB com fio"
        }
    },

    {
        id: 26,
        name: "Mouse Pad Gamer XXL RGB",
        category: "perifericos",
        brand: "steelseries",
        price: 149.99,
        description: "Mouse pad gamer extra grande com iluminação RGB e superfície micro-texturizada",
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.4,
        reviews: 278,
        dateAdded: "2024-01-30",
        specs: {
            size: "900x400mm",
            thickness: "4mm",
            lighting: "RGB 12 Zonas",
            surface: "Micro-texturizada"
        }
    },
    {
        id: 27,
        name: "Microfone Gamer USB RGB",
        category: "perifericos",
        brand: "hyperx",
        price: 599.99,
        description: "Microfone condensador USB com RGB, pop filter e braço articulado",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.5,
        reviews: 134,
        badge: "new",
        dateAdded: "2024-03-12",
        specs: {
            type: "Condensador USB",
            lighting: "RGB",
            frequency: "20Hz - 20kHz",
            accessories: "Pop Filter + Braço"
        }
    },

    // ===== CATEGORIA: COMPONENTES =====
    // placas de video, processadores, memoria, armazenamento
    {
        id: 5,
        name: "Placa de Vídeo RTX 4080",
        category: "componentes",
        brand: "nvidia",
        price: 6999.99,
        description: "NVIDIA GeForce RTX 4080 16GB GDDR6X com Ray Tracing e DLSS 3.0",
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.9,
        reviews: 78,
        badge: "new",
        featured: true,
        dateAdded: "2024-03-20",
        specs: {
            memory: "16GB GDDR6X",
            cuda: "9728 CUDA Cores",
            boost: "2505 MHz",
            power: "320W TGP"
        }
    },

    {
        id: 14,
        name: "SSD NVMe 1TB PCIe 4.0",
        category: "componentes",
        brand: "samsung",
        price: 899.99,
        description: "SSD NVMe M.2 de 1TB com interface PCIe 4.0 e velocidades de até 7000 MB/s",
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.7,
        reviews: 112,
        dateAdded: "2024-02-08",
        specs: {
            capacity: "1TB",
            interface: "M.2 PCIe 4.0",
            read: "7000 MB/s",
            write: "6500 MB/s"
        }
    },
    {
        id: 28,
        name: "Processador Intel i9-13900K",
        category: "componentes",
        brand: "intel",
        price: 2899.99,
        description: "Processador Intel Core i9-13900K com 24 núcleos, 32 threads e até 5.8GHz",
        image: "https://images.unsplash.com/photo-1591405351990-4726e331f141?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.8,
        reviews: 189,
        badge: "new",
        dateAdded: "2024-03-18",
        specs: {
            cores: "24 núcleos / 32 threads",
            baseClock: "3.0 GHz",
            boostClock: "5.8 GHz",
            socket: "LGA 1700"
        }
    },
    {
        id: 29,
        name: "Placa Mãe X670E Gaming",
        category: "componentes",
        brand: "asus",
        price: 1599.99,
        description: "Placa mãe ASUS X670E com PCIe 5.0, WiFi 6E, DDR5 e RGB",
        image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.6,
        reviews: 95,
        dateAdded: "2024-02-22",
        specs: {
            socket: "AM5",
            chipset: "X670E",
            memory: "DDR5-5600",
            connectivity: "WiFi 6E + Bluetooth"
        }
    },


    // ===== CATEGORIA: AUDIO =====
    // fones de ouvido, fones, caixas de som, soundbars
    {
        id: 6,
        name: "Headset Gamer Wireless",
        category: "audio",
        brand: "hyperx",
        price: 449.99,
        oldPrice: 599.99,
        description: "Headset gamer sem fio com audio 7.1 surround, microfone destacável e até 20h de bateria",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.5,
        reviews: 187,
        badge: "sale",
        featured: true,
        dateAdded: "2024-01-16",
        specs: {
            connectivity: "2.4GHz Wireless",
            battery: "20 horas",
            drivers: "50mm",
            surround: "7.1 Virtual"
        }
    },
    {
        id: 12,
        name: "Caixa de Som Bluetooth 50W",
        category: "audio",
        brand: "jbl",
        price: 249.99,
        description: "Caixa de som portátil com Bluetooth 5.0, à prova d'água IPX7 e 12h de bateria",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.4,
        reviews: 198,
        dateAdded: "2024-02-03",
        specs: {
            power: "50W RMS",
            battery: "12 horas",
            connectivity: "Bluetooth 5.0",
            waterproof: "IPX7"
        }
    },
    {
        id: 31,
        name: "Fone Bluetooth Premium",
        category: "audio",
        brand: "sony",
        price: 899.99,
        description: "Fone de ouvido Sony com cancelamento de ruído ativo, Bluetooth 5.2 e 30h de bateria",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.8,
        reviews: 267,
        badge: "bestseller",
        dateAdded: "2024-02-18",
        specs: {
            connectivity: "Bluetooth 5.2",
            battery: "30 horas",
            anc: "Cancelamento Ativo",
            drivers: "40mm Neodímio"
        }
    },
    {
        id: 32,
        name: "Soundbar 5.1 Surround",
        category: "audio",
        brand: "lg",
        price: 1599.99,
        description: "Soundbar LG 5.1 com subwoofer sem fio, Dolby Atmos e conectividade HDMI eARC",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.6,
        reviews: 134,
        dateAdded: "2024-03-08",
        specs: {
            channels: "5.1 Surround",
            power: "520W Total",
            connectivity: "HDMI eARC + Bluetooth",
            features: "Dolby Atmos"
        }
    },

    // ===== CATEGORIA: GAMING =====
    // controles, cadeiras gamer, mesas gamer
    {
        id: 35,
        name: "Mesa Gamer RGB 140cm",
        category: "gaming",
        brand: "corsair",
        price: 1299.99,
        description: "Mesa gamer com tampo de carbono, iluminação RGB lateral e suporte para monitores",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.4,
        reviews: 89,
        dateAdded: "2024-01-26",
        specs: {
            size: "140x65cm",
            material: "Tampo Carbono",
            lighting: "RGB Lateral",
            features: "Suporte para Monitor"
        }
    },

    // ===== CATEGORIA: ACESSORIOS =====
    // carregadores, adaptadores, cabos, suportes
    {
        id: 38,
        name: "Power Bank 20000mAh",
        category: "acessorios",
        brand: "samsung",
        price: 199.99,
        description: "Power bank com 20000mAh, carregamento rápido 25W e 3 portas USB",
        image: "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.4,
        reviews: 267,
        dateAdded: "2024-02-28",
        specs: {
            capacity: "20000mAh",
            fastCharge: "25W PD",
            ports: "3x USB (2A + C)",
            features: "Display LED"
        }
    },
    {
        id: 39,
        name: "Suporte Notebook Ajustável",
        category: "acessorios",
        brand: "logitech",
        price: 159.99,
        description: "Suporte ergonômico para notebook com altura e ângulo ajustáveis, alumínio premium",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.5,
        reviews: 145,
        dateAdded: "2024-01-12",
        specs: {
            material: "Alumínio Premium",
            adjustment: "Altura e Ângulo",
            compatibility: "11-17 polegadas",
            weight: "1.2kg"
        }
    }
];

// funcoes auxiliares para trabalhar com os produtos

// pega uma "pagina" de produtos (para nao carregar todos de uma vez)
function getProducts(page = 1, limit = 12) {
    const startIndex = (page - 1) * limit; // produto inicial da pagina
    const endIndex = startIndex + limit; // produto final da pagina
    return allProducts.slice(startIndex, endIndex); // retorna apenas os produtos desta pagina
}

// retorna quantos produtos temos no total
function getTotalProducts() {
    return allProducts.length;
}

// busca produtos pelo que o usuario digitou
function searchProducts(query) {
    // se nao digitou nada, retorna todos os produtos
    if (!query || query.trim() === '') {
        return allProducts;
    }
    
    const searchTerm = query.toLowerCase(); // converte para minusculo para comparar
    // procura o termo no nome, descricao, marca ou categoria do produto
    return allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        getCategoryName(product.category).toLowerCase().includes(searchTerm)
    );
}

// ===== FUNCOES DE FILTRO =====
// estas funcoes filtram os produtos na pagina de produtos

// filtra produtos por categoria (notebooks, smartphones, etc)
function filterByCategory(category) {
    if (!category || category === '') {
        return allProducts; // se nenhuma categoria, mostra todos
    }
    return allProducts.filter(product => product.category === category);
}

// filtra produtos por faixa de preco (ex: "1000-2000" ou "5000+")
function filterByPrice(priceRange) {
    if (!priceRange || priceRange === '') {
        return allProducts; // se nenhuma faixa, mostra todos
    }
    
    // separa o range "1000-2000" em min=1000 e max=2000
    const [min, max] = priceRange.split('-').map(p => p.replace('+', ''));
    const minPrice = parseFloat(min);
    const maxPrice = max ? parseFloat(max) : Infinity; // se for "5000+", max e infinito
    
    // retorna produtos que estao dentro da faixa
    return allProducts.filter(product => 
        product.price >= minPrice && product.price <= maxPrice
    );
}

// filtra produtos por marca (Apple, Samsung, Dell, etc)
function filterByBrand(brand) {
    if (!brand || brand === '') {
        return allProducts; // se nenhuma marca, mostra todos
    }
    return allProducts.filter(product => product.brand === brand);
}

// filtra produtos por tipo/badge especial (novidades, promocoes, etc)
function filterByBadge(badge) {
    switch(badge) {
        case 'sale':
                            // produtos em promocao (tem badge de promocao ou preco antigo)
            return allProducts.filter(product => product.badge === 'sale' || product.oldPrice);
        case 'new':
            // produtos novos (badge de novidade ou adicionados recentemente)
            return allProducts.filter(product => product.badge === 'new' || 
                new Date(product.dateAdded) > new Date('2024-02-01'));
        case 'bestseller':
            // mais vendidos (muitas avaliacoes ou badge de mais vendido)
            return allProducts.filter(product => product.reviews > 200 || product.badge === 'bestseller');
        case 'rating':
            // bem avaliados (nota 4.5+ estrelas)
            return allProducts.filter(product => product.rating >= 4.5);
        case 'gaming':
            // produtos gamer (badge de gaming ou categoria gaming)
            return allProducts.filter(product => product.badge === 'gaming' || product.category === 'gaming');
        default:
            return allProducts; // filtro invalido, retorna todos
    }
}

// funcao para ordenar produtos
function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch(sortBy) {
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return sorted.sort((a, b) => b.name.localeCompare(a.name));
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        case 'newest':
            return sorted.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
        default:
            return sorted;
    }
}

// funcao para obter nome da categoria
function getCategoryName(category) {
    const categories = {
        'notebooks': 'Notebooks',
        'smartphones': 'Smartphones',
        'perifericos': 'Perifericos',
        'monitores': 'Monitores',
        'componentes': 'Componentes',
        'audio': 'Audio',
        'gaming': 'Gaming',
        'acessorios': 'Acessorios'
    };
    return categories[category] || category;
}

// funcao para obter nome da marca
function getBrandName(brand) {
    const brands = {
        'apple': 'Apple',
        'samsung': 'Samsung',
        'dell': 'Dell',
        'hp': 'HP',
        'lenovo': 'Lenovo',
        'asus': 'ASUS',
        'acer': 'Acer',
        'lg': 'LG',
        'logitech': 'Logitech',
        'corsair': 'Corsair',
        'razer': 'Razer',
        'nvidia': 'NVIDIA',
        'amd': 'AMD',
        'intel': 'Intel',
        'sony': 'Sony',
        'jbl': 'JBL',
        'hyperx': 'HyperX',
        'steelseries': 'SteelSeries'
    };
    return brands[brand] || brand.toUpperCase();
}
