<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '@/stores/products'

// design
import Select from '@/components/design/Select.vue'
import ProductCard from '@/components/ProductCard.vue'

const store = useProductsStore()
const { products } = storeToRefs(store)
const loading = ref(true)

const route = useRoute()
const router = useRouter()
const q = ref<string>((route.query.q as string) ?? '')

// mantém ?q= sincronizado ao digitar (se usar um input local futuramente)
watch(q, (v) => {
    if ((route.query.q as string) !== v) {
        router.replace({ query: { ...route.query, q: v || undefined } })
    }
})

// ordenação (apenas exemplo: relevância/menor/maior preço)
const sort = ref<'relevance' | 'priceAsc' | 'priceDesc'>('relevance')
const sortOptions = [
    { label: 'Mais relevantes', value: 'relevance' },
    { label: 'Menor preço', value: 'priceAsc' },
    { label: 'Maior preço', value: 'priceDesc' }
]

onMounted(async () => {
    await store.fetchAll()
    loading.value = false
})

const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

const filtered = computed(() => {
    let list = products.value
    if (q.value) {
        const term = norm(q.value)
        list = list.filter(p => norm(p.name).includes(term) || norm(p.category).includes(term))
    }
    switch (sort.value) {
        case 'priceAsc': return [...list].sort((a, b) => a.price - b.price)
        case 'priceDesc': return [...list].sort((a, b) => b.price - a.price)
        default: return list // relevância (mock)
    }
})
</script>

<template>
    <section class="space-y-4">
        <!-- top controls: título à esquerda, ordenar à direita -->
        <div class="flex items-center justify-between">
            <h1 class="text-xl md:text-2xl font-semibold">Resultados</h1>

            <!-- <div class="flex items-center gap-2 text-sm">
                <span class="text-gray-600">Ordenar por</span>
                <Select tone="white" v-model="sort" :options="sortOptions" optionLabel="label" optionValue="value" />
            </div> -->
        </div>

        <!-- loading -->
        <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div v-for="i in 6" :key="i" class="bg-white rounded-2xl border overflow-hidden">
                <div class="bg-gray-100" style="padding-top: 75%;"></div>
                <div class="p-3 space-y-2">
                    <div class="h-4 bg-gray-100 rounded"></div>
                    <div class="h-6 bg-gray-100 rounded w-1/2"></div>
                    <div class="h-4 bg-gray-100 rounded w-2/3"></div>
                </div>
            </div>
        </div>

        <!-- vazio -->
        <div v-else-if="filtered.length === 0" class="p-6 text-center text-gray-500 bg-white rounded-2xl border">
            Nenhum produto encontrado para <span class="font-semibold">"{{ q }}"</span>.
        </div>

        <!-- grade de cards (estilo ML) -->
        <ul v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <li v-for="p in filtered" :key="p.id" class="h-full">
                <ProductCard :product="p" />
            </li>
        </ul>
    </section>
</template>
