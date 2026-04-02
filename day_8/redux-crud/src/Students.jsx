import 'bootstrap/dist/css/bootstrap.min.css'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from "react-redux"
import { setStudent } from "./redux/studentSlice"
import CreateStudent from './createStudent'

function Student() {

  const dispatch = useDispatch()
  const students = useSelector(state => state.students.students)

  const [showModal, setShowModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/students');
        dispatch(setStudent(response.data));
      } catch (err) {
        console.log(err)
      }
    }
    fetchData();
  }, [dispatch])



  return (
    <>
      <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
        <div className='w-50 bg-white rounded p-3'>

          {/* Add Button */}
          <button
            className="btn btn-primary btn-sm mb-3"
            onClick={() => setShowModal(true)}
          >
            <i className="fa fa-plus me-2"></i>
            Add New Student
          </button>

          <table className='table'>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Phone Number</th>
                <th>Course</th>
                <th>Fees</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {students && students.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.address}</td>
                  <td>{student.phone_number}</td>
                  <td>{student.course}</td>
                  <td>{student.fees}</td>
                  <td>
                    <button
                      className='btn btn-success btn-sm me-2'
                      onClick={() => {
                        setSelectedStudent(student);
                        setShowUpdateModal(true);
                      }}
                    >
                      <i className="fa fa-edit me-1"></i> Edit
                    </button>

                    <button className='btn btn-danger btn-sm'>
                      <i className="fa fa-trash me-1"></i> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
      <CreateStudent
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSave={(data) => {
          console.log("Saved:", data);
          setShowModal(false);
        }}
      />
    </>
  )
}

export default Student;