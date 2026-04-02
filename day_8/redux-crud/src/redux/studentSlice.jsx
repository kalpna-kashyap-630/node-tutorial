import {createSlice} from "@reduxjs/toolkit";



const studentSlice = createSlice({
    name: "students",
    initialState: {
        students: []
    },
    reducers: {
        
        setStudent : (state, action) => {
            state.students = action.payload.map(student => {
                return {id: student._id, name: student.name, email: student.email,
                    address:student.address, phone_number: student.phone_number,
                    course: student.course, fees: student.fees
                }
            })
        }
    }
})

export const {setStudent} = studentSlice.actions;
export default studentSlice.reducer;