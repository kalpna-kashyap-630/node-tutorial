import { useState, useEffect } from "react";
import { successToast, errorToast } from "../utils/toast";
import { useDispatch } from "react-redux";
import { EditEmployee } from "../redux/EmployeeSlice";

const EditEmployeeModal = ({ show, handleClose, employee, onEmployeeUpdated }) => {

  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    profile: "",
    salary: ""
  });

  // Populate form when employee changes
  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || "",
        profile: employee.profile || "",
        salary: employee.salary || ""
      });
    }
  }, [employee]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await dispatch(
        EditEmployee({
          id: employee._id,
          data: formData
        })
      ).unwrap();

      successToast(`${formData.name} updated successfully!`);

      if (onEmployeeUpdated) {
        onEmployeeUpdated();
      }

      handleClose();

    } catch (error) {
      errorToast("Failed to update employee");
      console.error(error);
    }
  };

  if (!show || !employee) return null;

  return (
    <div className="modal show fade d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Edit Employee</h5>
            <button
              type="button"
              className="btn-close"
              onClick={handleClose}
            ></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">

              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Profile</label>
                <input
                  type="text"
                  className="form-control"
                  name="profile"
                  value={formData.profile}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Salary</label>
                <input
                  type="number"
                  className="form-control"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="modal-footer">

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClose}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Update Employee
              </button>

            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default EditEmployeeModal;