<script setup lang="ts">
import { ref, watch } from 'vue'
import Dropdown from 'primevue/dropdown'

export interface Option<T = any> {
    label: string
    value: T
}

const props = withDefaults(defineProps<{
    modelValue?: any
    id?: string
    label?: string
    placeholder?: string
    hint?: string
    error?: string
    disabled?: boolean
    options: Array<Option | Record<string, any>>
    optionLabel?: string
    optionValue?: string
}>(), {
    disabled: false,
    optionLabel: 'label',
    optionValue: 'value'
})

const emit = defineEmits<{ (e: 'update:modelValue', v: any): void }>()
const inner = ref(props.modelValue)

watch(() => props.modelValue, v => { inner.value = v })
watch(inner, v => emit('update:modelValue', v))

const id = props.id ?? `select-${Math.random().toString(36).slice(2, 9)}`
</script>


<template>
    <div class="flex flex-col gap-1">
        <label v-if="label" :for="id" class="text-sm text-gray-600">{{ label }}</label>

        <Dropdown :id="id" v-model="inner" :options="options" :optionLabel="optionLabel" :optionValue="optionValue"
            :placeholder="placeholder" :disabled="disabled" class="w-full"
            :aria-describedby="hint ? `${id}-hint` : undefined" />

        <p v-if="hint" :id="`${id}-hint`" class="text-xs text-gray-500">{{ hint }}</p>
        <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
    </div>
</template>

<style scoped>
p-select-label {
    background-color: white;
}
</style>
