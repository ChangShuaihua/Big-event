<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { Upload } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores'
import {userUpdateAvatarService} from '@/api/user'
import { ElMessage } from 'element-plus'
// 基于store的数据，初始化imgUrl初始值
const userStore = useUserStore()
const imgUrl = ref(userStore.user.user_pic)

const uploadRef = ref()

const onSelectFile = (uploadfile) => {
  // 基于FileReader 读取图片做预览
  const reader = new FileReader()
  reader.readAsDataURL(uploadfile.raw)
  reader.onload = () => {
    imgUrl.value = reader.result
    console.log( reader.result)
  }
}

const onupdateAvater = async() => {
  // 发送请求
  await userUpdateAvatarService(imgUrl.value)
  await userStore.getUser()
  ElMessage.success('更新成功')
}

</script>
<template>
  <page-container  title="用户头像">
    <el-upload
    class="avatar-uploader"
    :show-file-list="false"
    :auto-upload="false"
    ref="uploadRef"
    :on-change="onSelectFile"
    >
    <img v-if="imgUrl" :src="imgUrl" class="avatar" />
    <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
  </el-upload>

  <br>
  <el-button
  type="primary"
  @click="uploadRef.$el.querySelector('input').click()"
  :icon="Plus"
  >选择图像</el-button>
  <el-button type="success" @click="onupdateAvater" :icon="Upload">上传头像</el-button>
</page-container>
</template>


<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
