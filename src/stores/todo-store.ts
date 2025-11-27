import { defineStore } from "pinia";
import { TodoCategory } from "@/Types/TodoCategory";
import { TodoItem } from "@/Types/TodoItem";

const STORAGE_KEY = "TODO_DATA";

export const useTodoStore = defineStore("todo", {
    state: () => ({
        categories: [] as TodoCategory[],
    }),
    getters: {
        getCategoryById: (state) => (id: string) =>
            state.categories.find((cat) => cat.id === id),
    },
    actions: {
        loadFromStorage() {
            const data = localStorage.getItem(STORAGE_KEY);
            if (data) {
                this.categories = JSON.parse(data);
            }
        },
        saveToStorage() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.categories));
        },
        addCategory(title: string) {
            const newCategory: TodoCategory = {
                id: Date.now().toString(),
                title,
                items: [],
                order: this.categories.length,
            };
            if (!this.categories.some((cat) => cat.title === title)) {
                this.categories.push(newCategory);
                this.saveToStorage();
            }
        },
        deleteCategory(id: string) {
            this.categories = this.categories.filter((cat) => cat.id !== id);
            this.saveToStorage();
        },
        editCategory(id: string, newTitle: string) {
            const category = this.getCategoryById(id);
            if (
                category &&
                !this.categories.some(
                    (cat) => cat.id !== id && cat.title === newTitle
                )
            ) {
                category.title = newTitle;
                this.saveToStorage();
            }
        },
        addItem(categoryId: string, title: string) {
            const category = this.getCategoryById(categoryId);
            if (
                category &&
                !category.items.some((item) => item.title === title)
            ) {
                const newItem: TodoItem = {
                    id: Date.now().toString(),
                    title,
                    done: false,
                    order: category.items.length,
                };
                category.items.push(newItem);
                this.saveToStorage();
            }
        },
        editItem(categoryId: string, itemId: string, newTitle: string) {
            const category = this.getCategoryById(categoryId);
            if (category) {
                const item = category.items.find((i) => i.id === itemId);
                if (
                    item &&
                    !category.items.some(
                        (i) => i.id !== itemId && i.title === newTitle
                    )
                ) {
                    item.title = newTitle;
                    this.saveToStorage();
                }
            }
        },
        deleteItem(categoryId: string, itemId: string) {
            const category = this.getCategoryById(categoryId);
            if (category) {
                category.items = category.items.filter((i) => i.id !== itemId);
                this.saveToStorage();
            }
        },
        toggleDone(categoryId: string, itemId: string) {
            const category = this.getCategoryById(categoryId);
            if (category) {
                const item = category.items.find((i) => i.id === itemId);
                if (item) {
                    item.done = !item.done;
                    this.saveToStorage();
                }
            }
        },
    },
});
