<template>
    <button
        :class="['button', variant ? `button--${variant}` : '', customClass]"
        @click="$emit('click')">
        <img v-if="iconSrc" :src="iconSrc" alt="icon" class="button__icon" />
        <span v-if="text" class="button__text">{{ text }}</span>
    </button>
</template>

<script setup lang="ts">
defineProps<{
    text?: string | null;
    iconSrc?: string | null;
    variant?: string;
    customClass?: string;
}>();

defineEmits<{
    click: [];
}>();
</script>

<style scoped>
.button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
    border: none;
    border-radius: 4px;
    transition: background-color 0.3s;
}

.button--primary {
    background-color: #007bff;
    color: white;
}

.button--primary:hover {
    background-color: #0056b3;
}

.button--secondary {
    background-color: #6c757d;
    color: white;
}

.button--secondary:hover {
    background-color: #545b62;
}

.button__icon {
    width: 20px;
    height: 20px;
    margin-right: 8px;
}
</style>
