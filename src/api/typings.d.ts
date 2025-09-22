declare namespace API {
  type adminGetUsingGETParams = {
    /** id */
    id?: number
  }

  type App = {
    appName?: string
    codeGenType?: string
    cover?: string
    createTime?: string
    deployKey?: string
    deployedTime?: string
    editTime?: string
    id?: number
    initPrompt?: string
    isDelete?: number
    priority?: number
    updateTime?: string
    userId?: number
  }

  type AppDeployRequest = {
    appId?: number
  }

  type AppDto = {
    appName?: string
    codeGenType?: string
    cover?: string
    current?: number
    deployKey?: string
    id?: number
    initPrompt?: string
    pageNum?: number
    pageSize?: number
    priority?: number
    sortField?: string
    sortOrder?: string
    userId?: number
  }

  type AppVo = {
    appName?: string
    codeGenType?: string
    cover?: string
    createTime?: string
    deployKey?: string
    deployedTime?: string
    id?: number
    initPrompt?: string
    priority?: number
    updateTime?: string
    user?: UserVo
    userId?: number
  }

  type BaseResponseAppVo_ = {
    code?: number
    data?: AppVo
    message?: string
  }

  type BaseResponseBoolean_ = {
    code?: number
    data?: boolean
    message?: string
  }

  type BaseResponseListChatMessageVo_ = {
    code?: number
    data?: ChatMessageVo[]
    message?: string
  }

  type BaseResponseLoginUserVo_ = {
    code?: number
    data?: LoginUserVo
    message?: string
  }

  type BaseResponseLong_ = {
    code?: number
    data?: number
    message?: string
  }

  type BaseResponsePageApp_ = {
    code?: number
    data?: PageApp_
    message?: string
  }

  type BaseResponsePageChatHistory_ = {
    code?: number
    data?: PageChatHistory_
    message?: string
  }

  type BaseResponsePageObject_ = {
    code?: number
    data?: PageObject_
    message?: string
  }

  type BaseResponsePageUserVo_ = {
    code?: number
    data?: PageUserVo_
    message?: string
  }

  type BaseResponseString_ = {
    code?: number
    data?: string
    message?: string
  }

  type BaseResponseUser_ = {
    code?: number
    data?: User
    message?: string
  }

  type BaseResponseUserVo_ = {
    code?: number
    data?: UserVo
    message?: string
  }

  type ChatHistory = {
    appId?: number
    createTime?: string
    id?: number
    isDelete?: number
    message?: string
    messageType?: string
    parentId?: number
    updateTime?: string
    userId?: number
  }

  type ChatHistoryDto = {
    appId?: number
    current?: number
    cursor?: number
    id?: number
    lastCreateTime?: string
    limit?: number
    message?: string
    messageType?: string
    pageNum?: number
    pageSize?: number
    sortField?: string
    sortOrder?: string
    userId?: number
  }

  type ChatMessageVo = {
    appId?: number
    createTime?: string
    id?: number
    message?: string
    messageType?: string
    parentId?: number
    userId?: number
  }

  type chatToGenCodeUsingGETParams = {
    /** agent */
    agent?: boolean
    /** appId */
    appId: number
    /** message */
    message: string
  }

  type downloadAppCodeUsingGETParams = {
    /** appId */
    appId: number
  }

  type File = {
    absolute?: boolean
    absoluteFile?: File
    absolutePath?: string
    canonicalFile?: File
    canonicalPath?: string
    directory?: boolean
    file?: boolean
    freeSpace?: number
    hidden?: boolean
    name?: string
    parent?: string
    parentFile?: File
    path?: string
    totalSpace?: number
    usableSpace?: number
  }

  type FluxServerSentEventString_ = {
    prefetch?: number
  }

  type getInfoUsingGETParams = {
    /** id */
    id: number
  }

  type getMyAppUsingGETParams = {
    /** id */
    id?: number
  }

  type getUserByIdUsingGETParams = {
    /** id */
    id?: number
  }

  type getUserVOByIdUsingGETParams = {
    /** id */
    id?: number
  }

  type InputStream = true

  type listAppChatHistoryUsingGETParams = {
    /** appId */
    appId: number
    /** lastCreateTime */
    lastCreateTime?: string
    /** pageSize */
    pageSize?: number
  }

  type listBeforeUsingGETParams = {
    /** appId */
    appId: number
    /** cursorId */
    cursorId: number
    /** limit */
    limit?: number
  }

  type listLatestUsingGETParams = {
    /** appId */
    appId: number
    /** limit */
    limit?: number
  }

  type LoginUserVo = {
    createTime?: string
    id?: number
    updateTime?: string
    userAccount?: string
    userAvatar?: string
    userName?: string
    userProfile?: string
    userRole?: string
  }

  type ModelAndView = {
    empty?: boolean
    model?: Record<string, any>
    modelMap?: Record<string, any>
    reference?: boolean
    status?:
      | 'CONTINUE'
      | 'SWITCHING_PROTOCOLS'
      | 'PROCESSING'
      | 'CHECKPOINT'
      | 'OK'
      | 'CREATED'
      | 'ACCEPTED'
      | 'NON_AUTHORITATIVE_INFORMATION'
      | 'NO_CONTENT'
      | 'RESET_CONTENT'
      | 'PARTIAL_CONTENT'
      | 'MULTI_STATUS'
      | 'ALREADY_REPORTED'
      | 'IM_USED'
      | 'MULTIPLE_CHOICES'
      | 'MOVED_PERMANENTLY'
      | 'FOUND'
      | 'MOVED_TEMPORARILY'
      | 'SEE_OTHER'
      | 'NOT_MODIFIED'
      | 'USE_PROXY'
      | 'TEMPORARY_REDIRECT'
      | 'PERMANENT_REDIRECT'
      | 'BAD_REQUEST'
      | 'UNAUTHORIZED'
      | 'PAYMENT_REQUIRED'
      | 'FORBIDDEN'
      | 'NOT_FOUND'
      | 'METHOD_NOT_ALLOWED'
      | 'NOT_ACCEPTABLE'
      | 'PROXY_AUTHENTICATION_REQUIRED'
      | 'REQUEST_TIMEOUT'
      | 'CONFLICT'
      | 'GONE'
      | 'LENGTH_REQUIRED'
      | 'PRECONDITION_FAILED'
      | 'PAYLOAD_TOO_LARGE'
      | 'REQUEST_ENTITY_TOO_LARGE'
      | 'URI_TOO_LONG'
      | 'REQUEST_URI_TOO_LONG'
      | 'UNSUPPORTED_MEDIA_TYPE'
      | 'REQUESTED_RANGE_NOT_SATISFIABLE'
      | 'EXPECTATION_FAILED'
      | 'I_AM_A_TEAPOT'
      | 'INSUFFICIENT_SPACE_ON_RESOURCE'
      | 'METHOD_FAILURE'
      | 'DESTINATION_LOCKED'
      | 'UNPROCESSABLE_ENTITY'
      | 'LOCKED'
      | 'FAILED_DEPENDENCY'
      | 'TOO_EARLY'
      | 'UPGRADE_REQUIRED'
      | 'PRECONDITION_REQUIRED'
      | 'TOO_MANY_REQUESTS'
      | 'REQUEST_HEADER_FIELDS_TOO_LARGE'
      | 'UNAVAILABLE_FOR_LEGAL_REASONS'
      | 'INTERNAL_SERVER_ERROR'
      | 'NOT_IMPLEMENTED'
      | 'BAD_GATEWAY'
      | 'SERVICE_UNAVAILABLE'
      | 'GATEWAY_TIMEOUT'
      | 'HTTP_VERSION_NOT_SUPPORTED'
      | 'VARIANT_ALSO_NEGOTIATES'
      | 'INSUFFICIENT_STORAGE'
      | 'LOOP_DETECTED'
      | 'BANDWIDTH_LIMIT_EXCEEDED'
      | 'NOT_EXTENDED'
      | 'NETWORK_AUTHENTICATION_REQUIRED'
    view?: View
    viewName?: string
  }

  type PageApp_ = {
    pageNumber?: number
    pageSize?: number
    records?: App[]
    totalPage?: number
    totalRow?: number
  }

  type PageChatHistory_ = {
    pageNumber?: number
    pageSize?: number
    records?: ChatHistory[]
    totalPage?: number
    totalRow?: number
  }

  type PageObject_ = {
    pageNumber?: number
    pageSize?: number
    records?: Record<string, any>[]
    totalPage?: number
    totalRow?: number
  }

  type PageUser_ = {
    pageNumber?: number
    pageSize?: number
    records?: User[]
    totalPage?: number
    totalRow?: number
  }

  type PageUserVo_ = {
    pageNumber?: number
    pageSize?: number
    records?: UserVo[]
    totalPage?: number
    totalRow?: number
  }

  type pageUsingGETParams = {
    pageNumber?: number
    pageSize?: number
    'records[0].createTime'?: string
    'records[0].editTime'?: string
    'records[0].id'?: number
    'records[0].isDelete'?: number
    'records[0].updateTime'?: string
    'records[0].userAccount'?: string
    'records[0].userAvatar'?: string
    'records[0].userName'?: string
    'records[0].userPassword'?: string
    'records[0].userProfile'?: string
    'records[0].userRole'?: string
    totalPage?: number
    totalRow?: number
  }

  type removeUsingDELETEParams = {
    /** id */
    id: number
  }

  type Resource = {
    description?: string
    file?: File
    filename?: string
    inputStream?: InputStream
    open?: boolean
    readable?: boolean
    uri?: URI
    url?: URL
  }

  type ServerSentEventString_ = true

  type serveStaticResourceUsingGETParams = {
    /** deployKey */
    deployKey: string
  }

  type URI = {
    absolute?: boolean
    authority?: string
    fragment?: string
    host?: string
    opaque?: boolean
    path?: string
    port?: number
    query?: string
    rawAuthority?: string
    rawFragment?: string
    rawPath?: string
    rawQuery?: string
    rawSchemeSpecificPart?: string
    rawUserInfo?: string
    scheme?: string
    schemeSpecificPart?: string
    userInfo?: string
  }

  type URL = {
    authority?: string
    content?: Record<string, any>
    defaultPort?: number
    file?: string
    host?: string
    path?: string
    port?: number
    protocol?: string
    query?: string
    ref?: string
    userInfo?: string
  }

  type User = {
    createTime?: string
    editTime?: string
    id?: number
    isDelete?: number
    updateTime?: string
    userAccount?: string
    userAvatar?: string
    userName?: string
    userPassword?: string
    userProfile?: string
    userRole?: string
  }

  type UserDto = {
    checkPassword?: string
    current?: number
    id?: number
    pageNum?: number
    pageSize?: number
    sortField?: string
    sortOrder?: string
    userAccount?: string
    userAvatar?: string
    userName?: string
    userPassword?: string
    userProfile?: string
    userRole?: string
  }

  type UserVo = {
    createTime?: string
    id?: number
    userAccount?: string
    userAvatar?: string
    userName?: string
    userProfile?: string
    userRole?: string
  }

  type View = {
    contentType?: string
  }
}
