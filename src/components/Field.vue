<template>
    <input
        :value="modelValue"
        @input="
            $emit(
                'update:modelValue',
                ($event.target as HTMLInputElement).value
            )
        "
        @keyup.enter="$emit('enter')"
        @blur="$emit('blur')"
        :placeholder="placeholder"
        :class="['field', customClass]" />
</template>

<script setup lang="ts">
defineProps<{
    modelValue: string;
    placeholder?: string;
    customClass?: string;
}>();

defineEmits<{
    "update:modelValue": [value: string];
    enter: [];
    blur: [];
}>();
</script>

<style scoped>
.field {
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    width: 100%;
}
</style>
