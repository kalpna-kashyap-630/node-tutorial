import axios from "axios"


const API_URL = "http://localhost:3000/api/employee";

//Get all Employees
export const getAllEmployee = async () => {
    return await axios.get(API_URL);
};

// Get employee for edit 
export const getEmployeeById = async (id) => {
    return await axios.get(`${API_URL}/${id}`);
};

//Add Employee
export const addEmployee = async (employeeData) => {
    console.log("Add New Employee", employeeData);
    return await axios.post(API_URL,employeeData);
};

export const updateEmployee = async (id, employeeData) => {
    return await axios.put(`${API_URL}/${id}`, employeeData);
};

//Delete Employee
export const deleteEmployee = async (id) => {
    console.log("delete employee", id);
    return await axios.delete(`${API_URL}/${id}`);
}