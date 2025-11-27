import { TodoItem } from "./TodoItem";

export interface TodoCategory {
    id: string;
    title: string;
    items: TodoItem[];
    order: number;
}
