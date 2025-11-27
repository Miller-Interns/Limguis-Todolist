<template>
    <Button
        v-if="!isEditing"
        variant="icon"
        customClass="edit-btn"
        @click="$emit('start-edit')">
        <template #icon><Pencil :size="16" color="blue" /></template>
    </Button>
    <Button
        v-else
        variant="icon"
        customClass="save-btn"
        @click="$emit('save-edit')">
        <template #icon><Save :size="16" color="green" /></template>
    </Button>
    <Button
        variant="icon"
        customClass="delete-btn"
        @click="isEditing ? $emit('cancel-edit') : $emit('delete-item')">
        <template #icon>
            <Trash2 v-if="!isEditing" :size="16" color="red" />
            <X v-else :size="16" color="gray" />
        </template>
    </Button>
</template>

<script setup lang="ts">
import { Pencil, Trash2, Save, X } from "lucide-vue-next";
import Button from "./Button.vue";

interface Props {
    isEditing: boolean;
}

defineProps<Props>();

defineEmits<{
    "start-edit": [];
    "save-edit": [];
    "delete-item": [];
    "cancel-edit": [];
}>();
</script>

<style scoped></style>
