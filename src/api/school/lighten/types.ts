export interface LightenVO {
  /**
   * 主键
   */
  id: string | number;

  /**
   * 所属部门id
   */
  deptId: string | number;

  /**
   * 名称
   */
  name: string;

  /**
   * 父id
   */
  parentId: string | number;

  /**
   * 祖级列表
   */
  ancestors: string;

  /**
   * 显示顺序
   */
  orderNum: number;

    /**
     * 子对象
     */
    children: LightenVO[];
}

export interface LightenForm extends BaseEntity {
  /**
   * 主键
   */
  id?: string | number;

  /**
   * 所属部门id
   */
  deptId?: string | number;

  /**
   * 名称
   */
  name?: string;

  /**
   * 父id
   */
  parentId?: string | number;

  /**
   * 祖级列表
   */
  ancestors?: string;

  /**
   * 显示顺序
   */
  orderNum?: number;

}

export interface LightenQuery {

  /**
   * 所属部门id
   */
  deptId?: string | number;

  /**
   * 名称
   */
  name?: string;

  /**
   * 父id
   */
  parentId?: string | number;

  /**
   * 祖级列表
   */
  ancestors?: string;

  /**
   * 显示顺序
   */
  orderNum?: number;

    /**
     * 日期范围参数
     */
    params?: any;
}



