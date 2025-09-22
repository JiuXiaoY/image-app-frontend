// @ts-ignore
/* eslint-disable */
import request from '@/request'

/** adminPage POST /api/chat/admin/page */
export async function adminPageUsingPost1(
  body: API.ChatHistoryDto,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageObject_>('/api/chat/admin/page', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  })
}

/** listAppChatHistory GET /api/chat/app/${param0} */
export async function listAppChatHistoryUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listAppChatHistoryUsingGETParams,
  options?: { [key: string]: any }
) {
  const { appId: param0, ...queryParams } = params
  return request<API.BaseResponsePageChatHistory_>(`/api/chat/app/${param0}`, {
    method: 'GET',
    params: {
      // pageSize has a default value: 10
      pageSize: '10',
      ...queryParams,
    },
    ...(options || {}),
  })
}

/** listBefore GET /api/chat/user/list/before */
export async function listBeforeUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listBeforeUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseListChatMessageVo_>('/api/chat/user/list/before', {
    method: 'GET',
    params: {
      // limit has a default value: 10
      limit: '10',
      ...params,
    },
    ...(options || {}),
  })
}

/** listLatest GET /api/chat/user/list/latest */
export async function listLatestUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.listLatestUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseListChatMessageVo_>('/api/chat/user/list/latest', {
    method: 'GET',
    params: {
      // limit has a default value: 10
      limit: '10',
      ...params,
    },
    ...(options || {}),
  })
}
