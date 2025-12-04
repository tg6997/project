const Class = require("../models/Class");
const Student = require("../models/Student");

exports.getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (error) {
    console.error("שגיאה בשליפת כיתות:", error);
    res.status(500).json({ error: "שגיאה בשליפת הכיתות" });
  }
};

exports.createClass = async (req, res) => {
  try {
    const newClass = await Class.create(req.body);
    res.status(201).json(newClass);
  } catch (error) {
    console.error("שגיאה ביצירת כיתה:", error);
    res.status(500).json({ error: "שגיאה ביצירת הכיתה" });
  }
};

exports.updateClass = async (req, res) => {
  try {
    const updated = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    console.error("שגיאה בעדכון כיתה:", error);
    res.status(500).json({ error: "שגיאה בעדכון הכיתה" });
  }
};

exports.deleteClass = async (req, res) => {
  try {
    // מוחק את כל התלמידים של הכיתה הזו
    await Student.deleteMany({ classId: req.params.id });
    
    // מוחק את הכיתה
    await Class.findByIdAndDelete(req.params.id);
    
    res.sendStatus(204);
  } catch (error) {
    console.error("שגיאה במחיקת כיתה:", error);
    res.status(500).json({ error: "שגיאה במחיקת הכיתה" });
  }
};