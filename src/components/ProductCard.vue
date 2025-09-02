<script setup lang="ts">
import type { Product } from '@/types/product'

const props = defineProps<{ product: Product }>()
const p = props.product

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const money = (n?: number) => brl.format(n ?? 0)

const showStrike = p.originalPrice && p.originalPrice > p.price
</script>

<template>
    <article class="bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col h-full" aria-label="Produto">
        <!-- Imagem -->
        <div class="bg-gray-100">
            <!-- aspecto 4:3 como no ML -->
            <div class="relative w-full" style="padding-top: 75%;">
                <img v-if="p.image" :src="p.image" :alt="p.name" class="absolute inset-0 w-full h-full object-contain"
                    loading="lazy" />
                <div v-else class="absolute inset-0 w-full h-full flex items-center justify-center text-gray-400">
                    <i class="pi pi-image text-3xl" />
                </div>
            </div>
        </div>

        <!-- Conteúdo -->
        <div class="p-3 flex-1 flex flex-col gap-1.5">
            <!-- Título -->
            <h2 class="text-sm text-black md:text-base leading-snug font-medium clamp-2 min-h-[2.5rem]">
                {{ p.name }}
            </h2>

            <!-- Preços -->
            <div class="mt-1 flex items-baseline gap-2 text-black">
                <span v-if="showStrike" class="text-xs text-gray-400 line-through">
                    {{ money(p.originalPrice) }}
                </span>
                <span class="text-2xl font-semibold">
                    {{ money(p.price) }}
                </span>
                <span v-if="p.discountPercent" class="text-emerald-600 text-sm font-semibold">
                    {{ p.discountPercent }}% OFF
                </span>
            </div>

            <!-- Parcelamento -->
            <p v-if="p.installments" class="text-sm text-gray-600">
                {{ p.installments.count }}x {{ money(p.installments.value) }}
                <span v-if="p.installments.noInterest">sem juros</span>
            </p>

            <!-- Frete -->
            <p v-if="p.freeShipping" class="text-sm text-emerald-600 flex items-center gap-1">
                Frete grátis
                <span v-if="p.isFull" class="inline-flex items-center gap-1 ml-1">
                    <i class="pi pi-bolt text-emerald-600"></i>
                    <span class="text-emerald-700">FULL</span>
                </span>
            </p>

            <!-- Categoria (discreto) -->
            <p class="text-xs text-gray-500 mt-1">Categoria: {{ p.category }}</p>
        </div>
    </article>
</template>

<style scoped>
.clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
