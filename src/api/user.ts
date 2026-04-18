import request from '@/utils/request'

interface RegisterParams {
  username: string
  password: string
  repassword: string
}

interface LoginParams {
  username: string
  password: string
}

interface UpdateInfoParams {
  id: number
  nickname: string
  email: string
}

interface UpdatePasswordParams {
  old_pwd: string
  new_pwd: string
  re_pwd: string
}

export const userRegisterService = (data: RegisterParams) => {
  return request.post('/api/reg', data)
}

export const userLoginService = (data: LoginParams) => {
  return request.post('/api/login', data)
}

export const userGetInfoService = () => request.get('/my/userinfo')

export const userUpdateInfoService = (data: UpdateInfoParams) =>
  request.put('/my/userinfo', data)

export const userUpdateAvatarService = (avatar: string) =>
  request.patch('/my/update/avatar', { avatar })

export const userUpdatePasswordService = (data: UpdatePasswordParams) =>
  request.patch('/my/updatepwd', data)
