import axios from "axios";
import { serverUrl } from "./RootService";

export const fetchDashboardData = async () => {
  const { data } = await axios.get(`${serverUrl}/dashboard`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return data;
};
