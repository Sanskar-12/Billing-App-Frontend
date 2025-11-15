import axios from "axios";
import { serverUrl } from "./RootService";

export const latestOrders = async () => {
  const { data } = await axios.get(`${serverUrl}/orders/latest`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return data;
};

export const createOrder = async (order) => {
  console.log(order);
  const response = await axios.post(`${serverUrl}/orders`, order, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return response;
};

export const deleteOrder = async (id) => {
  const response = await axios.delete(`${serverUrl}/orders/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return response;
};
