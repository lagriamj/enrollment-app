import type { Student } from "../types/Student";
import axios from "../utils/axios";

interface StudentQuery {
  search?: string;
  skip: number;
  take: number;
}

interface StudentPaginatedResponse {
  data: Student[];
  details: {
    from: number;
    to: number;
    total: number;
  };
  message: string;
}

export const fetchStudents = async (
  params: StudentQuery
): Promise<StudentPaginatedResponse> => {
  const response = await axios.get("/students", { params });
  return response.data;
};
export const showStudent = async (id: number): Promise<Student> => {
  const response = await axios.get(`/students/${id}`);
  return response.data.data;
};

export const storeStudent = async (formData: any) => {
  const response = await axios.post("/students/store", formData);
  return response.data;
};

export const updateStudent = async (id: number, formData: any) => {
  const response = await axios.put(`/students/${id}`, formData);
  return response.data;
};
export const deleteStudent = async (id: number) => {
  const response = await axios.delete(`/students/${id}`);
  return response.data;
};

export const exportStudent = async (id: number) => {
  const response = await axios.get(`/students/export/${id}`, {
    responseType: "blob",
  });

  const blob = new Blob([response.data], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.download = `student_${id}.xlsx`;
  link.click();
};
