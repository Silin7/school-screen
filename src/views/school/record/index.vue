<template>
    <div class="p-2">
      <transition :enter-active-class="proxy?.animate.searchAnimate.enter" :leave-active-class="proxy?.animate.searchAnimate.leave">
        <div class="search" v-show="showSearch">
          <el-form :model="queryParams" ref="queryFormRef" :inline="true" label-width="68px">
            <el-form-item label="考试标题" prop="title">
              <el-input v-model="queryParams.title" placeholder="请输入考试标题" clearable style="width: 240px" @keyup.enter="handleQuery" />
            </el-form-item>
            <el-form-item label="考试时间" prop="examTime">
              <el-date-picker clearable
                v-model="queryParams.examTime"
                type="date"
                value-format="YYYY-MM-DD"
                placeholder="请选择考试时间"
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
              <el-button type="primary" plain icon="Plus" @click="handleAdd" v-hasPermi="['school:record:add']">新增</el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button type="success" plain icon="Edit" :disabled="single" @click="handleUpdate()" v-hasPermi="['school:record:edit']">修改</el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button type="danger" plain icon="Delete" :disabled="multiple" @click="handleDelete()" v-hasPermi="['school:record:remove']">删除</el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button type="warning" plain icon="Download" @click="handleExport" v-hasPermi="['school:record:export']">导出</el-button>
            </el-col>
            <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
          </el-row>
        </template>

        <el-table v-loading="loading" :data="recordList" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55" align="center" />
          <el-table-column label="档案表主键" align="center" prop="id" v-if="false" />
          <el-table-column label="考试标题" align="center" prop="title" />
          <!-- <el-table-column label="考试类型(字典表exam_type)" align="center" prop="type" /> -->
          <el-table-column prop="status" label="考试类型" >
            <template #default="scope">
              <dict-tag :options="exam_type" :value="scope.row.type" />
            </template>
          </el-table-column>
          <el-table-column label="考试时间" align="center" prop="examTime" width="180">
            <template #default="scope">
              <span>{{ parseTime(scope.row.examTime, '{y}-{m}-{d}') }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
            <template #default="scope">
              <el-tooltip content="修改" placement="top">
                <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['school:record:edit']"></el-button>
              </el-tooltip>
              <el-tooltip content="删除" placement="top">
                <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['school:record:remove']"></el-button>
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
      <!-- 添加或修改档案对话框 -->
      <el-dialog :title="dialog.title" v-model="dialog.visible" width="500px" append-to-body>
        <el-form ref="recordFormRef" :model="form" :rules="rules" label-width="80px">
          <el-form-item label="考试标题" prop="title">
            <el-input v-model="form.title" placeholder="请输入考试标题" />
          </el-form-item>
          <el-form-item label="考试类型">
            <el-select v-model="form.type" placeholder="请选择考试类型">
              <el-option v-for="(type,index) in exam_type" :key="index" :label="type.label" :value="type.value-0"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="考试时间" prop="examTime">
            <el-date-picker clearable
              v-model="form.examTime"
              type="datetime"
              value-format="YYYY-MM-DD HH:mm:ss"
              placeholder="请选择考试时间">
            </el-date-picker>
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
  
  <script setup name="Record" lang="ts">
  import { listRecord, getRecord, delRecord, addRecord, updateRecord } from '@/api/school/record';
  import { RecordVO, RecordQuery, RecordForm } from '@/api/school/record/types';
  
  const { proxy } = getCurrentInstance() as ComponentInternalInstance;
  const { exam_type} = toRefs<any>(proxy?.useDict("exam_type"));

  const recordList = ref<RecordVO[]>([]);
  const buttonLoading = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref<Array<string | number>>([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  
  const queryFormRef = ref<ElFormInstance>();
  const recordFormRef = ref<ElFormInstance>();
  
  const dialog = reactive<DialogOption>({
    visible: false,
    title: ''
  });
  
  const initFormData: RecordForm = {
    id: undefined,
    title: undefined,
    type: undefined,
    examTime: undefined,
  }
  const data = reactive<PageData<RecordForm, RecordQuery>>({
    form: {...initFormData},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
      title: undefined,
      type: undefined,
      examTime: undefined,
      params: {
      }
    },
    rules: {
      id: [
        { required: true, message: "档案表主键不能为空", trigger: "blur" }
      ],
      title: [
        { required: true, message: "考试标题不能为空", trigger: "blur" }
      ],
      type: [
        { required: true, message: "考试类型(字典表exam_type)不能为空", trigger: "change" }
      ],
      examTime: [
        { required: true, message: "考试时间不能为空", trigger: "blur" }
      ],
    }
  });
  
  const { queryParams, form, rules } = toRefs(data);
  
  /** 查询档案列表 */
  const getList = async () => {
    loading.value = true;
    const res = await listRecord(queryParams.value);
    recordList.value = res.rows;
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
    recordFormRef.value?.resetFields();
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
  const handleSelectionChange = (selection: RecordVO[]) => {
    ids.value = selection.map(item => item.id);
    single.value = selection.length != 1;
    multiple.value = !selection.length;
  }
  
  /** 新增按钮操作 */
  const handleAdd = () => {
    reset();
    dialog.visible = true;
    dialog.title = "添加档案";
  }
  
  /** 修改按钮操作 */
  const handleUpdate = async (row?: RecordVO) => {
    reset();
    const _id = row?.id || ids.value[0]
    const res = await getRecord(_id);
    Object.assign(form.value, res.data);
    dialog.visible = true;
    dialog.title = "修改档案";
  }
  
  /** 提交按钮 */
  const submitForm = () => {
    recordFormRef.value?.validate(async (valid: boolean) => {
      if (valid) {
        buttonLoading.value = true;
        if (form.value.id) {
          await updateRecord(form.value).finally(() =>  buttonLoading.value = false);
        } else {
          await addRecord(form.value).finally(() =>  buttonLoading.value = false);
        }
        proxy?.$modal.msgSuccess("修改成功");
        dialog.visible = false;
        await getList();
      }
    });
  }
  
  /** 删除按钮操作 */
  const handleDelete = async (row?: RecordVO) => {
    const _ids = row?.id || ids.value;
    await proxy?.$modal.confirm('是否确认删除档案编号为"' + _ids + '"的数据项？').finally(() => loading.value = false);
    await delRecord(_ids);
    proxy?.$modal.msgSuccess("删除成功");
    await getList();
  }
  
  /** 导出按钮操作 */
  const handleExport = () => {
    proxy?.download('school/record/export', {
      ...queryParams.value
    }, `record_${new Date().getTime()}.xlsx`)
  }
  
  onMounted(() => {
    getList();
  });
  </script>
  