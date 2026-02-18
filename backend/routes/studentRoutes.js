const router = require("express").Router();
const Student = require("../models/Student");

router.post("/", async(req,res)=>{
  const student = new Student(req.body);
  await student.save();
  res.json(student);
});

router.get("/:classId", async(req,res)=>{
  const students = await Student.find({
    classId:req.params.classId
  });

  res.json(students);
});

router.delete("/:id", async(req,res)=>{
  await Student.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

module.exports = router;
