<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})
const emit = defineEmits(['update:modelValue'])
function handleInput(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <div class="col" style="padding: 0">
    <div class="input-group">
      <input
        type="text"
        class="form-control"
        placeholder="Название города"
        :value="modelValue"
        @input="handleInput"
      />
    </div>
  </div>
</template>

<style scoped></style>
