<script setup lang="ts">
import { ref } from 'vue'
import { formatTime } from '@/utils/format'
import { artGetDetailService, type ArticleRow } from '@/api/article'
import { baseURL } from '@/utils/request'

const Drawer = ref(false)

const formModel = ref<ArticleRow>({
  id: 0,
  title: 'nihao',
  content: '',
  cover_img: '',
  pub_date: '',
  cate_name: '',
  nickname: '',
})

const openD = async (row: ArticleRow) => {
  Drawer.value = true
  const res = await artGetDetailService(row.id)
  formModel.value = res.data.data as ArticleRow
}

defineExpose({
  openD,
})
</script>
<template>
  <el-drawer
    v-model="Drawer"
    title="文章预览"
    direction="rtl"
    size="50%"
  >
    <h1>{{ formModel.title }}</h1>
    <div>
      作者:{{ formModel.nickname }}--发布时间:{{ formatTime(formModel.pub_date) }}--文章分类：{{ formModel.cate_name }}
    </div>
    <hr>
    <img
      :src="baseURL +formModel.cover_img"
      alt=""
    >
    <div v-html="formModel.content" />
  </el-drawer>
</template>
