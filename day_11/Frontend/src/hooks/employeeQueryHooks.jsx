import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addEmployee, deleteEmployee, getAllEmployee, getEmployeeById, updateEmployee } from '../api/EmployeeAxiosApi'


// Get all employees
export const useEmployees = () => {  
  return useQuery({
    queryKey: ['employees'],
    queryFn: async () => {
      const res = await getAllEmployee();
      return res.data; 
    }
  });
};

// Get single employee
export const useEmployee = (id) => {
  return useQuery({
    queryKey: ['employee', id],
    queryFn: () => getEmployeeById(id),
    enabled: !!id
  });
};

// Add employee
export const useAddEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    }
  });
};

// Update employee
export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateEmployee(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    }
  });
};

// Delete employee
export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => deleteEmployee(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
    }
  });
};