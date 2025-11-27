<template>
    <AddForm
        placeholder="Add new task"
        button-text="Add"
        :on-add="(title) => todoStore.addItem(categoryId, title)" />
</template>

<script setup lang="ts">
import { useTodo } from "@/composables/useTodo";
import AddForm from "./AddForm.vue";

interface Props {
    categoryId: string;
}

defineProps<Props>();

const todoStore = useTodo();
</script>
