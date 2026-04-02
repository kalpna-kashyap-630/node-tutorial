import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Swal from 'sweetalert2';
import { successToast,errorToast } from '../utils/toast';
import {ToastContainer,toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect, useState } from 'react';
import { addEmployee, deleteEmployee, getAllEmployee, updateEmployee } from '../api/EmployeeAxiosApi';
import AddEmployeeModal from './AddEmployee';
import EditEmployeeModal from './EditEmployee';

function Employees() {

const [employees, setEmployees] = useState([]);
const [showModal, setShowModal] = useState(false);
const [showEditModal, setShowEditModal] = useState(false);
const [selectedEmployee, setSelectedEmployee] = useState(null);

const handleEdit = (employees) => {
    setSelectedEmployee(employees);
    setShowEditModal(true);
};
 const handleCloseEdit = () => {
    setShowEditModal(false);
    setSelectedEmployee(null);
  };
useEffect(() => {    
    fetchEmployees();
},[]);

const fetchEmployees = async () => {
    try {
        const res = await getAllEmployee();
        setEmployees(res.data);
        console.log("get all employee data", res.data)
    } catch (error) {
        errorToast("Failed to fetch Employees");
    }
}

 // Handle Add Employee button click
  const handleAdd = () => setShowModal(true);
  const handleClose = () => setShowModal(false);
    

 // Handle Delete Employee
const handleDelete = (id, employeeName) => {
    if (!id) return errorToast("Employee id is missing!");
    console.log("delete employee", id,employeeName);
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
        await deleteEmployee(id);
        successToast(`${employeeName} deleted successfully!`);
        fetchEmployees();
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
            <button className="btn btn-primary" 
            onClick={handleAdd} >
              <i className="fas fa-user-plus me-2"></i>
              Add Employee
            </button>
          </div>

          <table className="table table-bordered table-striped text-center shadow">
            <thead className="table-dark">
              <tr >
                <th>Name</th>
                <th>Profile</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
                 {employees.map((emp) => (
                <tr key= {emp._id}>
                <td>{emp.name}</td>
                <td>{emp.profile}</td>
                <td>{emp.salary}</td>
                <td>
                  <button className="btn btn-success btn-sm me-2">
                    <i className="fas fa-edit" onClick={() => handleEdit(emp)}></i>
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
      {/* Add employee Modal */}
       <AddEmployeeModal
        show={showModal}
        handleClose={handleClose}
        onEmployeeAdded={fetchEmployees}
        addEmployee={addEmployee}
      />
         {/* Edit Modal */}
      <EditEmployeeModal
        show={showEditModal}
        handleClose={handleCloseEdit}
        employee={selectedEmployee}
        onEmployeeUpdated={fetchEmployees}
        updateEmployee={updateEmployee}
      />
           {/* Toast container is needed to render toasts */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default Employees;