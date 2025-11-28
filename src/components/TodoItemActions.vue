<template>
    <Button
        variant="icon"
        @click="isEditing ? $emit('save-edit') : $emit('start-edit')">
        <template #icon>
            <Pencil v-if="!isEditing" :size="16" color="blue" />
            <Save v-else :size="16" color="green" />
        </template>
    </Button>
    <Button
        variant="icon"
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

defineProps<{
    isEditing: boolean;
}>();

defineEmits<{
    "start-edit": [];
    "save-edit": [];
    "delete-item": [];
    "cancel-edit": [];
}>();
</script>

<style scoped></style>
