const User = require('../models/User');

// Get all students for the counselor dashboard
exports.getStudents = async (req, res) => {
  try {
    // Filter by 'user' role as defined in your schema
    const students = await User.find({ role: 'user' })
      .select('full_name college username age created_at questionnaire_data')
      .sort({ created_at: -1 });
    
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: "Error fetching student list", error });
  }
};

// Get a single student's full Soul Check details
exports.getStudentDetails = async (req, res) => {
  try {
    const student = await User.findById(req.params.id);
    if (!student || student.role !== 'user') {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: "Error fetching profile", error });
  }
};