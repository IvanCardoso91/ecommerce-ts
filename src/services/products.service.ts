import { api } from './http'
import type { Product, CreateProductPayload, UpdateProductPayload } from '@/types/product'

export async function getProducts(): Promise<Product[]> {
    const { data } = await api.get<Product[]>('/products')
    return data
}

export async function createProduct(payload: CreateProductPayload): Promise<Product> {
    const { data } = await api.post<Product>('/products', payload)
    return data
}

export async function updateProduct(id: number, patch: UpdateProductPayload): Promise<Product> {
    const { data } = await api.put<Product>(`/products/${id}`, patch)
    return data
}

export async function deleteProduct(id: number): Promise<void> {
    await api.delete(`/products/${id}`)
}
