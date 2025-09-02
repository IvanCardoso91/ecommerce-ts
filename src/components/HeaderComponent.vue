<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

// seus componentes da pasta design
import Input from '@/components/design/Input.vue'
import Button from '@/components/design/Button.vue'

const props = withDefaults(defineProps<{
    modelValue?: string
    categories?: string[]
    activeCategory?: string  // fallback (se não usar querystring)
    placeholder?: string
}>(), {
    modelValue: '',
    categories: () => ['Tudo', 'Moda', 'Beleza', 'Celulares', 'Lar', 'Computação'],
    activeCategory: 'Tudo',
    placeholder: 'Buscar produtos, marcas e muito mais...'
})

const emit = defineEmits<{
    (e: 'update:modelValue', v: string): void
    (e: 'search', v: string): void
    (e: 'select-category', v: string): void
}>()

const router = useRouter()
const route = useRoute()

const q = ref(props.modelValue)
watch(() => props.modelValue, v => (q.value = v ?? ''))
watch(q, v => emit('update:modelValue', v))

// util: slug para usar em ?cat=
const slugify = (s: string) =>
    s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/\s+/g, '-')

// categoria atual vinda da URL (?cat=) — se não houver, usa o fallback da prop
const currentCatSlug = computed(() => {
    const c = route.query.cat
    return typeof c === 'string' ? c : slugify(props.activeCategory)
})

// rota alvo ao clicar na categoria
function toCategory(cat: string) {
    const slug = cat.toLowerCase() === 'tudo' ? undefined : slugify(cat)
    return { path: '/products', query: { q: q.value || undefined, cat: slug } }
}

// classe “ativa” com base na URL
function isActive(cat: string) {
    if (cat.toLowerCase() === 'tudo') {
        return !route.query.cat || route.query.cat === 'tudo'
    }
    return currentCatSlug.value === slugify(cat)
}

function onSubmit() {
    const term = (q.value ?? '').trim()
    emit('search', term)
    router.push({ path: '/products', query: { q: term || undefined, cat: route.query.cat as string | undefined } })
}
</script>

<template>
    <header class="bg-[#ffe600] text-gray-900 border-b">
        <div class="container mx-auto px-4">
            <!-- Linha 1: logo + busca + ações -->
            <div class="flex items-center gap-3 py-3">
                <!-- Logo -->
                <RouterLink to="/" class="shrink-0 text-xl font-semibold tracking-tight">-logo-</RouterLink>

                <!-- Busca -->
                <form class="relative flex-1" @submit.prevent="onSubmit">
                    <i class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2"></i>
                    <Input v-model="q" :placeholder="placeholder" class="w-full pl-10 pr-3 py-3 rounded-md" />
                </form>

                <!-- Ações (direita) -->
                <nav class="hidden md:flex items-center gap-4 text-sm">
                    <RouterLink to="/account" class="hover:underline">Entre</RouterLink>
                    <RouterLink to="/purchases" class="hover:underline">Compras</RouterLink>
                    <RouterLink to="/cart" class="relative">
                        <Button text rounded aria-label="Carrinho">
                            <i class="pi pi-shopping-cart" />
                        </Button>
                    </RouterLink>
                </nav>
            </div>

            <!-- Linha 2: categorias (via router) -->
            <nav class="flex gap-4 overflow-x-auto pb-3 text-sm">
                <RouterLink v-for="c in categories" :key="c" :to="toCategory(c)"
                    class="shrink-0 pb-2 border-b-2 transition-colors" :class="isActive(c)
                        ? 'border-gray-900 font-medium'
                        : 'border-transparent text-gray-800/80 hover:text-gray-900'" @click.native="emit('select-category', c)">
                    {{ c }}
                </RouterLink>
            </nav>
        </div>
    </header>
</template>
