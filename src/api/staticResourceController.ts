// @ts-ignore
/* eslint-disable */
import request from '@/request'

/** serveStaticResource GET /api/static/${param0}/&#42;&#42; */
export async function serveStaticResourceUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.serveStaticResourceUsingGETParams,
  options?: { [key: string]: any }
) {
  const { deployKey: param0, ...queryParams } = params
  return request<API.Resource>(`/api/static/${param0}/**`, {
    method: 'GET',
    params: { ...queryParams },
    ...(options || {}),
  })
}
