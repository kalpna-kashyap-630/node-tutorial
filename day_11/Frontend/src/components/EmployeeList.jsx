import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Swal from 'sweetalert2';
import { successToast, errorToast } from '../utils/toast';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import AddEmployeeModal from './AddEmployee';
import EditEmployeeModal from './EditEmployee';

import { useEmployees, useDeleteEmployee } from '../hooks/employeeQueryHooks';

function Employees() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const queryClient = useQueryClient();

  // Fetch employees using TanStack Query
  const { data:employees, isLoading, isError } = useEmployees();

  console.log("GetAll Employee : ",employees);
  

  // Delete employee mutation
  const deleteEmployeeMutation = useDeleteEmployee();

  // Handlers
  const handleAdd = () => setShowAddModal(true);
  const handleCloseAdd = () => setShowAddModal(false);

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setShowEditModal(true);
  };
  const handleCloseEdit = () => {
    setSelectedEmployee(null);
    setShowEditModal(false);
  };

  const handleDelete = (id, name) => {
    Swal.fire({
      title: `Delete ${name}?`,
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteEmployeeMutation.mutate(id, {
          onSuccess: () => {
            successToast(`${name} deleted successfully!`);
            queryClient.invalidateQueries(['employees']); // refresh employee list
          },
          onError: () => {
            errorToast(`Failed to delete ${name}`);
          }
        });
      } // const employees = data?.employees || [];
    });
  };

  if (isLoading) return <p className="text-center">Loading Employees...</p>;
  if (isError) return <p className="text-center text-danger">Error fetching employees</p>;

  return (
    <div className="container-fluid py-5" style={{ backgroundColor: "#edcff7ff", minHeight: "100vh" }}>
      <div className="d-flex justify-content-center">
        <div className="w-75">
          {/* Add Employee Button */}
          <div className="text-start mb-3">
            <button className="btn btn-primary" onClick={handleAdd}>
              <i className="fas fa-user-plus me-2"></i> Add Employee
            </button>
          </div>

          {/* Employee Table */}
          <table className="table table-bordered table-striped text-center shadow">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Profile</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees?.map(emp => (
                <tr key={emp._id}>
                  <td>{emp.name}</td>
                  <td>{emp.profile}</td>
                  <td>{emp.salary}</td>
                  <td>
                    <button className="btn btn-success btn-sm me-2" onClick={() => handleEdit(emp)}>
                      <i className="fas fa-edit"></i>
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp._id, emp.name)}>
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <AddEmployeeModal show={showAddModal} handleClose={handleCloseAdd} />
      <EditEmployeeModal show={showEditModal} handleClose={handleCloseEdit} employee={selectedEmployee} />

      <ToastContainer autoClose={3000} />
    </div>
  );
}

export default Employees;