/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import UserForm from "../../components/UserForm/UserForm";
import UserList from "../../components/UserList/UserList";
import "./ManageUsers.css";
import toast from "react-hot-toast";
import { fetchAllUsers } from "../../Service/UserService";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUsersData = async () => {
      try {
        setLoading(true);
        const response = await fetchAllUsers();
        setUsers(response);
      } catch (error) {
        console.log(error);
        toast.error("Unable to fetch Users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsersData();
  }, []);

  return (
    <div className="users-container text-light">
      <div className="left-column">
        <UserForm setUsers={setUsers} />
      </div>
      <div className="right-column">
        <UserList users={users} setUsers={setUsers} />
      </div>
    </div>
  );
};

export default ManageUsers;
