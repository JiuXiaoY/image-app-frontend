// @ts-ignore
/* eslint-disable */
import request from '@/request'

/** adminDelete POST /api/app/admin/delete */
export async function adminDeleteUsingPost(body: API.AppDto, options?: { [key: string]: any }) {
  return request<API.BaseResponseBoolean_>('/api/app/admin/delete', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}

/** adminGet GET /api/app/admin/get */
export async function adminGetUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.adminGetUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseAppVo_>('/api/app/admin/get', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  })
}

/** adminPage POST /api/app/admin/page */
export async function adminPageUsingPost(body: API.AppDto, options?: { [key: string]: any }) {
  return request<API.BaseResponsePageApp_>('/api/app/admin/page', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}

/** adminUpdate POST /api/app/admin/update */
export async function adminUpdateUsingPost(body: API.AppDto, options?: { [key: string]: any }) {
  return request<API.BaseResponseBoolean_>('/api/app/admin/update', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}

/** chatToGenCode GET /api/app/chat/gen/code */
export async function chatToGenCodeUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.chatToGenCodeUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.FluxServerSentEventString_>('/api/app/chat/gen/code', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  })
}

/** deployApp POST /api/app/deploy */
export async function deployAppUsingPost(
  body: API.AppDeployRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseString_>('/api/app/deploy', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}

/** downloadAppCode GET /api/app/download/${param0} */
export async function downloadAppCodeUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.downloadAppCodeUsingGETParams,
  options?: { [key: string]: any }
) {
  const { appId: param0, ...queryParams } = params
  return request<any>(`/api/app/download/${param0}`, {
    method: 'GET',
    params: { ...queryParams },
    ...(options || {}),
  })
}

/** createApp POST /api/app/user/create */
export async function createAppUsingPost(body: API.AppDto, options?: { [key: string]: any }) {
  return request<API.BaseResponseLong_>('/api/app/user/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}

/** deleteMyApp POST /api/app/user/delete */
export async function deleteMyAppUsingPost(body: API.AppDto, options?: { [key: string]: any }) {
  return request<API.BaseResponseBoolean_>('/api/app/user/delete', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}

/** pageFeatured POST /api/app/user/featured/page */
export async function pageFeaturedUsingPost(body: API.AppDto, options?: { [key: string]: any }) {
  return request<API.BaseResponsePageApp_>('/api/app/user/featured/page', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}

/** getMyApp GET /api/app/user/get */
export async function getMyAppUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getMyAppUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseAppVo_>('/api/app/user/get', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  })
}

/** pageMyApps POST /api/app/user/page */
export async function pageMyAppsUsingPost(body: API.AppDto, options?: { [key: string]: any }) {
  return request<API.BaseResponsePageApp_>('/api/app/user/page', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}

/** updateMyAppName POST /api/app/user/updateName */
export async function updateMyAppNameUsingPost(body: API.AppDto, options?: { [key: string]: any }) {
  return request<API.BaseResponseBoolean_>('/api/app/user/updateName', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}
