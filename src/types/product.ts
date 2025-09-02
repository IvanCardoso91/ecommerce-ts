export interface Product {
    id: number
    name: string
    price: number
    category: string
    stock: number

    // campos extras só para UI (todos opcionais)
    image?: string
    originalPrice?: number
    freeShipping?: boolean
    isFull?: boolean            // exibe selo FULL
    discountPercent?: number    // ex.: 51
    installments?: { count: number; value: number; noInterest?: boolean }
}



export type CreateProductPayload = Omit<Product, 'id'>
export type UpdateProductPayload = Partial<Omit<Product, 'id'>> & { id: number }