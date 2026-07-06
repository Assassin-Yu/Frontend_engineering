//state放数据
//getters基于 state 派生出来的数据，类似计算属性。
//actions修改 state 的方法，也可以放异步请求。
import { defineStore } from 'pinia'

interface UserInfo {
  id: number
  name: string
  role: string
}

export const useUserStore = defineStore('user', {
  state: () => ({
    token: '',
    userInfo: null as UserInfo | null,
  }),

  getters: {
    isLogin: (state) => Boolean(state.token),
    username: (state) => state.userInfo?.name ?? '未登录',
  },

  actions: {
    setToken(token: string) {
      this.token = token
    },

    setUserInfo(userInfo: UserInfo) {
      this.userInfo = userInfo
    },

    logout() {
      this.token = ''
      this.userInfo = null
    },
  },
})
