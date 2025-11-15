import axios from "axios";
import { serverUrl } from "./RootService";

export const createUser = async (data) => {
  const response = await axios.post(`${serverUrl}/admin/register/user`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return response;
};

export const deleteUser = async (userId) => {
  const response = await axios.delete(`${serverUrl}/admin/users/${userId}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return response;
};

export const fetchAllUsers = async () => {
  const { data } = await axios.get(`${serverUrl}/admin/users`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return data;
};
