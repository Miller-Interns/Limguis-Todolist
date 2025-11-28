import { ref } from "vue";

export function useEditable(
    currentTitle: string,
    saveCallback: (newTitle: string) => void,
    deleteCallback: () => void
) {
    const isEditing = ref(false);
    const editTitle = ref("");

    const startEdit = () => {
        isEditing.value = true;
        editTitle.value = currentTitle;
    };

    const saveEdit = () => {
        if (editTitle.value.trim()) {
            saveCallback(editTitle.value.trim());
        }
        isEditing.value = false;
    };

    const cancelEdit = () => {
        isEditing.value = false;
    };

    const deleteItem = () => {
        deleteCallback();
    };

    return {
        isEditing,
        editTitle,
        startEdit,
        saveEdit,
        cancelEdit,
        deleteItem,
    };
}
