import axios from "axios";
import { serverUrl } from "./RootService";

export const addCategory = async (category) => {
  const response = await axios.post(
    `${serverUrl}/admin/add/categories`,
    category,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  return response;
};

export const deleteCategory = async (categoryId) => {
  const response = await axios.delete(
    `${serverUrl}/admin/delete/categories/${categoryId}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
  return response;
};

export const fetchCategories = async () => {
  const { data } = await axios.get(`${serverUrl}/category/get/all`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  return data;
};
