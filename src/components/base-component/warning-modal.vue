<template>
	<Teleport to="body">
		<div v-if="isVisible" class="modal-overlay" @click="handleOverlayClick">
			<div class="modal-content" @click.stop>
				<p class="modal-message">{{ message }}</p>
				<div class="modal-actions">
					<button @click="cancel" class="btn-cancel">Cancel</button>
					<button @click="confirm" class="btn-confirm">Confirm</button>
				</div>
			</div>
		</div>
	</Teleport>
</template>

<script setup lang="ts">
	interface Props {
		isVisible: boolean;
		message: string;
	}

	defineProps<Props>();

	const emit = defineEmits<{
		confirm: [];
		cancel: [];
	}>();

	const confirm = () => {
		emit('confirm');
	};

	const cancel = () => {
		emit('cancel');
	};

	const handleOverlayClick = () => {
		cancel();
	};
</script>

<style scoped>
	.modal-overlay {
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		background: rgba(0, 0, 0, 0.5);
		backdrop-filter: blur(5px);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 1000;
	}

	.modal-content {
		background: white;
		padding: 20px;
		border-radius: 8px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
		max-width: 400px;
		width: 90%;
		text-align: center;
	}

	.modal-message {
		margin-bottom: 20px;
		font-size: 16px;
	}

	.modal-actions {
		display: flex;
		justify-content: space-around;
	}

	.btn-cancel,
	.btn-confirm {
		padding: 10px 20px;
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-size: 14px;
	}

	.btn-cancel {
		background: #ccc;
		color: #333;
	}

	.btn-cancel:hover {
		background: #bbb;
	}

	.btn-confirm {
		background: #007bff;
		color: white;
	}

	.btn-confirm:hover {
		background: #0056b3;
	}
</style>
