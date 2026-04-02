import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import userService from "../Services/userService";
import "react-toastify/dist/ReactToastify.css";
import "./user.css";
import AddUser from "../adduser/addUser";
import UpdateUser from "../updateuser/updateUser";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Navbar from "../navbar";
import { useNavigate } from "react-router-dom";
import { handleError, handleSuccess } from "../../toast";
import Swal from "sweetalert2";



function User() {
  
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loggedInUser, setLoggedInUser] = useState("");
  const navigate = useNavigate();
 
 // Set logged in user
   useEffect(() => {
     setLoggedInUser(localStorage.getItem("loggedInUser"));
   }, []);
 
   // Logout function
   const handleLogout = () => {
     localStorage.removeItem("token");
     localStorage.removeItem("loggedInUser");
     handleSuccess("User Logout");
 
     setTimeout(() => {
       navigate("/login");
     }, 1000);
   };
 
  const limit = 5;
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await userService.get(
        `/users?page=${currentPage}&limit=${limit}`
      );
      setUsers(response.data?.users || []);
      setTotalPages(response.data?.totalPages || 1);
    } catch (error) {
      toast.error("Failed to fetch users");
      setUsers([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };
const deleteUser = async (userId) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "Do you want to delete this user?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  
  if (!result.isConfirmed) return;

  try {
    await userService.delete(`/delete/user/${userId}`);
    toast.success("User deleted successfully");
    fetchData();
  } catch (error) {
    toast.error("Failed to delete user");
  }
};


  const openEditModal = (user) => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

 
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  
  return (
    <>
      <Navbar handleLogout={handleLogout} loggedInUser={loggedInUser} />
    
      <div className="userTable container mt-4">
        <button
          className="btn btn-primary mb-3"
          onClick={() => setIsAddModalOpen(true)}
        >
          <i className="fas fa-user-plus me-2"></i>
          Add User
        </button>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Password</th>
              <th>Phone Number</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" align="center">
                  Loading...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan="6" align="center">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user._id}>
                  <td>{(currentPage - 1) * limit + index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.password}</td>
                  <td>{user.phone_number}</td>
                  <td>
                    <button
                      className="btn btn-info me-2"
                      onClick={() => openEditModal(user)}
                    >
                      <i className="fas fa-edit me-1"></i> Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => deleteUser(user._id)}
                    >
                      <i className="fas fa-trash me-1"></i> Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <nav aria-label="Page navigation">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage - 1)}
              >
                Previous
              </button>
            </li>

            {[...Array(totalPages)].map((_, i) => (
              <li
                key={i + 1}
                className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(i + 1)}
                >
                  {i + 1}
                </button>
              </li>
            ))}

            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() => handlePageChange(currentPage + 1)}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Add User Modal */}
      <AddUser
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        refreshUsers={fetchData}
      />

      {/* Edit User Modal */}
      {selectedUser && (
        <UpdateUser
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          userData={selectedUser}
          refreshUsers={fetchData}
        />
      )}

      <ToastContainer position="top-right" autoClose={2000}  theme="dark" />
    </>
  );
}

export default User;
