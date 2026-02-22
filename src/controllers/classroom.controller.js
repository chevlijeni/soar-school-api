const Classroom = require('../models/classroom.model');

exports.create = async (req, res) => {
  try {
    const data = req.body;

    // attach school from logged user
    data.school = req.user.school;

    const classroom = await Classroom.create(data);

    res.status(201).json(classroom);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getAll = async (req, res) => {
  const data = await Classroom.find({ school: req.user.school });
  res.json(data);
};

exports.update = async (req, res) => {
  const data = await Classroom.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(data);
};

exports.remove = async (req, res) => {
  await Classroom.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
};