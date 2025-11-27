<template>
    <div class="todo-item">
        <input type="checkbox" :checked="item.done" @change="toggleDone" />
        <span v-if="!isEditing" class="title" :class="{ done: item.done }">{{
            item.title
        }}</span>
        <Field
            v-else
            v-model="editTitle"
            customClass="title"
            @enter="saveEdit"
            @blur="" />
        <TodoItemActions
            :is-editing="isEditing"
            @start-edit="startEdit"
            @save-edit="saveEdit"
            @delete-item="deleteItem"
            @cancel-edit="cancelEdit" />
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { TodoItem } from "@/Types/TodoItem";
import { useTodo } from "@/composables/useTodo";
import Field from "./Field.vue";
import TodoItemActions from "./TodoItemActions.vue";

interface Props {
    item: TodoItem;
    categoryId: string;
}

const props = defineProps<Props>();

const todoStore = useTodo();

const isEditing = ref(false);
const editTitle = ref("");

const startEdit = () => {
    isEditing.value = true;
    editTitle.value = props.item.title;
};

const saveEdit = () => {
    if (editTitle.value.trim()) {
        todoStore.editItem(
            props.categoryId,
            props.item.id,
            editTitle.value.trim()
        );
    }
    isEditing.value = false;
};

const cancelEdit = () => {
    isEditing.value = false;
};

const toggleDone = () => {
    todoStore.toggleDone(props.categoryId, props.item.id);
};

const deleteItem = () => {
    todoStore.deleteItem(props.categoryId, props.item.id);
};
</script>

<style scoped>
.todo-item {
    display: flex;
    align-items: flex-start;
    margin: 0.5rem 0;
}

input[type="checkbox"] {
    width: 1.2em;
    height: 1.2em;
    margin-right: 0.5rem;
    margin-top: 5px;
}

.title {
    flex: 1;
    overflow-wrap: break-word;
    word-wrap: break-word;
    white-space: normal;
    min-width: 0;
}

.done {
    text-decoration: line-through;
}
</style>
