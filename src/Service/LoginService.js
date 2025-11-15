import axios from "axios";
import { serverUrl } from "./RootService";

export const login = async (data) => {
  const response = await axios.post(`${serverUrl}/login`, data);
  return response;
};
