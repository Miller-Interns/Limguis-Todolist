<template>
    <div class="add-form">
        <Field v-model="newTitle" :placeholder="placeholder" @enter="addItem" />
        <Button :text="buttonText" variant="primary" @click="addItem" />
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Button from "./Button.vue";
import Field from "./Field.vue";

interface Props {
    placeholder: string;
    buttonText: string;
    onAdd: (title: string) => void;
}

const props = defineProps<Props>();

const newTitle = ref("");

const addItem = () => {
    if (newTitle.value.trim()) {
        props.onAdd(newTitle.value.trim());
        newTitle.value = "";
    }
};
</script>

<style scoped>
.add-form {
    display: flex;
    gap: 0.5rem;
}
</style>
