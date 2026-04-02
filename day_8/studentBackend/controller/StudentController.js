const { params, router } = require('../app');
const Student = require('../model/StudentModel');



//create student
exports.createStudent = async (req, res) =>{
    try {
        const student = await Student.create(req.body);
        console.log('create student - ', req.body);
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

// Get all students
exports. getAllStudents = async (req,res) => {
    try {
        const students = await Student.find();
        console.log(students);
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

// Get student by id
exports. getStudentById = async (req,res) => {
    try {
        console.log("getStudentById");
        
         const student = await Student.findById(req.params.id);
         console.log('find student with id -- ', req.params.id);
         console.log("student",student)
         if(!student) {
            return res.status(404).json({message:"Student not found"});
         }
         res.status(200).json(student);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

// update student
exports. updateStudent = async (req,res) => {
    try {
       console.log("updateStudent")
       const student = await Student.findByIdAndUpdate(req.params.id, req.body,{
        new:true, runValidators:true
       });
       console.log("update student with id - ", req.params.id)
       console.log('student',student);

       if (!student) {
        return res.status(404).json({message: "Student not found"});
       }
       res.status(200).json(student);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};
//delete student
exports. deleteStudent = async (req,res) => {
    try {
          console.log("deleteStudent")
          const student = await Student.findByIdAndDelete(req.params.id);
          console.log("get student with id  for deleting data ", req.params.id);
          if(!student) {
            return res.status(404).json({message: "Student not found for deleting data"});
          }
          res.status(200).json(
            {message: 'data successfully deleted'});
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};