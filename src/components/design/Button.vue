<script setup lang="ts">
import Button from 'primevue/button'

defineProps<{
    label?: string
    icon?: string
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    loading?: boolean
    severity?: 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'help' | 'danger' | null
    text?: boolean
    outlined?: boolean
    rounded?: boolean
}>()

defineEmits<{ (e: 'click', ev: MouseEvent): void }>()
</script>


<template>
    <Button :label="label" :icon="icon" :type="type" :disabled="disabled || loading" :loading="loading"
        :severity="severity" :text="text" :outlined="outlined" :rounded="rounded" class="px-4 py-2 rounded-lg shadow-sm"
        @click="$emit('click', $event)">
        <slot />
    </Button>
</template>
