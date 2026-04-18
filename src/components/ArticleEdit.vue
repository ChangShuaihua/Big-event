<script setup lang="ts">
import { ref } from 'vue'
import channelSelect from '@/views/article/components/ChannelSelect.vue'
import { Plus } from '@element-plus/icons-vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import {
  artPublishService,
  artGetDetailService,
  artEditService,
  type ArticleRow,
} from '@/api/article'
import { ElMessage } from 'element-plus'
import { baseURL } from '@/utils/request'
import axios from 'axios'
import type { UploadFile } from 'element-plus'

interface ArticleForm {
  id?: number
  title: string
  cate_id: string | number
  content: string
  cover_img: string | File | Blob
  state: string
}

const visibleDrawer = ref(false)

const defaultForm: ArticleForm = {
  title: '',
  cate_id: '',
  content: '',
  cover_img: '',
  state: '',
}

const formModel = ref<ArticleForm>({ ...defaultForm })

const editorRef = ref<{ setHTML: (html: string) => void } | null>(null)

const open = async (row: Partial<ArticleRow>) => {
  visibleDrawer.value = true

  if (row.id) {
    const res = await artGetDetailService(row.id)
    formModel.value = res.data.data as ArticleForm
    imgUrl.value = baseURL + String(formModel.value.cover_img ?? '')
    const file = await imageUrlToFileObject(
      imgUrl.value,
      String(formModel.value.cover_img ?? 'cover.jpg'),
    )
    if (file) formModel.value.cover_img = file
  } else {
    formModel.value = { ...defaultForm }
    imgUrl.value = ''
    editorRef.value?.setHTML('')
  }
  console.log(row)
}

async function imageUrlToFileObject(
  imageUrl: string,
  filename: string,
): Promise<File | null> {
  try {
    const response = await axios.get(imageUrl, { responseType: 'arraybuffer' })
    const contentType = String(response.headers['content-type'] ?? 'image/jpeg')
    const blob = new Blob([response.data as ArrayBuffer], {
      type: contentType,
    })
    return new File([blob], filename, { type: contentType })
  } catch (error) {
    console.error('Error converting image URL to File object:', error)
    return null
  }
}

defineExpose({ open })

const imgUrl = ref('')

const onSelectFile = (uploadFile: UploadFile) => {
  if (!uploadFile.raw) return
  console.log(uploadFile)
  imgUrl.value = URL.createObjectURL(uploadFile.raw)
  formModel.value.cover_img = uploadFile.raw
}

const emit = defineEmits<{
  success: [type: 'add' | 'edit']
}>()

const onPublish = async (state: string) => {
  formModel.value.state = state
  const fd = new FormData()
  for (const key of Object.keys(formModel.value) as (keyof ArticleForm)[]) {
    fd.append(key, formModel.value[key] as string | Blob)
  }
  if (formModel.value.id) {
    await artEditService(fd)
    ElMessage.success('修改成功')
    visibleDrawer.value = false
    emit('success', 'edit')
  } else {
    await artPublishService(fd)
    ElMessage.success('添加成功')
    visibleDrawer.value = false
    emit('success', 'add')
  }
}
</script>
<template>
  <el-drawer
    v-model="visibleDrawer"
    :title="formModel.id ? '编辑文章' : '添加文章'"
    direction="rtl"
    size="50%"
  >
    <!-- 发表文章表单 -->
    <el-form
      ref="formRef"
      :model="formModel"
      label-width="100px"
    >
      <el-form-item
        label="文章标题"
        prop="title"
      >
        <el-input
          v-model="formModel.title"
          placeholder="请输入标题"
        />
      </el-form-item>
      <el-form-item
        label="文章分类"
        prop="cate_id"
      >
        <channel-select
          v-model="formModel.cate_id"
          width="100%"
        />
      </el-form-item>
      <el-form-item
        label="文章封面"
        prop="cover_img"
      >
        <!-- 此处需要关闭 element-plus 的自动上传，
         不需要配置 action 等参数只需要做前端的本地预览图片，
         无法再提交前上传图标
         语法 URL.createObjectURL（...）创建本地预览地址,lai
        语法-->
        <el-upload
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
      </el-form-item>
      <el-form-item
        label="文章内容"
        prop="content"
      >
        <div class="editor">
          <quill-editor
            ref="editorRef"
            v-model:content="formModel.content"
            content-type="html"
            theme="snow"
          />
        </div>
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          @click="onPublish('已发布')"
        >
          发布
        </el-button>
        <el-button
          type="info"
          @click="onPublish('草稿')"
        >
          草稿
        </el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>
<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}
.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 200px;
  }
}
 </style>

