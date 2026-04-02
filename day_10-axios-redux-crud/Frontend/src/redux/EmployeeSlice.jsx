import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addEmployee, deleteEmployee, getAllEmployee, updateEmployee } from "../api/EmployeeAxiosApi";




//Get all Employees
export const fetchEmployees = createAsyncThunk(
"employees/fetchEmployees",
  async () => {
    const res = await getAllEmployee();
    return res.data;
  }
);

//Add Employee
export const createEmployee = createAsyncThunk(
  "employees/createEmployee",
  async (employeeData) => {
    const res = await addEmployee(employeeData);
    return res.data;
  }
);

//update Employee
export const EditEmployee = createAsyncThunk(
  "employees/editEmployee",
  async ({id, data}) => {
     const res = await updateEmployee(id,data);
     return res.data;
  }
);

//Delete Employee
export const deleteEmloyee = createAsyncThunk(
  "employees/deleteEmloyee",
  async(id) => {
    await deleteEmployee(id);
    return id;
  }
);


const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    employees: [],
    loading: false,
    error:null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
    //Fetch
    .addCase(fetchEmployees.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchEmployees.fulfilled, (state, action) => {
      state.loading = false;
      state.employees = action.payload;
    })
    .addCase(fetchEmployees.rejected, (state) => {
      state.loading = false;
      state.error = "Failed to fetch employees";
    })

    //Add
    .addCase(createEmployee.fulfilled, (state,action) => {
      state.employees.push(action.payload);
    })
    
    //Update
    .addCase(EditEmployee.fulfilled, (state, action) => {
  const index = state.employees.findIndex(
    (emp) => emp._id === action.payload._id
  );
  if (index !== -1) {
    state.employees[index] = action.payload;
  }
})

    //Delete
    .addCase(deleteEmloyee.fulfilled, (state, action) => {

      state.employees = state.employees.filter(
        (emp) => emp._id !== action.payload
      );
    });
  },
});

export default employeeSlice.reducer;

