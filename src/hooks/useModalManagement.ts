import { useState, useCallback } from "react";
import { message } from "antd";
import { showStudent } from "../services/studentService";
import type { Student } from "../types/Student";

// Custom hook for modal management
export const useModalManagement = () => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = useCallback(async (id: number) => {
    try {
      const student = await showStudent(id);
      setSelectedStudent(student);
      setModalOpen(true);
    } catch (error) {
      message.error("Failed to fetch student details");
      console.error("Error fetching student details:", error);
    }
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setSelectedStudent(null);
  }, []);

  return {
    selectedStudent,
    modalOpen,
    openModal,
    closeModal,
  };
};
