import type { Product } from '@/types/product'

export const mockProducts: Product[] = [
    {
        id: 1,
        name: 'Skate Simulador de Surf Kronik Floral',
        price: 558.89,
        category: 'Esportes',
        stock: 42,
        freeShipping: true,
        isFull: true,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400',
        installments: { count: 11, value: 50.81, noInterest: true }
    },
    {
        id: 2,
        name: 'Skate Longboard Carver Cruiser Mormaii Truck',
        price: 499.99,
        category: 'Esportes',
        stock: 12,
        freeShipping: true,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400',
        installments: { count: 12, value: 48.27, noInterest: true }
    },
    {
        id: 3,
        name: 'Skate Simulador do Surf US Sistema Bucha Carver CX',
        price: 421.40,
        originalPrice: 860,
        discountPercent: 51,
        category: 'Esportes',
        stock: 5,
        freeShipping: true,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400',
        installments: { count: 8, value: 52.68, noInterest: true }
    },
    {
        id: 4,
        name: 'Garfo Bicicleta Antiga Aro 28 Modelo Raleigh Preto',
        price: 110,
        category: 'Ciclismo',
        stock: 8,
        freeShipping: false,
        image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=400'
    },

    // --- novos ---
    {
        id: 5,
        name: 'Tênis de Corrida Pro Runner',
        price: 329.90,
        category: 'Calçados',
        stock: 25,
        freeShipping: true,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400',
        installments: { count: 10, value: 32.99, noInterest: true }
    },
    {
        id: 6,
        name: 'Camiseta Dry Fit Masculina',
        price: 79.90,
        originalPrice: 99.90,
        discountPercent: 20,
        category: 'Vestuário',
        stock: 60,
        freeShipping: false,
        image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=400',
        installments: { count: 4, value: 19.98, noInterest: true }
    },
    {
        id: 7,
        name: 'Fone Bluetooth com Cancelamento de Ruído',
        price: 649.90,
        originalPrice: 899.90,
        discountPercent: 28,
        category: 'Eletrônicos',
        stock: 14,
        freeShipping: true,
        isFull: true,
        image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=400',
        installments: { count: 12, value: 54.16, noInterest: true }
    },
    {
        id: 8,
        name: 'Smartwatch Series Fit GPS 44mm',
        price: 1199.00,
        category: 'Eletrônicos',
        stock: 6,
        freeShipping: true,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400',
        installments: { count: 12, value: 99.92, noInterest: true }
    },
    {
        id: 9,
        name: 'Mochila Urbana Antifurto 20L',
        price: 189.90,
        originalPrice: 229.90,
        discountPercent: 17,
        category: 'Acessórios',
        stock: 22,
        freeShipping: false,
        image: 'https://images.unsplash.com/photo-1514477917009-389c76a86b68?q=80&w=400',
        installments: { count: 8, value: 23.74, noInterest: true }
    },
    {
        id: 10,
        name: 'Bicicleta Urbana Aro 29 21v',
        price: 1799.00,
        originalPrice: 2299.00,
        discountPercent: 22,
        category: 'Ciclismo',
        stock: 3,
        freeShipping: true,
        image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=400',
        installments: { count: 12, value: 149.92, noInterest: true }
    }
]
