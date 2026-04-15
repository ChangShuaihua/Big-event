<script setup>
import { Delete,Edit } from '@element-plus/icons-vue';
import{ ref } from 'vue'
import ChannelSelect from './components/ChannelSelect.vue'
import { artGetListService } from '@/api/article'
import { formatTime } from '@/utils/format'
import ArticleEdit from '@/components/ArticleEdit.vue';
import ArticleDetial from '@/components/ArticleDetial.vue';
import { artDeleteService } from '@/api/article'  // 添加 artDeleteService
import { ElMessage,ElMessageBox } from 'element-plus'
const loading = ref(false) //loading状态
const total  = ref(0) //总条数
const articleList = ref([])

const params = ref({
  pagenum: 1,
  pagesize:5,
  cate_id:'',
  state:''
})
// 基于params 参数 获取文章列表
const getArticleList = async() => {
  loading.value = true
  const res = await artGetListService(params.value)
  articleList.value = res.data.data
    // console.log(res.data.data);
  total.value = res.data.total
  loading.value = false
}
getArticleList()
//  定义请求数据参数对象
const articleEditRef = ref()
// 编辑逻辑
const onEditArticle = (row)=> {
  articleEditRef.value.open(row)
  console.log(row);
}
// 文章预览
const articleDetialRef = ref()
const onarticleDetial = (row) => {
  articleDetialRef.value.openD(row)

}
// 删除
const onDeletArticle = async(row) => {
  try {
    // 二次确认
    await ElMessageBox.confirm(
      `确认删除文章《${row.title}》吗？`,
      '温馨提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    // 调用删除接口
    await artDeleteService(row.id)

    ElMessage.success('删除成功')

    // 刷新列表
    getArticleList()
  } catch (error) {
    // 用户取消删除时不显示错误
    if (error !== 'cancel' && error !== 'closed') {
      ElMessage.error('删除失败')
    }
  }
}

// 添加逻辑
const onAddArticle = () => {
  articleEditRef.value.open({})
}

const onSizeChange  = (size) =>{
  // console.log('当前每页条数',size);
  // 只要每页条数变化了，那么原本正在访问的当前页意义不大了，数据已经不在原来那一页
  // 重新渲染第一页即可
  params.value.pagenum = 1
  params.value.pagesize= size
   getArticleList()
}
const onCurrentChange = (page) => {
  // console.log('页码变化啦',page);
  params.value.pagenum = page
  // 基于最新的当前页，渲染数据
  getArticleList()
}
// 搜索的逻辑，按照最新的条件，重新搜索，从第一页搜索
const onSearch = () => {
  params.value.pagenum = 1
  getArticleList()
  console.log(articleList);

}

const onReset = () => {
 params.value.pagenum = 1
 params.value.cate_id = ''
 params.value.state=''
  getArticleList()
}

// 添加 成功的回调
const onSuccess  = (type) => {
  if (type ==='add'){
    const lastPage = Math.ceil((total.value + 1)/ params.value.pagesize)
    params.value.pagenum = lastPage

  }
  getArticleList()
}



</script>
<template>
<page-Container title="文章管理">

  <template #extra>
    <el-button type="primary" @click="onAddArticle">添加文章</el-button>
  </template>
<!-- 表单区域 -->
<el-form inline>
  <el-form-item label="文章分类:" style="width:280px">
    <!-- Vue2 => v-model :value 和@input 简写
    Vue3 => v-model :modelValue 和@update:modelValue -->
<channel-select v-model="params.cate_id"></channel-select>
  </el-form-item>
    <el-form-item label="发布状态:" style="width:280px">
    <el-select v-model = params.state>
      <el-option label="已发布" value="已发布"></el-option>
      <el-option label="草稿" value="草稿"></el-option>
    </el-select>
  </el-form-item>
  <el-form-item>
    <el-button type="primary" @click="onSearch">搜索</el-button>
    <el-button @click="onReset">重置</el-button>
  </el-form-item>

</el-form>

<!-- 表格区域 -->
<el-table :data="articleList" v-loading="loading">
  <el-table-column label="文章标题" prop="title">
    <template #default="{row}">
      <el-link type="primary" @click="onarticleDetial(row)"   underline="never">{{ row.title }}</el-link>
    </template>
  </el-table-column>
  <el-table-column label="分类" prop="cate_name"></el-table-column>
  <el-table-column label="发表时间" prop="pub_date">
    <template #default="{row}">
      {{ formatTime(row.pub_date) }}
    </template>
  </el-table-column>
  <el-table-column label="状态" prop="state"></el-table-column>
  <el-table-column label="操作">
    <template #default="{row}">
      <el-button circle plain type="primary" :icon="Edit" @click="onEditArticle(row)"></el-button>
      <el-button circle plain type="danger" :icon="Delete" @click="onDeletArticle(row)"></el-button>
    </template>
  </el-table-column>
</el-table>


<!-- 分页 -->

<el-pagination
      v-model:current-page="params.pagenum"
      v-model:page-size="params.pagesize"
      :page-sizes="[2, 3, 5, 10]"
      :background="true"
      layout="jumper,total, sizes, prev, pager, next "
      :total="total"
      @size-change="onSizeChange"
      @current-change="onCurrentChange"
      style="margin-top: 20px; justify-content:end;"
    />

    <!-- 抽屉 -->
<article-edit ref="articleEditRef" @success="onSuccess"></article-edit>
<article-detial ref="articleDetialRef"></article-detial>



</page-Container>
</template>
<style scoped>

</style>

