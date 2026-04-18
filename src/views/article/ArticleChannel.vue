<script setup lang="ts">
import { ref } from 'vue'
import { artGetChannelsService, aetDelChannelService, type Channel } from '@/api/article'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelEdit from './components/ChannelEdit.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const channelList = ref<Channel[]>([])
const loading = ref(false)

const getChannelList = async () => {
  loading.value = true
  const res = await artGetChannelsService()
  channelList.value = res.data.data as Channel[]
  loading.value = false
  console.log(channelList.value)
}
getChannelList()

const OnDelChannel = async (row: Channel) => {
  await ElMessageBox.confirm('你确定要删除该分类吗?', '温馨提示', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消',
  })
  await aetDelChannelService(row.id)
  ElMessage.success('删除成功')
  getChannelList()
}

const dialog = ref<InstanceType<typeof ChannelEdit>>()

const OnEditChannel = (row: Channel) => {
  dialog.value?.open(row)
}

const OnAddChannel = () => {
  dialog.value?.open({})
}

const onSuccess = () => {
  getChannelList()
}
</script>
<template>
  <page-Container title="文章分类">
    <template #extra>
      <el-button @click="OnAddChannel">
        添加分类
      </el-button>
    </template>
    <el-table
      v-loading="loading"
      :data="channelList"
      style="width: 100%;"
    >
      <el-table-column
        type="index"
        label="序号"
        width="100"
      />
      <el-table-column
        prop="cate_name"
        label="分类名称"
      />
      <el-table-column
        prop="cate_alias"
        label="分类别名"
      />
      <el-table-column
        label="操作"
        width="150"
      >
        <template #default="{row, $index}">
          <el-button
            :icon="Edit"
            circle
            plain
            type="primary"
            @click="OnEditChannel(row, $index)"
          />
          <el-button
            :icon="Delete"
            circle
            plain
            type="danger"
            @click="OnDelChannel(row, $index)"
          />
        </template>
      </el-table-column>

      <template #empty>
        <el-empty description="没有数据" />
      </template>
    </el-table>
    <channel-edit
      ref="dialog"
      @success="onSuccess"
    />
  </page-Container>
</template>

<style scoped>

</style>
