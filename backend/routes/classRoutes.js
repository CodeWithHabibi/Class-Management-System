const router = require("express").Router();
const Class = require("../models/Class");
const Student = require("../models/Student");

router.post("/", async(req,res)=>{
  const newClass = new Class(req.body);
  await newClass.save();
  res.json(newClass);
});

router.get("/", async(req,res)=>{
  const classes = await Class.find().populate("teacherId");

  const result = await Promise.all(
    classes.map(async(c)=>{
      const count = await Student.countDocuments({classId:c._id});
      return {...c._doc,totalStudents:count};
    })
  );

  res.json(result);
});

// Update Class (Assign Teacher)
router.put("/:id", async (req,res)=>{
  const updatedClass = await Class.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new:true }
  );

  res.json(updatedClass);
});


router.delete("/:id", async(req,res)=>{
  await Student.updateMany(
    {classId:req.params.id},
    {classId:null}
  );

  await Class.findByIdAndDelete(req.params.id);
  res.json("Class Deleted");
});

module.exports = router;
