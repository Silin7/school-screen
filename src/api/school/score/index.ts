import request from '@/utils/request';
import { AxiosPromise } from 'axios';
import { ScoreVO, ScoreForm, ScoreQuery } from '@/api/school/score/types';

/**
 * 查询成绩列表
 * @param query
 * @returns {*}
 */

export const listScore = (query?: ScoreQuery): AxiosPromise<ScoreVO[]> => {
  return request({
    url: '/school/score/list',
    method: 'get',
    params: query
  });
};

/**
 * 查询成绩详细
 * @param id
 */
export const getScore = (id: string | number): AxiosPromise<ScoreVO> => {
  return request({
    url: '/school/score/' + id,
    method: 'get'
  });
};

/**
 * 新增成绩
 * @param data
 */
export const addScore = (data: ScoreForm) => {
  return request({
    url: '/school/score',
    method: 'post',
    data: data
  });
};

/**
 * 修改成绩
 * @param data
 */
export const updateScore = (data: ScoreForm) => {
  return request({
    url: '/school/score',
    method: 'put',
    data: data
  });
};

/**
 * 删除成绩
 * @param id
 */
export const delScore = (id: string | number | Array<string | number>) => {
  return request({
    url: '/school/score/' + id,
    method: 'delete'
  });
};
