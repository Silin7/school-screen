import request from '@/utils/request';
import { AxiosPromise } from 'axios';
import { StudentVO, StudentForm, StudentQuery } from '@/api/school/student/types';
import { LightenVO } from '../lighten/types';

/**
 * 查询学生管理列表
 * @param query
 * @returns {*}
 */

export const listStudent = (query?: StudentQuery): AxiosPromise<StudentVO[]> => {
  return request({
    url: '/school/student/list',
    method: 'get',
    params: query
  });
};

/**
 * 查询学生管理详细
 * @param id
 */
export const getStudent = (id: string | number): AxiosPromise<StudentVO> => {
  return request({
    url: '/school/student/' + id,
    method: 'get'
  });
};

/**
 * 新增学生管理
 * @param data
 */
export const addStudent = (data: StudentForm) => {
  return request({
    url: '/school/student',
    method: 'post',
    data: data
  });
};

/**
 * 修改学生管理
 * @param data
 */
export const updateStudent = (data: StudentForm) => {
  return request({
    url: '/school/student',
    method: 'put',
    data: data
  });
};

/**
 * 删除学生管理
 * @param id
 */
export const delStudent = (id: string | number | Array<string | number>) => {
  return request({
    url: '/school/student/' + id,
    method: 'delete'
  });
};
