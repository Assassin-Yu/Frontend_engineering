import request from '@/utils/request'

interface LoginParams {
  username: string
  password: string
}

interface LoginResult {
  token: string
}

export function loginApi(data: LoginParams) {
  return request.post<LoginResult>('/login', data)
}

export function getUserInfoApi() {
  //真实项目中写成return getUserInfoApi()
  return request.get('/user/info')
}
