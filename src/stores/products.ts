import { defineStore } from 'pinia'
import type { Product, CreateProductPayload, UpdateProductPayload } from '@/types/product'
import { mockProducts } from '@/mocks/products'
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/services/products.service'

function toMessage(e: unknown) {
    return e instanceof Error ? e.message : String(e)
}

const USE_API = Boolean(import.meta.env.VITE_API_BASE_URL)

interface State {
    products: Product[]
    nextId: number
    loading: boolean
    error: string | null
}

export const useProductsStore = defineStore('products', {
    state: (): State => ({
        products: [],
        nextId: 1,
        loading: false,
        error: null
    }),

    getters: {
        total: (s) => s.products.length,
        byCategory: (s) => (category: string) => s.products.filter(p => p.category === category)
    },

    actions: {
        async fetchAll() {
            this.loading = true
            this.error = null
            try {
                if (USE_API) {
                    const list = await getProducts()
                    this.products = list
                    const maxId = this.products.reduce((m, p) => Math.max(m, p.id), 0)
                    this.nextId = maxId + 1
                } else {
                    // mock
                    await new Promise(r => setTimeout(r, 50))
                    this.products = [...mockProducts]
                    const maxId = this.products.reduce((m, p) => Math.max(m, p.id), 0)
                    this.nextId = maxId + 1
                }
            } catch (e) {
                this.error = toMessage(e)
            } finally {
                this.loading = false
            }
        },

        async create(payload: CreateProductPayload) {
            this.error = null
            try {
                if (USE_API) {
                    const created = await createProduct(payload)
                    this.products.push(created)
                    return created
                } else {
                    // mock
                    const created: Product = { id: this.nextId++, ...payload }
                    this.products.push(created)
                    return created
                }
            } catch (e) {
                this.error = toMessage(e)
                throw e
            }
        },

        async add(payload: CreateProductPayload) {
            return this.create(payload)
        },

        async update(patch: UpdateProductPayload) {
            this.error = null
            try {
                if (USE_API) {
                    const updated = await updateProduct(patch.id, patch)
                    const idx = this.products.findIndex(p => p.id === updated.id)
                    if (idx >= 0) this.products[idx] = updated
                    return updated
                } else {
                    const idx = this.products.findIndex(p => p.id === patch.id)
                    if (idx >= 0) {
                        this.products[idx] = { ...this.products[idx], ...patch }
                        return this.products[idx]
                    }
                    throw new Error('Produto não encontrado para update (mock)')
                }
            } catch (e) {
                this.error = toMessage(e)
                throw e
            }
        },

        async remove(id: number) {
            this.error = null
            try {
                if (USE_API) {
                    await deleteProduct(id)
                }
                this.products = this.products.filter(p => p.id !== id)
            } catch (e) {
                this.error = toMessage(e)
                throw e
            }
        }
    }
})
