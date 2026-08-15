<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>


<template>
  <el-card class="page-container">
    <template #header>
      <div class="header">
        <span>{{ title }}</span>
        <div class="extra">
          <slot name="extra" />
        </div>
      </div>
    </template>

    <slot />
  </el-card>
</template>

<style scoped>
.page-container {
  min-height: 100%;
  box-sizing: border-box;
  .header{
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
