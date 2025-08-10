import axios from "../utils/axios";

export const storeUser = async (FormData: any) => {
    const response = await axios.post("/users/store", FormData);
    return response.data;
}       