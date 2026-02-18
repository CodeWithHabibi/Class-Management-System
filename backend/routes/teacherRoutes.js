const router = require("express").Router();
const Teacher = require("../models/Teacher");

router.post("/", async(req,res)=>{
  const teacher = new Teacher(req.body);
  await teacher.save();
  res.json(teacher);
});

router.get("/", async(req,res)=>{
  const teachers = await Teacher.find();
  res.json(teachers);
});

router.delete("/:id", async(req,res)=>{
  await Teacher.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

module.exports = router;
