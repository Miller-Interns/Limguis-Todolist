<template>
    <div class="category-card">
        <div class="category-header">
            <h3 v-if="!isEditing">{{ category.title }}</h3>
            <Field
                v-else
                v-model="editTitle"
                customClass="category-title-input"
                @enter="saveEdit" />
            <TodoItemActions
                :is-editing="isEditing"
                @start-edit="startEdit"
                @save-edit="saveEdit"
                @delete-item="deleteItem"
                @cancel-edit="cancelEdit" />
        </div>
        <div class="items">
            <todo-item
                v-for="item in sortedItems"
                :key="item.id"
                :item="item"
                :category-id="category.id" />
        </div>
        <add-item-form :category-id="category.id" />
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { TodoCategory } from "@/Types/TodoCategory";
import { useTodo } from "@/composables/useTodo";
import { useEditable } from "@/composables/useEditable";
import TodoItem from "./todo-item.vue";
import AddItemForm from "./add-item-form.vue";
import Field from "./Field.vue";
import TodoItemActions from "./TodoItemActions.vue";

interface Props {
    category: TodoCategory;
}

const props = defineProps<Props>();

const todoStore = useTodo();

const { isEditing, editTitle, startEdit, saveEdit, cancelEdit, deleteItem } =
    useEditable(
        props.category.title,
        (newTitle) => todoStore.editCategory(props.category.id, newTitle),
        () => todoStore.deleteCategory(props.category.id)
    );

const sortedItems = computed(() => {
    return [...props.category.items].sort((a, b) => a.order - b.order);
});
</script>

<style scoped>
.category-card {
    border: 1px solid #ccc;
    padding: 1rem;
    margin: 0.5rem;
    width: 100%;
}

.category-header {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    margin-bottom: 1rem;
}

.category-header h3 {
    flex: 1;
    margin: 0;
    overflow-wrap: break-word;
    word-wrap: break-word;
    white-space: normal;
    min-width: 0;
    line-height: 1.2;
}

.category-title-input {
    flex: 1;
    font-size: 1.2rem;
    font-weight: bold;
    border: 1px solid #ccc;
    padding: 0.25rem;
    box-sizing: border-box;
    overflow-wrap: break-word;
    word-wrap: break-word;
    white-space: normal;
    min-width: 0;
    line-height: 1.2;
}

.items {
    margin: 1rem 0;
}
</style>
