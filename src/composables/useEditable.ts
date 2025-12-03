import { ref, type Ref } from 'vue';

export function useEditable(
	currentTitle: Ref<string>,
	saveCallback: (newTitle: string) => void,
	deleteCallback: () => void
) {
	const isEditing = ref(false);
	const editTitle = ref('');

	const startEdit = () => {
		isEditing.value = true;
		editTitle.value = currentTitle.value;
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
