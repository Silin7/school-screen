<template>
  <div class="p-2">
    <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
      <div class="search" v-show="showSearch">
        <el-form :model="queryParams" ref="queryFormRef" :inline="true" label-width="68px">
          <el-form-item label="名称" prop="name">
            <el-input v-model="queryParams.name" placeholder="请输入名称" clearable style="width: 240px" @keyup.enter="handleQuery" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
            <el-button icon="Refresh" @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
    </transition>

    <el-card shadow="never">
      <template #header>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="primary" plain icon="Plus" @click="handleAdd()" v-hasPermi="['school:lighten:add']">新增</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="info" plain icon="Sort" @click="handleToggleExpandAll">展开/折叠</el-button>
          </el-col>
          <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>
      </template>
      <el-table
        v-loading="loading"
        :data="lightenList"
        row-key="id"
        :default-expand-all="isExpandAll"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
        ref="lightenTableRef"
      >
        <el-table-column label="名称" align="center" prop="name" />
        <!-- <el-table-column label="所属单位" align="center" prop="parentId" /> -->
        <!-- <el-table-column label="祖级列表" align="center" prop="ancestors" /> -->
        <!-- <el-table-column label="显示顺序" align="center" prop="orderNum" /> -->
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template #default="scope">
            <el-tooltip content="修改" placement="top">
              <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['school:lighten:edit']" />
            </el-tooltip>
            <el-tooltip content="新增" placement="top">
              <el-button link type="primary" icon="Plus" @click="handleAdd(scope.row)" v-hasPermi="['school:lighten:add']" />
            </el-tooltip>
            <el-tooltip content="删除" placement="top">
              <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['school:lighten:remove']" />
            </el-tooltip>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    <!-- 添加或修改区域班级统计对话框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" width="500px" append-to-body>
      <el-form ref="lightenFormRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="创建类型" prop="deptId">
          <el-tree-select
            v-model="form.deptId"
            :data="deptOptions"
            :props="{ value: 'id', label: 'label', children: 'children' }"
            value-key="id"
            placeholder="请选择创建类型"
            check-strictly
          />
        </el-form-item>
        <el-form-item label="所属单位" prop="parentId">
          <el-tree-select
            v-model="form.parentId"
            :data="lightenOptions"
            :props="{ value: 'id', label: 'name', children: 'children' }"
            value-key="id"
            placeholder="请选择所属单位"
            check-strictly
          />
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入名称" />
        </el-form-item>
        <!-- <el-form-item label="祖级列表" prop="ancestors">
          <el-input v-model="form.ancestors" type="textarea" placeholder="请输入内容" />
        </el-form-item> -->
        <!-- <el-form-item label="显示顺序" prop="orderNum">
          <el-input v-model="form.orderNum" placeholder="请输入显示顺序" />
        </el-form-item> -->
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button :loading="buttonLoading" type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="Lighten" lang="ts">
import api from "@/api/system/user"
import { listLighten, getLighten, delLighten, addLighten, updateLighten } from "@/api/school/lighten";
import { LightenVO, LightenQuery, LightenForm } from '@/api/school/lighten/types';
import { DeptVO } from "@/api/system/dept/types";

type LightenOption = {
  id: number;
  name: string;
  children?: LightenOption[];
}

const { proxy } = getCurrentInstance() as ComponentInternalInstance;;


const lightenList = ref<LightenVO[]>([]);
const lightenOptions = ref<LightenOption[]>([]);
const buttonLoading = ref(false);
const showSearch = ref(true);
const isExpandAll = ref(true);
const loading = ref(false);

const queryFormRef = ref<ElFormInstance>();
const lightenFormRef = ref<ElFormInstance>();
const lightenTableRef = ref<ElTableInstance>()

const dialog = reactive<DialogOption>({
    visible: false,
    title: ''
});
const deptOptions = ref<DeptVO[]>([]);

const initFormData: LightenForm = {
    id: undefined,
    name: undefined,
    parentId: undefined,
    // ancestors: undefined,
    // orderNum: undefined,
}
/** 查询部门下拉树结构 */
const getTreeselectDept = async () => {
  const res = await api.deptTreeSelect();
  deptOptions.value = res.data;
};

const data = reactive<PageData<LightenForm, LightenQuery>>({
  form: {...initFormData},
  queryParams: {
    name: undefined,
    parentId: undefined,
    // ancestors: undefined,
    // orderNum: undefined,
    params: {
    }
  },
  rules: {
    name: [
      { required: true, message: "名称不能为空", trigger: "blur" }
    ],
    parentId: [
      { required: true, message: "父id不能为空", trigger: "blur" }
    ],
    // ancestors: [
    //   { required: true, message: "祖级列表不能为空", trigger: "blur" }
    // ],
    // orderNum: [
    //   { required: true, message: "显示顺序不能为空", trigger: "blur" }
    // ],
  }
});

const { queryParams, form, rules } = toRefs(data);

/** 查询区域班级统计列表 */
const getList = async () => {
  loading.value = true;
  const res = await listLighten(queryParams.value);
  const data = proxy?.handleTree<LightenVO>(res.data, "id", "parentId");
  if (data) {
    lightenList.value = data;
    loading.value = false;
  }
}

/** 查询区域班级统计下拉树结构 */
const getTreeselect = async () => {
  const res = await listLighten();
  lightenOptions.value = [];
  const data: LightenOption = { id: 0, name: '顶级节点', children: [] };
  data.children = proxy?.handleTree<LightenOption>(res.data, "id", "parentId");
  lightenOptions.value.push(data);
}

// 取消按钮
const cancel = () => {
  reset();
  dialog.visible = false;
}

// 表单重置
const reset = () => {
  form.value = {...initFormData}
  lightenFormRef.value?.resetFields();
}

/** 搜索按钮操作 */
const handleQuery = () => {
  getList();
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value?.resetFields();
  handleQuery();
}

/** 新增按钮操作 */
const handleAdd = (row?: LightenVO) => {
  reset();
  getTreeselect();
  getTreeselectDept();
  if (row != null && row.id) {
      form.value.parentId = row.id;
  } else {
      form.value.parentId = 0;
  }
  dialog.visible = true;
  dialog.title = "添加区域班级统计";
}

/** 展开/折叠操作 */
const handleToggleExpandAll = () => {
  isExpandAll.value = !isExpandAll.value;
  toggleExpandAll(lightenList.value, isExpandAll.value)
}

/** 展开/折叠操作 */
const toggleExpandAll = (data: LightenVO[], status: boolean) => {
  data.forEach((item) => {
    lightenTableRef.value?.toggleRowExpansion(item, status)
    if (item.children && item.children.length > 0) toggleExpandAll(item.children, status)
  })
}

/** 修改按钮操作 */
const handleUpdate = async (row: LightenVO) => {
  reset();
  await getTreeselect();
  await getTreeselectDept();
  if (row != null) {
    form.value.parentId = row.parentId;
  }
  const res = await getLighten(row.id);
  Object.assign(form.value, res.data);
  dialog.visible = true;
  dialog.title = "修改区域班级统计";
}

/** 提交按钮 */
const submitForm = () => {
  lightenFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      buttonLoading.value = true;
      if (form.value.id) {
        await updateLighten(form.value).finally(() => buttonLoading.value = false);
      } else {
        await addLighten(form.value).finally(() => buttonLoading.value = false);
      }
      proxy?.$modal.msgSuccess("操作成功");
      dialog.visible = false;
      getList();
    }
  });
}

/** 删除按钮操作 */
const handleDelete = async (row: LightenVO) => {
  await proxy?.$modal.confirm('是否确认删除区域班级统计编号为"' + row.id + '"的数据项？');
  loading.value = true;
  await delLighten(row.id).finally(() => loading.value = false);
  await getList();
  proxy?.$modal.msgSuccess("删除成功");
}

onMounted(() => {
  getList();
});
</script>
