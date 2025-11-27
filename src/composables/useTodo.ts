import { useTodoStore } from "@/stores/todo-store";

export function useTodo() {
    const store = useTodoStore();
    store.loadFromStorage();
    return store;
}
