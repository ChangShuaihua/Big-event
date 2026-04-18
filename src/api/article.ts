import request from '@/utils/request'

export interface Channel {
  id: number
  cate_name: string
  cate_alias: string
}

export interface ArticleListParams {
  pagenum: number
  pagesize: number
  cate_id: string | number
  state: string
}

/** 文章列表 / 详情中的条目 */
export interface ArticleRow {
  id: number
  title: string
  cate_name?: string
  pub_date?: string
  state?: string
  cover_img?: string
  content?: string
  nickname?: string
}

export const artGetChannelsService = () => request.get('/my/cate/list')

export const artAddChannelService = (data: Partial<Channel>) =>
  request.post('/my/cate/add', data)

export const artEditChannelService = (data: Partial<Channel>) =>
  request.put('/my/cate/info', data)

export const aetDelChannelService = (id: number) =>
  request.delete('/my/cate/del', {
    params: { id },
  })

export const artGetListService = (params: ArticleListParams) => {
  return request.get('/my/article/list', {
    params,
  })
}

export const artPublishService = (data: FormData) =>
  request.post('/my/article/add', data)

export const artGetDetailService = (id: number) =>
  request.get('/my/article/info', {
    params: { id },
  })

export const artEditService = (data: FormData) =>
  request.put('/my/article/info', data)

export const artDeleteService = (id: number) =>
  request.delete('/my/article/info', {
    params: { id },
  })
