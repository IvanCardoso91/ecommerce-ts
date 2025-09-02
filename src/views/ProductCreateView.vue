<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/components/design/Button.vue'
import Input from '@/components/design/Input.vue'
import Select from '@/components/design/Select.vue'
import type { Product } from '@/types/product'
import { useProductsStore } from '@/stores/products'

const store = useProductsStore()

const categoryOptions = [
    { label: 'Vestuário', value: 'Vestuário' },
    { label: 'Calçados', value: 'Calçados' },
    { label: 'Eletrônicos', value: 'Eletrônicos' },
    { label: 'Acessórios', value: 'Acessórios' }
]

const name = ref<string>('')
const price = ref<string>('')
const category = ref<string>('Vestuário')
const stock = ref<string>('')

const created = ref<Product | null>(null)

function onSubmit() {
    const parsedPrice = parseFloat(price.value.replace(',', '.')) || 0
    const parsedStock = parseInt(stock.value) || 0

    created.value = store.add({
        name: name.value.trim(),
        price: parsedPrice,
        category: category.value,
        stock: parsedStock
    })

    // reset do mock
    name.value = ''
    price.value = ''
    stock.value = ''
    category.value = 'Vestuário'
}
</script>


<template>
    <section class="max-w-xl space-y-4">
        <h1 class="text-2xl font-semibold">Criar Produto (Mock)</h1>

        <form class="space-y-4" @submit.prevent="onSubmit">
            <Input v-model="name" label="Nome" placeholder="Ex.: Camiseta Basic" />
            <Input v-model="price" label="Preço" placeholder="Ex.: 199,90" />
            <Select v-model="category" label="Categoria" :options="categoryOptions" />
            <Input v-model="stock" label="Estoque" placeholder="Ex.: 10" />

            <Button type="submit" label="Salvar" />
        </form>

        <div v-if="created" class="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700">
            Produto criado (mock): <strong>{{ created?.name }}</strong> — ID {{ created?.id }}
        </div>
    </section>
</template>
