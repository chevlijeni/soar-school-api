const Student = require('../models/student.model');

exports.create = async (req, res) => {
  const student = await Student.create({
    ...req.body,
    school: req.user.school
  });
  res.status(201).json(student);
};

exports.getAll = async (req, res) => {
  const data = await Student.find({ school: req.user.school })
    .populate('classroom');
  res.json(data);
};

exports.update = async (req, res) => {
  const data = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
};

exports.remove = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
};

// Transfer
exports.transfer = async (req, res) => {
  const { classroom } = req.body;
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { classroom },
    { new: true }
  );
  res.json(student);
};