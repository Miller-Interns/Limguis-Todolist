<template>
    <div class="todo-board">
        <PageTitle>TODO LIST</PageTitle>
        <div class="categories-list">
            <todo-category-card
                v-for="category in sortedCategories"
                :key="category.id"
                :category="category" />
        </div>
        <add-category-form />
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useTodo } from "@/composables/useTodo";
import TodoCategoryCard from "@/components/todo-category-card.vue";
import AddCategoryForm from "@/components/add-category-form.vue";
import PageTitle from "@/components/PageTitle.vue";

const todoStore = useTodo();

const sortedCategories = computed(() => {
    return [...todoStore.categories].sort((a, b) => a.order - b.order);
});
</script>

<style scoped>
.todo-board {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    min-height: 100vh;
    align-items: center;
    width: 700px;
}

.categories-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin: 2rem 0;
}

@media (max-width: 768px) {
    .todo-board {
        padding: 1rem;
    }

    .categories-list {
        gap: 1rem;
    }
}

@media (max-width: 480px) {
    .todo-board {
        padding: 0.5rem;
    }
}
</style>
