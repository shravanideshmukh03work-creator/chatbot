const College = require('../models/College');
const firebaseService = require('../services/firebaseService');

// @route   GET /api/colleges/search
// @desc    Search colleges by location, budget, marks, course
exports.searchColleges = async (req, res) => {
  const { location, budget, marks, course, type } = req.query;
  let query = {};

  if (location) query['location.city'] = { $regex: location, $options: 'i' };
  if (type) query.type = type;
  if (course) query['courses.name'] = { $regex: course, $options: 'i' };
  if (budget) query['courses.fees'] = { $lte: parseInt(budget) };
  if (marks) query['courses.cutoff'] = { $lte: parseFloat(marks) };

  try {
    const colleges = await College.find(query).sort({ ranking: 1 });
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ msg: 'Server Error', error: error.message });
  }
};

// @route   GET /api/colleges/:id
// @desc    Get full college details
exports.getCollegeById = async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ msg: 'College not found' });
    res.json(college);
  } catch (error) {
    res.status(500).json({ msg: 'Server Error', error: error.message });
  }
};

// @route   POST /api/colleges/compare
// @desc    Compare multiple colleges
exports.compareColleges = async (req, res) => {
  const { ids } = req.body;
  if (!ids || !Array.isArray(ids)) return res.status(400).json({ msg: 'Invalid IDs provided' });

  try {
    const colleges = await College.find({ _id: { $in: ids } });
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ msg: 'Server Error', error: error.message });
  }
};

// @route   POST /api/colleges/admin/add
// @desc    Add new college (Admin only)
exports.addCollege = async (req, res) => {
  try {
    const newCollege = new College(req.body);
    const college = await newCollege.save();

    // Notify users about new college if status is open
    if (college.admissionStatus === 'Open') {
      firebaseService.sendNotification(
        'college_discovery',
        'New College Added!',
        `${college.name} is now open for admissions. Check it out!`
      );
    }

    res.json(college);
  } catch (error) {
    res.status(500).json({ msg: 'Server Error', error: error.message });
  }
};
