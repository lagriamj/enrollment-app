import { useState, useCallback } from "react";
import { message } from "antd";
import { fetchStudents, exportStudent, deleteStudent } from "../services/studentService";
import type { Student } from "../types/Student";

// Constants
const DEFAULT_PAGE_SIZE = 10;

// Types
export interface PaginationState {
  current: number;
  pageSize: number;
  total: number;
}

export interface LoadingStates {
  downloadingId: number | null;
  deletingId: number | null;
  modalLoading: boolean;
}

// Custom hook for student management
export const useStudentManagement = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    current: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    total: 0,
  });
  const [loadingStates, setLoadingStates] = useState<LoadingStates>({
    downloadingId: null,
    deletingId: null,
    modalLoading: false,
  });

  const loadStudents = useCallback(async (page: number = 1, size: number = DEFAULT_PAGE_SIZE) => {
    const skip = (page - 1) * size;
    try {
      const res = await fetchStudents({ skip, take: size });
      setStudents(res.data);
      setPagination(prev => ({ ...prev, total: res.details.total }));
    } catch (error) {
      message.error("Failed to fetch students");
      console.error("Error loading students:", error);
    }
  }, []);

  const downloadExcel = useCallback(async (id: number) => {
    setLoadingStates(prev => ({ ...prev, downloadingId: id }));
    try {
      await exportStudent(id);
      message.success("Student exported successfully");
    } catch (error) {
      message.error("Failed to export student");
      console.error("Error exporting student:", error);
    } finally {
      setLoadingStates(prev => ({ ...prev, downloadingId: null }));
    }
  }, []);

  const deleteAction = useCallback(async (id: number) => {
    setLoadingStates(prev => ({ ...prev, deletingId: id }));
    try {
      await deleteStudent(id);
      message.success("Student deleted successfully");
      loadStudents(pagination.current, pagination.pageSize);
    } catch (error) {
      message.error("Failed to delete student");
      console.error("Error deleting student:", error);
    } finally {
      setLoadingStates(prev => ({ ...prev, deletingId: null }));
    }
  }, [loadStudents, pagination.current, pagination.pageSize]);

  const updatePagination = useCallback((newPagination: Partial<PaginationState>) => {
    setPagination(prev => ({ ...prev, ...newPagination }));
  }, []);

  const setModalLoading = useCallback((loading: boolean) => {
    setLoadingStates(prev => ({ ...prev, modalLoading: loading }));
  }, []);

  return {
    students,
    pagination,
    loadingStates,
    loadStudents,
    downloadExcel,
    deleteAction,
    updatePagination,
    setModalLoading,
  };
};
