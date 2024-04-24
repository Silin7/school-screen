export interface RecordVO {
    /**
     * 档案表主键
     */
    id: string | number;
  
    /**
     * 考试标题
     */
    title: string;
  
    /**
     * 考试类型(字典表exam_type)
     */
    type: number;
  
    /**
     * 考试时间
     */
    examTime: string;
  
  }
  
  export interface RecordForm extends BaseEntity {
    /**
     * 档案表主键
     */
    id?: string | number;
  
    /**
     * 考试标题
     */
    title?: string;
  
    /**
     * 考试类型(字典表exam_type)
     */
    type?: number;
  
    /**
     * 考试时间
     */
    examTime?: string;
  
  }
  
  export interface RecordQuery extends PageQuery {
  
    /**
     * 考试标题
     */
    title?: string;
  
    /**
     * 考试类型(字典表exam_type)
     */
    type?: number;
  
    /**
     * 考试时间
     */
    examTime?: string;
  
      /**
       * 日期范围参数
       */
      params?: any;
  }
  
  
  
  