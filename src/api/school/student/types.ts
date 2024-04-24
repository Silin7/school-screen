export interface StudentVO {
  /**
   * 学生表主键
   */
  id: string | number;

  /**
   * 所属班级ID
   */
  lightenId: string | number;

  /**
   * 用户ID
   */
  userId: string | number;

  /**
   * 姓名
   */
  name: string;

  /**
   * 学号
   */
  studentNumber: string;

}

export interface StudentForm extends BaseEntity {
  /**
   * 学生表主键
   */
  id?: string | number;

  /**
   * 所属班级ID
   */
  lightenId?: string | number;

  /**
   * 用户ID
   */
  userId?: string | number;

  /**
   * 姓名
   */
  name?: string;

  /**
   * 学号
   */
  studentNumber?: string;

}

export interface StudentQuery extends PageQuery {

  /**
   * 姓名
   */
  name?: string;

  /**
   * 学号
   */
  studentNumber?: string;

    /**
     * 日期范围参数
     */
  params?: any;

  /**
   * 所属班级ID
   */
  lightenId?: string | number;
}



