<script setup>
import { ref, reactive } from 'vue'

import PageContainer from '@/components/pageContainer.vue'
import { useUserStore } from '@/stores'
import { userUpdateInfoService } from '@/api/user'
import { ElMessage } from 'element-plus'

const {
  user: {email, id, nickname, username},
  getUser
} = useUserStore()

// 表单数据模型
const userForm = reactive({
  id,
  username, // 模拟登录名称
  nickname,
  email
})

// 表单引用，用于调用校验方法
const formRef = ref()

// 校验规则配置
const rules = {
  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    {pattern:/^\S{2,10}/, message: '昵称长度为 2-10 个非空字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入用户邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ]
}
const submitForm =  async() => {
  // 等到待表单校验完成
  await formRef.value.validate()
  // 提交表单
  await userUpdateInfoService(userForm)
  // 通知父组件，修改成功
  getUser()
  ElMessage.success('修改成功')

}


</script>

<template>
  <page-container title="基本资料">
  <el-row>
    <el-col :span="12">
        <!-- 表单部分 -->
    <el-form :model="userForm" :rules="rules" ref="formRef" label-width="100px">
      <el-form-item label="登录名称" prop="username">
        <el-input v-model="userForm.username" disabled></el-input>
      </el-form-item>
      <el-form-item label="用户昵称" prop="nickname">
        <el-input v-model="userForm.nickname"></el-input>
      </el-form-item>
      <el-form-item label="用户邮箱" prop="email">
        <el-input v-model="userForm.email"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm()">提交修改</el-button>
      </el-form-item>
    </el-form>
    </el-col>
  </el-row>
  </page-container>
</template>
