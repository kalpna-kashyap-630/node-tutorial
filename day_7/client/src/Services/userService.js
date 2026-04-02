
import axios from "axios";

const userService = axios.create({
  baseURL:"http://localhost:8000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 1000,
});


export const getUsers = () => get("/users");
export const getUser = () => get(`/user/${id}`);
export const postUsers = (data) => post("user", data);
export const putUsers = (id, data) => put(`/update/user/${id}`, data);
export const deleteUser = (id) => remove(`/delete/user/${id}`);

export default userService;
