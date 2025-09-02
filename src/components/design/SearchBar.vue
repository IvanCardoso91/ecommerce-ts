<script setup lang="ts">
import { ref, watch } from 'vue'
import InputText from 'primevue/inputtext'

const props = withDefaults(defineProps<{
    modelValue?: string
    placeholder?: string
    ariaLabel?: string
}>(), {
    placeholder: 'Buscar produtos...',
    ariaLabel: 'Buscar produtos'
})

const emit = defineEmits<{
    (e: 'update:modelValue', v: string): void
    (e: 'submit', v: string): void
}>()

const inner = ref(props.modelValue ?? '')
watch(() => props.modelValue, v => inner.value = v ?? '')
watch(inner, v => emit('update:modelValue', v))

function onSubmit() {
    emit('submit', inner.value.trim())
}
</script>

<template>
    <form class="w-full" @submit.prevent="onSubmit">
        <span class="p-input-icon-left w-full">
            <i class="pi pi-search" />
            <InputText v-model="inner" :placeholder="placeholder" class="w-full" :aria-label="ariaLabel" />
        </span>
    </form>
</template>
