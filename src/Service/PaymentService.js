import axios from "axios";
import { serverUrl } from "./RootService";

export const createRazorpayOrder = async (data) => {
  const response = await axios.post(
    `${serverUrl}/payments/create-order`,
    data,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return response;
};

export const verifyPayment = async (paymentData) => {
  const response = await axios.post(
    `${serverUrl}/payments/verify`,
    paymentData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return response;
};
