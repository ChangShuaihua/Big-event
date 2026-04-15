<script setup>
import { ref } from 'vue'
import { formatTime } from '../utils/format'
import { artGetDetailService } from '../api/article'
import { baseURL } from '../utils/request'
const Drawer = ref(false)
// 默认数据：
const formModel = ref ({
  title: "nihao",
  content: "",
  cover_img: "",
  pub_date: "",
  cate_name: "",
  nickname: "",
})
const openD = async(row) => {
  Drawer.value = true
const res = await artGetDetailService(row.id)
formModel.value = res.data.data
}
defineExpose({
  openD
})
</script>
<template>
  <el-drawer
    title="文章预览"
    direction="rtl"
    size="50%"
    v-model="Drawer"
  >
  <h1>{{formModel.title }}</h1>
  <div>
    作者:{{ formModel.nickname }}--发布时间:{{ formatTime(formModel.pub_date)}}--文章分类：{{formModel.cate_name  }}
  </div>
  <hr>
  <img :src="baseURL +formModel.cover_img" alt="">
  <div v-html="formModel.content">
  </div>
  </el-drawer>
</template>
