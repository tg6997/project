const Student = require("../models/Student");

exports.getStudentsByClass = async (req, res) => {
  try {
    const { classId } = req.query;
    const students = await Student.find({ classId });
    res.json(students);
  } catch (error) {
    console.error("שגיאה בשליפת תלמידים:", error);
    res.status(500).json({ error: "שגיאה בשליפת התלמידים" });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    console.error("שגיאה ביצירת תלמיד:", error);
    res.status(500).json({ error: "שגיאה ביצירת התלמיד" });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    console.error("שגיאה בעדכון תלמיד:", error);
    res.status(500).json({ error: "שגיאה בעדכון התלמיד" });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
  } catch (error) {
    console.error("שגיאה במחיקת תלמיד:", error);
    res.status(500).json({ error: "שגיאה במחיקת התלמיד" });
  }
};