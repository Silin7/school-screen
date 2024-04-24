<template>
  <div class="p-2">
    <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
      <div class="search" v-show="showSearch">
        <el-form :model="queryParams" ref="queryFormRef" :inline="true" label-width="68px">
          <el-form-item label="所属班级ID" prop="lightenId">
            <el-input v-model="queryParams.lightenId" placeholder="请输入所属班级ID" clearable style="width: 240px" @keyup.enter="handleQuery" />
          </el-form-item>
          <el-form-item label="用户ID" prop="userId">
            <el-input v-model="queryParams.userId" placeholder="请输入用户ID" clearable style="width: 240px" @keyup.enter="handleQuery" />
          </el-form-item>
          <el-form-item label="学生id" prop="studentId">
            <el-input v-model="queryParams.studentId" placeholder="请输入学生id" clearable style="width: 240px" @keyup.enter="handleQuery" />
          </el-form-item>
          <el-form-item label="姓名" prop="name">
            <el-input v-model="queryParams.name" placeholder="请输入姓名" clearable style="width: 240px" @keyup.enter="handleQuery" />
          </el-form-item>
          <el-form-item label="预约时间" prop="appointmentTime">
            <el-date-picker clearable
              v-model="queryParams.appointmentTime"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="请选择预约时间"
            />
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
            <el-button type="primary" plain icon="Plus" @click="handleAdd" v-hasPermi="['school:studentTake:add']">新增</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate()" v-hasPermi="['school:studentTake:edit']">修改</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete()" v-hasPermi="['school:studentTake:remove']">删除</el-button>
          </el-col>
          <el-col :span="1.5">
            <el-button type="warning" plain icon="Download" @click="handleExport" v-hasPermi="['school:studentTake:export']">导出</el-button>
          </el-col>
          <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>
      </template>

      <el-table v-loading="loading" :data="studentTakeList" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="主键" align="center" prop="id" v-if="false" />
        <!-- <el-table-column label="所属班级ID" align="center" prop="lightenId" /> -->
        <el-table-column label="联系类型" align="center" prop="relationTypeName" />
        <!-- <el-table-column label="用户ID" align="center" prop="userId" /> -->
        <el-table-column label="学生" align="center" prop="studentName" />
        <!-- <el-table-column label="姓名" align="center" prop="name" /> -->
        <el-table-column label="留言" align="center" prop="remark" />
        <el-table-column label="预约时间" align="center" prop="appointmentTime" width="180">
          <template #default="scope">
            <span>{{ parseTime(scope.row.appointmentTime, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        
        <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
          <template #default="scope">
            <el-tooltip content="修改" placement="top">
              <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['school:studentTake:edit']"></el-button>
            </el-tooltip>
            <el-tooltip content="删除" placement="top">
              <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['school:studentTake:remove']"></el-button>
            </el-tooltip>
          </template>
        </el-table-column>
      </el-table>

      <pagination
          v-show="total>0"
          :total="total"
          v-model:page="queryParams.pageNum"
          v-model:limit="queryParams.pageSize"
          @pagination="getList"
      />
    </el-card>
    <!-- 添加或修改通知学生拿东西对话框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" width="500px" append-to-body>
      <el-form ref="studentTakeFormRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="所属班级ID" prop="lightenId">
          <el-input v-model="form.lightenId" placeholder="请输入所属班级ID" />
        </el-form-item>
        <el-form-item label="用户ID" prop="userId">
          <el-input v-model="form.userId" placeholder="请输入用户ID" />
        </el-form-item>
        <el-form-item label="学生id" prop="studentId">
          <el-input v-model="form.studentId" placeholder="请输入学生id" />
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="预约时间" prop="appointmentTime">
          <el-date-picker clearable
            v-model="form.appointmentTime"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="请选择预约时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="留言" prop="remark">
          <el-input v-model="form.remark" placeholder="请输入留言" />
        </el-form-item>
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

<script setup name="StudentTake" lang="ts">
import { listStudentTake, getStudentTake, delStudentTake, addStudentTake, updateStudentTake } from '@/api/school/studentTake';
import { StudentTakeVO, StudentTakeQuery, StudentTakeForm } from '@/api/school/studentTake/types';

const { proxy } = getCurrentInstance() as ComponentInternalInstance;

const studentTakeList = ref<StudentTakeVO[]>([]);
const buttonLoading = ref(false);
const loading = ref(true);
const showSearch = ref(true);
const ids = ref<Array<string | number>>([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);

const queryFormRef = ref<ElFormInstance>();
const studentTakeFormRef = ref<ElFormInstance>();

const dialog = reactive<DialogOption>({
  visible: false,
  title: ''
});

const initFormData: StudentTakeForm = {
  id: undefined,
  lightenId: undefined,
  relationType: undefined,
  userId: undefined,
  studentId: undefined,
  name: undefined,
  appointmentTime: undefined,
  remark: undefined,
}
const data = reactive<PageData<StudentTakeForm, StudentTakeQuery>>({
  form: {...initFormData},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    lightenId: undefined,
    relationType: undefined,
    userId: undefined,
    studentId: undefined,
    name: undefined,
    appointmentTime: undefined,
    params: {
    }
  },
  rules: {
    id: [
      { required: true, message: "主键不能为空", trigger: "blur" }
    ],
    lightenId: [
      { required: true, message: "所属班级ID不能为空", trigger: "blur" }
    ],
    relationType: [
      { required: true, message: "联系类型不能为空", trigger: "change" }
    ],
    userId: [
      { required: true, message: "用户ID不能为空", trigger: "blur" }
    ],
    studentId: [
      { required: true, message: "学生id不能为空", trigger: "blur" }
    ],
    name: [
      { required: true, message: "姓名不能为空", trigger: "blur" }
    ],
    appointmentTime: [
      { required: true, message: "预约时间不能为空", trigger: "blur" }
    ],
    remark: [
      { required: true, message: "留言不能为空", trigger: "blur" }
    ],
  }
});

const { queryParams, form, rules } = toRefs(data);

/** 查询通知学生拿东西列表 */
const getList = async () => {
  loading.value = true;
  const res = await listStudentTake(queryParams.value);
  studentTakeList.value = res.rows;
  total.value = res.total;
  loading.value = false;
}

/** 取消按钮 */
const cancel = () => {
  reset();
  dialog.visible = false;
}

/** 表单重置 */
const reset = () => {
  form.value = {...initFormData};
  studentTakeFormRef.value?.resetFields();
}

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
}

/** 重置按钮操作 */
const resetQuery = () => {
  queryFormRef.value?.resetFields();
  handleQuery();
}

/** 多选框选中数据 */
const handleSelectionChange = (selection: StudentTakeVO[]) => {
  ids.value = selection.map(item => item.id);
  single.value = selection.length != 1;
  multiple.value = !selection.length;
}

/** 新增按钮操作 */
const handleAdd = () => {
  reset();
  dialog.visible = true;
  dialog.title = "添加通知学生拿东西";
}

/** 修改按钮操作 */
const handleUpdate = async (row?: StudentTakeVO) => {
  reset();
  const _id = row?.id || ids.value[0]
  const res = await getStudentTake(_id);
  Object.assign(form.value, res.data);
  dialog.visible = true;
  dialog.title = "修改通知学生拿东西";
}

/** 提交按钮 */
const submitForm = () => {
  studentTakeFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      buttonLoading.value = true;
      if (form.value.id) {
        await updateStudentTake(form.value).finally(() =>  buttonLoading.value = false);
      } else {
        await addStudentTake(form.value).finally(() =>  buttonLoading.value = false);
      }
      proxy?.$modal.msgSuccess("修改成功");
      dialog.visible = false;
      await getList();
    }
  });
}

/** 删除按钮操作 */
const handleDelete = async (row?: StudentTakeVO) => {
  const _ids = row?.id || ids.value;
  await proxy?.$modal.confirm('是否确认删除通知学生拿东西编号为"' + _ids + '"的数据项？').finally(() => loading.value = false);
  await delStudentTake(_ids);
  proxy?.$modal.msgSuccess("删除成功");
  await getList();
}

/** 导出按钮操作 */
const handleExport = () => {
  proxy?.download('school/studentTake/export', {
    ...queryParams.value
  }, `studentTake_${new Date().getTime()}.xlsx`)
}

onMounted(() => {
  getList();
});
</script>
