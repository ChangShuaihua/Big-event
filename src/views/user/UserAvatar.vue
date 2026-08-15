<script setup lang="ts">
import { ref } from 'vue'
import { Plus, Upload } from '@element-plus/icons-vue'
import type { UploadFile, UploadInstance } from 'element-plus'
import { useUserStore } from '@/stores'
import { userUpdateAvatarService } from '@/api/user'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()
const imgUrl = ref<string | undefined>(userStore.user.user_pic)

const uploadRef = ref<UploadInstance>()

const onSelectFile = (uploadfile: UploadFile) => {
  if (!uploadfile.raw) return
  const reader = new FileReader()
  reader.readAsDataURL(uploadfile.raw)
  reader.onload = () => {
    imgUrl.value = reader.result as string
    console.log(reader.result)
  }
}

const onupdateAvater = async () => {
  if (!imgUrl.value) return
  await userUpdateAvatarService(imgUrl.value)
  await userStore.getUser()
  ElMessage.success('更新成功')
}
</script>
<template>
  <page-container title="用户头像">
    <el-upload
      ref="uploadRef"
      class="avatar-uploader"
      :show-file-list="false"
      :auto-upload="false"
      :on-change="onSelectFile"
    >
      <img
        v-if="imgUrl"
        :src="imgUrl"
        class="avatar"
      >
      <el-icon
        v-else
        class="avatar-uploader-icon"
      >
        <Plus />
      </el-icon>
    </el-upload>

    <br>
    <el-button
      type="primary"
      :icon="Plus"
      @click="(uploadRef?.$el as HTMLElement)?.querySelector('input')?.click()"
    >
      选择图像
    </el-button>
    <el-button
      type="success"
      :icon="Upload"
      @click="onupdateAvater"
    >
      上传头像
    </el-button>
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
