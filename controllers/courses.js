const coursesModel = require('../models/courses')

exports.getAllcoures = async (req, res) => {
  const coures = await coursesModel.find({}).select("-__v -teacher.__v");
  res.json(coures);
};