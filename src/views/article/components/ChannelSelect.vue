<script setup>
import { artGetChannelsService } from '@/api/article'
import { ref } from 'vue'

defineProps({
  modelValue : {
    type:[Number,String]
  }
})

const emit = defineEmits(['update:modelValue'])

const channelList = ref([])
const getChannelList = async() => {
  const res = await artGetChannelsService()
  channelList.value = res.data.data
  // console.log(channelList.value);

}
getChannelList()
</script>
<template>
      <el-select :modelValue="modelValue"
      @update:modelValue="emit('update:modelValue', $event)"
      >
      <!-- label 是展示给给用户看的, value是最终提交给后台 -->
      <el-option
      v-for="channel in channelList"
      :key="channel.id"
      :label="channel.cate_name"
      :value="channel.id">
    </el-option>
    </el-select>
</template>
