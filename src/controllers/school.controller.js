const School = require('../models/school.model');

exports.create = async (req, res) => {
  const school = await School.create(req.body);
  res.status(201).json(school);
};

exports.getAll = async (req, res) => {
  const schools = await School.find();
  res.json(schools);
};

exports.getOne = async (req, res) => {
  const school = await School.findById(req.params.id);
  res.json(school);
};

exports.update = async (req, res) => {
  const school = await School.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(school);
};

exports.remove = async (req, res) => {
  await School.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
};