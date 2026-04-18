<script setup lang="ts">
import { artGetChannelsService, type Channel } from '@/api/article'
import { ref } from 'vue'

defineProps<{
  modelValue?: string | number
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const channelList = ref<Channel[]>([])
const getChannelList = async() => {
  const res = await artGetChannelsService()
  channelList.value = res.data.data
  // console.log(channelList.value);

}
getChannelList()
</script>
<template>
  <el-select
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <!-- label 是展示给给用户看的, value是最终提交给后台 -->
    <el-option
      v-for="channel in channelList"
      :key="channel.id"
      :label="channel.cate_name"
      :value="channel.id"
    />
  </el-select>
</template>
