import { Button, message, Table } from "antd";
import { useEffect, useCallback, useMemo } from "react";
import { updateStudent } from "../../services/studentService";
import StudentModal from "../../components/student/StudentModal";
import { ExportOutlined } from "@ant-design/icons";
import { useStudentManagement, useModalManagement } from "../../hooks";
import { createTableColumns } from "../../utils/tableColumns";

// Constants
const PAGE_SIZE_OPTIONS = ["5", "10", "20", "50"];

const Dashboard = () => {
  const {
    students,
    pagination,
    loadingStates,
    loadStudents,
    downloadExcel,
    deleteAction,
    updatePagination,
    setModalLoading,
  } = useStudentManagement();

  const {
    selectedStudent,
    modalOpen,
    openModal,
    closeModal,
  } = useModalManagement();

  // Memoize table columns to prevent unnecessary re-renders
  const columns = useMemo(
    () => createTableColumns(openModal, downloadExcel, deleteAction, loadingStates),
    [openModal, downloadExcel, deleteAction, loadingStates]
  );

  const paginationConfig = useMemo(() => ({
    current: pagination.current,
    pageSize: pagination.pageSize,
    total: pagination.total,
    showSizeChanger: true,
    pageSizeOptions: PAGE_SIZE_OPTIONS,
  }), [pagination.current, pagination.pageSize, pagination.total]);

  const handleModalSubmit = useCallback(async (values: any) => {
    if (!selectedStudent) return;

    setModalLoading(true);
    try {
      await updateStudent(selectedStudent.id, values);
      message.success("Student updated successfully");
      closeModal();
      loadStudents(pagination.current, pagination.pageSize);
    } catch (error) {
      message.error("Update failed");
      console.error("Error updating student:", error);
    } finally {
      setModalLoading(false);
    }
  }, [selectedStudent, setModalLoading, closeModal, loadStudents, pagination.current, pagination.pageSize]);

  const handleTableChange = useCallback((pagination: any) => {
    updatePagination({
      current: pagination.current,
      pageSize: pagination.pageSize,
    });
  }, [updatePagination]);

  const handleExportAll = useCallback(() => {
    downloadExcel(0);
  }, [downloadExcel]);

  useEffect(() => {
    loadStudents(pagination.current, pagination.pageSize);
  }, [pagination.current, pagination.pageSize, loadStudents]);
 
  return (
    <div className="p-4">
      <StudentModal
        open={modalOpen}
        onCancel={closeModal}
        onSubmit={handleModalSubmit}
        loading={loadingStates.modalLoading}
        student={selectedStudent}
        fetching={loadingStates.modalLoading}
      />
      
      <div className="flex justify-between mb-4">
        <h3 className="text-xl font-bold">Dashboard</h3>
        <Button 
          type="primary" 
          onClick={handleExportAll}
          loading={loadingStates.downloadingId === 0}
        >
          <ExportOutlined /> Export All
        </Button>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={students}
        pagination={paginationConfig}
        onChange={handleTableChange}
        bordered
        loading={loadingStates.downloadingId !== null || loadingStates.deletingId !== null}
      />
    </div>
  );
};

export default Dashboard;
