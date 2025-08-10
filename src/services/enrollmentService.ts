import axios from "../utils/axios";

export const submitEnrollmentForm = async (formData: any) => {
  const response = await axios.post("/students/store", formData);
  return response.data;
};
    