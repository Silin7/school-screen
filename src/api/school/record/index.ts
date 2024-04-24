import request from '@/utils/request';
import { AxiosPromise } from 'axios';
import { RecordVO, RecordForm, RecordQuery } from '@/api/school/record/types';

/**
 * 查询档案列表
 * @param query
 * @returns {*}
 */

export const listRecord = (query?: RecordQuery): AxiosPromise<RecordVO[]> => {
  return request({
    url: '/school/record/list',
    method: 'get',
    params: query
  });
};

/**
 * 查询档案详细
 * @param id
 */
export const getRecord = (id: string | number): AxiosPromise<RecordVO> => {
  return request({
    url: '/school/record/' + id,
    method: 'get'
  });
};

/**
 * 新增档案
 * @param data
 */
export const addRecord = (data: RecordForm) => {
  return request({
    url: '/school/record',
    method: 'post',
    data: data
  });
};

/**
 * 修改档案
 * @param data
 */
export const updateRecord = (data: RecordForm) => {
  return request({
    url: '/school/record',
    method: 'put',
    data: data
  });
};

/**
 * 删除档案
 * @param id
 */
export const delRecord = (id: string | number | Array<string | number>) => {
  return request({
    url: '/school/record/' + id,
    method: 'delete'
  });
};

/**
 * 查询成绩列表
 * @param query
 * @returns {*}
 */

export const listAllRecord = (query?: RecordQuery): AxiosPromise<RecordVO[]> => {
  return request({
    url: '/school/record/listAll',
    method: 'get',
    params: query
  });
};
