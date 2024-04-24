export interface TeacherVO {
  /**
   * 教师表主键
   */
  id: string | number;

  /**
   * 用户ID
   */
  userId: string | number;

  /**
   * 姓名
   */
  name: string;

  /**
   * 所属班级ID
   */
  lightenId: string | number;

}

export interface TeacherForm extends BaseEntity {
  /**
   * 教师表主键
   */
  id?: string | number;

  /**
   * 用户ID
   */
  userId?: string | number;

  /**
   * 姓名
   */
  name?: string;

  /**
   * 所属班级ID
   */
  lightenId?: string | number;

}

export interface TeacherQuery extends PageQuery {

  /**
   * 姓名
   */
  name?: string;

    /**
     * 日期范围参数
     */
    params?: any;

     /**
   * 所属班级ID
   */
  lightenId?: string | number;
}



