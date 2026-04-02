const Employe = require('../models/ employe');


//post api 

exports.createEmploye = async (req, res) =>{
    try {
        const employee = await Employe.create(req.body);
        console.log('create employee - ', req.body);
        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};


// GET ALL
exports.getAllEmployes = async (req, res) => {
    try {
        const employees = await Employe.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET BY ID
exports.getEmployeById = async (req, res) => {
    try {
        const employee = await Employe.findById(req.params.id);
        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE
exports.updateEmploye = async (req, res) => {
    try {
        const employee = await Employe.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// DELETE EMPLOYEE
exports.deleteEmploye = async (req, res) => {
  try {

    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: "Employee ID is required" });
    }

    const deleteEmploye = await Employe.findByIdAndDelete(id);

    if (!deleteEmploye) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({
      message: "Employee deleted successfully",
      data: deleteEmploye
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
