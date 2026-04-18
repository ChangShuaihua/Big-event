<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import PageContainer from '@/components/pageContainer.vue'
import { userUpdatePasswordService } from '@/api/user'
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'

const pwdForm = ref({
  old_pwd: '',
  new_pwd: '',
  re_pwd: '',
})

const formRef = ref<FormInstance>()

const rules: FormRules = {
  old_pwd: [
    { required: true, message: '原密码不能为空', trigger: 'blur' },
    { min: 6, max: 15, message: '密码长度为 6-15 位', trigger: 'blur' }
  ],
  new_pwd: [
    { required: true, message: '新密码不能为空', trigger: 'blur' },
    { min: 6, max: 15, message: '密码长度为 6-15 位', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        if (value === pwdForm.value.old_pwd) {
          callback(new Error('新密码不能与原密码相同'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  re_pwd: [
    { required: true, message: '确认密码不能为空', trigger: 'blur' },
    { min: 6, max: 15, message: '密码长度为 6-15 位', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        if (value !== pwdForm.value.new_pwd) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}
const userStore = useUserStore()
// 修改密码
const router = useRouter()

const submitForm = async () => {
  await formRef.value?.validate()
 await userUpdatePasswordService(pwdForm.value)
 ElMessage.success('修改密码成功')
 // 密码修改成功后退出，重新登陆
// 1.清除token
userStore.setToken('')
userStore.setUser({})
// 拦截登录
router.push('/login')
}


// 重置表单
const onReset = () => {
  formRef.value?.resetFields()
}


</script>

<template>
  <page-container title="修改密码">
    <el-row>
      <el-col :span="12">
        <el-form
          ref="formRef"
          :model="pwdForm"
          :rules="rules"
          label-width="100px"
          style="max-width: 500px"
        >
          <el-form-item
            label="原密码"
            prop="old_pwd"
          >
            <el-input
              v-model="pwdForm.old_pwd"
              type="password"
              placeholder="请输入原密码"
            />
          </el-form-item>
          <el-form-item
            label="新密码"
            prop="new_pwd"
          >
            <el-input
              v-model="pwdForm.new_pwd"
              type="password"
              placeholder="请输入新密码"
            />
          </el-form-item>
          <el-form-item
            label="确认密码"
            prop="re_pwd"
          >
            <el-input
              v-model="pwdForm.re_pwd"
              type="password"
              placeholder="请再次输入新密码"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              @click="submitForm"
            >
              修改密码
            </el-button>
            <el-button @click="onReset">
              重置
            </el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </page-container>
</template>
