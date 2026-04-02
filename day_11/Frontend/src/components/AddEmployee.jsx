 

import { useState } from 'react';
import { successToast, errorToast } from '../utils/toast';
import { useAddEmployee } from '../hooks/employeeQueryHooks';

const AddEmployeeModal = ({ show, handleClose, onEmployeeAdded, addEmployee }) => {

  const [newEmployee, setNewEmployee] = useState({
    name: '',
    profile: '',
    salary: ''
  });

  //React Query Mutation
   
  const addEmployeeMutation = useAddEmployee();

  const handleChange = (e) => {
    setNewEmployee({ ...newEmployee,
   [e.target.name]: e.target.value });
  //  console.log("create a new employee : ", setNewEmployee);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
   addEmployeeMutation.mutate(newEmployee, {
      onSuccess: (data) => {
        successToast(`${newEmployee.name} added successfully!`);
        handleClose(); // Close modal
        setNewEmployee({ name: '', profile: '', salary: '' }); // Reset form
      },
      onError: () => {
        errorToast("Failed to add employee");
      }
    });
  };

  if (!show) return null; // Don't render if modal is hidden

  return (
    <div className="modal show fade d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog" role="document">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Add New Employee</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" name="name" value={newEmployee.name} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Profile</label>
                <input type="text" className="form-control" name="profile" value={newEmployee.profile} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Salary</label>
                <input type="number" className="form-control" name="salary" value={newEmployee.salary} onChange={handleChange} required />
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={handleClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Employee</button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default AddEmployeeModal;