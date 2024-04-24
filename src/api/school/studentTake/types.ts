export interface StudentTakeVO {
    /**
     * 主键
     */
    id: string | number;
  
    /**
     * 所属班级ID
     */
    lightenId: string | number;
  
    /**
     * 联系类型（字典表relation）
     */
    relationType: number;
  
    /**
     * 用户ID
     */
    userId: string | number;
  
    /**
     * 学生id
     */
    studentId: string | number;
  
    /**
     * 姓名
     */
    name: string;
  
    /**
     * 预约时间
     */
    appointmentTime: string;
  
    /**
     * 留言
     */
    remark: string;
  
  }
  
  export interface StudentTakeForm extends BaseEntity {
    /**
     * 主键
     */
    id?: string | number;
  
    /**
     * 所属班级ID
     */
    lightenId?: string | number;
  
    /**
     * 联系类型（字典表relation）
     */
    relationType?: number;
  
    /**
     * 用户ID
     */
    userId?: string | number;
  
    /**
     * 学生id
     */
    studentId?: string | number;
  
    /**
     * 姓名
     */
    name?: string;
  
    /**
     * 预约时间
     */
    appointmentTime?: string;
  
    /**
     * 留言
     */
    remark?: string;
  
  }
  
  export interface StudentTakeQuery extends PageQuery {
  
    /**
     * 所属班级ID
     */
    lightenId?: string | number;
  
    /**
     * 联系类型（字典表relation）
     */
    relationType?: number;
  
    /**
     * 用户ID
     */
    userId?: string | number;
  
    /**
     * 学生id
     */
    studentId?: string | number;
  
    /**
     * 姓名
     */
    name?: string;
  
    /**
     * 预约时间
     */
    appointmentTime?: string;
  
      /**
       * 日期范围参数
       */
      params?: any;
  }
  
  
  
  