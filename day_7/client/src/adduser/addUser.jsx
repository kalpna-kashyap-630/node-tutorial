import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./addUser.css";
import SubmitLoader from '../loader';

function AddUser({ isOpen, onClose, refreshUsers }) {
  const initialState = {
    name: "",
    email: "",
    password: "",
    phone_number: ""
  };

  const [user, setUser] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setUser(initialState);
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    let newErrors = {};
    if (!user.name.trim()) newErrors.name = "Name is required";
    if (!user.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(user.email)) newErrors.email = "Invalid email";
    if (!user.password.trim()) newErrors.password = "Password required";
    else if (user.password.length < 6) newErrors.password = "Minimum 6 characters";
    if (!user.phone_number.trim()) newErrors.phone_number = "Phone required";
    else if (!/^[0-9]{10}$/.test(user.phone_number)) newErrors.phone_number = "Must be 10 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const SubmitForm = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix errors");
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve)=> setTimeout(resolve, 2000));
      await axios.post("http://localhost:8000/api/user", user);
      toast.success("User created successfully");
      refreshUsers();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="modalOverlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modalContent">
        <div className="modalHeader">
          <h3>Add New User</h3>
          <button className="closeBtn" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={SubmitForm}>
          <div className="inputGroup">
            <label>Name:</label>
            <input name="name" value={user.name} onChange={inputHandler} />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div className="inputGroup">
            <label>Email:</label>
            <input name="email" value={user.email} onChange={inputHandler} />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <div className="inputGroup">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={user.password}
              onChange={inputHandler}
            />
            {errors.password && <p className="error">{errors.password}</p>}
          </div>

          <div className="inputGroup">
            <label>Phone Number:</label>
            <input
              name="phone_number"
              value={user.phone_number}
              onChange={inputHandler}
            />
            {errors.phone_number && <p className="error">{errors.phone_number}</p>}
          </div>
{/* 
          <button type="submit" disabled={isSubmitting} className="btn btn-primary w-100">
            {isSubmitting ? "Submitting..." : "Submit"}
          </button> */}
             <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-100"
          >
            {isSubmitting ? (
            
             <div >
              <span> Submitting...</span>
                <SubmitLoader loading={isSubmitting} /></div>  
               
            
            ) : (
              'Submit'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddUser;
