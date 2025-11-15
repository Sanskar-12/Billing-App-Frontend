import axios from "axios";
import { serverUrl } from "./RootService";

export const addItem = async (data) => {
  const response = await axios.post(`${serverUrl}/admin/items`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return response;
};

export const deleteItem = async (itemId) => {
  const response = await axios.delete(`${serverUrl}/admin/item/${itemId}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return response;
};

export const fetchAllItems = async () => {
  const { data } = await axios.get(`${serverUrl}/items`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return data;
};
