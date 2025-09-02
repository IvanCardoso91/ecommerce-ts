<script setup lang="ts">
import { ref, watch } from 'vue'
import InputText from 'primevue/inputtext'

const props = withDefaults(defineProps<{
    modelValue?: string | number
    id?: string
    label?: string
    placeholder?: string
    hint?: string
    error?: string
    type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number'
    disabled?: boolean
    invalid?: boolean
}>(), {
    type: 'text',
    disabled: false,
    invalid: false
})

const emit = defineEmits<{ (e: 'update:modelValue', v: string | number | undefined): void }>()
const inner = ref(props.modelValue as any)

watch(() => props.modelValue, v => { inner.value = v as any })
watch(inner, v => emit('update:modelValue', v))

const id = props.id ?? `input-${Math.random().toString(36).slice(2, 9)}`
</script>


<template>
    <div class="flex flex-col gap-1">
        <label v-if="label" :for="id" class="text-sm text-gray-600">{{ label }}</label>

        <InputText :id="id" v-model="inner" :type="type" :placeholder="placeholder" :disabled="disabled" class="w-full"
            :aria-describedby="hint ? `${id}-hint` : undefined" :aria-invalid="invalid || undefined" />

        <p v-if="hint" :id="`${id}-hint`" class="text-xs text-gray-500">{{ hint }}</p>
        <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
    </div>
</template>

<style scoped>
input {
    background-color: white;
}
</style>
