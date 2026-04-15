<script setup>
import {ref} from 'vue'
import { artGetChannelsService } from  '../../api/article'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelEdit from './components/ChannelEdit.vue'
import {aetDelChannelService} from '@/api/article'
import { ElMessage ,ElMessageBox } from 'element-plus'
const channelList = ref([])

 const loading = ref(false)

const getChannelList = async() =>{
  loading.value= true
  const res = await artGetChannelsService()
  channelList.value = res.data.data
  loading.value= false
  console.log(channelList.value)

}
getChannelList()

 const OnDelChannel = async(row) => {
  await ElMessageBox.confirm('你确定要删除该分类吗?','温馨提示',{
    type:'warning',
    confirmButtonText:'确认',
    cancelButtonText:'取消'
  })
    await aetDelChannelService(row.id)
    ElMessage.success('删除成功')
    getChannelList()

  }

const dialog= ref()

 const OnEditChannel = (row) => {
  dialog.value.open(row)
 }
const OnAddChannel = () =>{
  dialog.value.open({})
}
const onSuccess = ()=> {
  getChannelList()
}
</script>
<template>
<page-Container title="文章分类">

  <template #extra>
    <el-button @click="OnAddChannel">添加分类</el-button>
  </template>
<el-table v-loading="loading" :data="channelList" style="width: 100%;">
  <el-table-column type="index" label="序号" width="100"></el-table-column>
  <el-table-column prop="cate_name" label="分类名称"></el-table-column>
  <el-table-column prop="cate_alias" label="分类别名"></el-table-column>
  <el-table-column label="操作" width="150">
    <template #default="{row, $index}">
      <el-button
       :icon="Edit"
       @click="OnEditChannel(row, $index)"
       circle
       plain
       type="primary"
       >
      </el-button>
      <el-button
      :icon="Delete"
      @click="OnDelChannel(row, $index)"
      circle
      plain
      type="danger"
      >
    </el-button>
    </template>
  </el-table-column>

  <template #empty>
    <el-empty description="没有数据"></el-empty>
  </template>

</el-table>
<channel-edit ref="dialog" @success="onSuccess"></channel-edit>

</page-Container>
</template>

<style scoped>

</style>
