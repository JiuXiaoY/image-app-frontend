import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getLoginUserUsingGet } from '@/api/userController.ts'

export const useLoginUserStore = defineStore('loginUser', () => {
  // default
  const loginUser = ref<API.LoginUserVo>({
    userName: '未登录',
  })

  // 获取用户登录信息
  async function fetchLoginUser() {
    const fetchRes = await getLoginUserUsingGet()
    if (fetchRes.data.code === 0 && fetchRes.data.data) {
      loginUser.value = fetchRes.data.data
    }
  }

  // 更新登录用户的信息
  function setLoginUser(newLoginUser: any) {
    loginUser.value = newLoginUser
  }

  return { loginUser, fetchLoginUser, setLoginUser }
})
