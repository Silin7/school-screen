export interface ScoreVO {
    /**
     * 
     */
    id: string | number;
  
    /**
     * 学生名称
     */
    name: string;
  
    /**
     * 学号
     */
    studentNumber: string;
  
    /**
     * 科目
     */
    subject: string;
  
    /**
     * 成绩
     */
    score: number;
  
    /**
     * 科目排名
     */
    subjectRanking: number;
  
    /**
     * 班级排名
     */
    classRanking: number;
  
    /**
     * 学校排名
     */
    schoolRanking: number;
  
    /**
     * 联考排名
     */
    jointRanking: number;
  
    /**
     * 所属档案
     */
    recordId: string | number;

    /**
     * 所属班级
     */
    lightenId?: string | number;
  
  }
  
  export interface ScoreQuery extends PageQuery {
  
    /**
     * 学生名称
     */
    name?: string;
  
    /**
     * 学号
     */
    studentNumber?: string;
  
    /**
     * 科目
     */
    subject?: string;
  
    /**
     * 成绩
     */
    score?: number;
  
    /**
     * 科目排名
     */
    subjectRanking?: number;
  
    /**
     * 班级排名
     */
    classRanking?: number;
  
    /**
     * 学校排名
     */
    schoolRanking?: number;
  
    /**
     * 联考排名
     */
    jointRanking?: number;
  
    /**
     * 所属档案
     */
    recordId?: string | number;

    /**
     * 所属班级
     */
    lightenId?: string | number;
  
      /**
       * 日期范围参数
       */
      params?: any;
  }
  
  
  
  