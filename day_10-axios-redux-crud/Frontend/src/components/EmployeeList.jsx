import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Swal from 'sweetalert2';
import { successToast, errorToast } from '../utils/toast';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect, useState } from 'react';

import AddEmployeeModal from './AddEmployee';
import EditEmployeeModal from './EditEmployee';

import { useDispatch, useSelector } from 'react-redux';
import { fetchEmployees, deleteEmloyee } from "../redux/EmployeeSlice";

function Employees() {

  const dispatch = useDispatch();
  const { employees, loading } = useSelector((state) => state.employees);

  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);


  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);


  const handleEdit = (emp) => {
    setSelectedEmployee(emp);
    setShowEditModal(true);
  };

  const handleCloseEdit = () => {
    setShowEditModal(false);
    setSelectedEmployee(null);
  };


  const handleDelete = (id, employeeName) => {

    Swal.fire({
      title: `Delete ${employeeName}?`,
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {

      if (result.isConfirmed) {

        try {
          await dispatch(deleteEmloyee(id));
          successToast(`${employeeName} deleted successfully!`);
        } catch (error) {
          errorToast("Failed to Delete Employee");
        }

      }

    });

  };


  return (
    <div className="container-fluid py-5" style={{ backgroundColor: "#edcff7ff", minHeight: "100vh" }}>

      <div className="d-flex justify-content-center">
        <div className="w-75">

          <div className="text-start mb-3">
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <i className="fas fa-user-plus me-2"></i>
              Add Employee
            </button>
          </div>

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

              {employees.map((emp) => (

                <tr key={emp._id}>

                  <td>{emp.name}</td>
                  <td>{emp.profile}</td>
                  <td>{emp.salary}</td>

                  <td>

                    <button className="btn btn-success btn-sm me-2"
                      onClick={() => handleEdit(emp)}>
                      <i className="fas fa-edit"></i>
                    </button>

                    <button className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(emp._id, emp.name)}>
                      <i className="fas fa-trash"></i>
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      </div>

      <AddEmployeeModal
        show={showModal}
        handleClose={() => setShowModal(false)}
      />

      <EditEmployeeModal
        show={showEditModal}
        handleClose={handleCloseEdit}
        employee={selectedEmployee}
      />

      <ToastContainer autoClose={3000} />

    </div>
  );
}

export default Employees;