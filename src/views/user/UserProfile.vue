<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

import PageContainer from '@/components/pageContainer.vue'
import { useUserStore } from '@/stores'
import { userUpdateInfoService } from '@/api/user'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()

const userForm = reactive({
  id: 0,
  username: '',
  nickname: '',
  email: '',
})

watch(
  () => userStore.user,
  (u) => {
    userForm.id = u.id ?? 0
    userForm.username = u.username ?? ''
    userForm.nickname = u.nickname ?? ''
    userForm.email = u.email ?? ''
  },
  { immediate: true, deep: true },
)

const formRef = ref<FormInstance>()

const rules: FormRules = {
  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    {pattern:/^\S{2,10}/, message: '昵称长度为 2-10 个非空字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入用户邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ]
}
const submitForm = async () => {
  await formRef.value?.validate()
  await userUpdateInfoService(userForm)
  await userStore.getUser()
  ElMessage.success('修改成功')
}


</script>

<template>
  <page-container title="基本资料">
    <el-row>
      <el-col :span="12">
        <!-- 表单部分 -->
        <el-form
          ref="formRef"
          :model="userForm"
          :rules="rules"
          label-width="100px"
        >
          <el-form-item
            label="登录名称"
            prop="username"
          >
            <el-input
              v-model="userForm.username"
              disabled
            />
          </el-form-item>
          <el-form-item
            label="用户昵称"
            prop="nickname"
          >
            <el-input v-model="userForm.nickname" />
          </el-form-item>
          <el-form-item
            label="用户邮箱"
            prop="email"
          >
            <el-input v-model="userForm.email" />
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              @click="submitForm()"
            >
              提交修改
            </el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </page-container>
</template>
