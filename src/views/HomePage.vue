<template>
    <div class="container">
        <h1>Justine Rose D. Limguis</h1>
        <p>Exercise started on: November 26, 2024</p>
        <Button @click="goToApp" variant="primary">
            <template #icon>Go to App&nbsp;<ArrowRight :size="14" /></template>
        </Button>

        
    <Button
        variant="icon"
        customClass="delete-btn"
        @click="$emit('delete-item')">
        <template #icon><Trash2 :size="16" color="red" /></template>
    </Button>
    </div>
</template>

<script setup lang="ts">
import router from "@/router/index";
import Button from "../components/Button.vue";

import { ArrowRight } from "lucide-vue-next";

const goToApp = () => {
    router.push("/todo-list");
};
</script>

<style scoped>
.container {
    width: 100%;
    height: 100vh;
    overflow-y: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

h1,
p {
    margin: 0;
    padding: 0;
}

button {
    margin-top: 20px;
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
}
</style>
