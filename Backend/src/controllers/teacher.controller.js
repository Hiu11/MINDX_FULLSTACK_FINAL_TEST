const AppError = require("../utils/AppError");
const ROLES = require("../constants/roles");
const Teacher = require("../models/teacher.model");
const TeacherPosition = require("../models/teacherPosition.model");
const User = require("../models/user.model");
const generateTeacherCode = require("../utils/generateTeacherCode");

const formatTeacher = (teacher) => ({
  _id: teacher._id,
  code: teacher.code,
  isActive: teacher.isActive,
  startDate: teacher.startDate,
  endDate: teacher.endDate,
  name: teacher.userId?.name,
  email: teacher.userId?.email,
  phoneNumber: teacher.userId?.phoneNumber,
  address: teacher.userId?.address,
  avatar: teacher.userId?.avatar,
  identity: teacher.userId?.identity,
  dob: teacher.userId?.dob,
  teacherPositions: teacher.teacherPositions,
  degrees: teacher.degrees,
});

const getTeachers = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.max(Number(req.query.limit) || 10, 1);
    const skip = (page - 1) * limit;

    const filter = { isDeleted: false };

    const [teachers, total] = await Promise.all([
      Teacher.find(filter)
        .populate("userId", "name email phoneNumber address avatar identity dob")
        .populate("teacherPositions", "name code des isActive")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Teacher.countDocuments(filter),
    ]);

    res.json({
      data: teachers.map(formatTeacher),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(Math.ceil(total / limit), 1),
      },
    });
  } catch (error) {
    next(error);
  }
};

const createTeacher = async (req, res, next) => {
  try {
    const {
      name,
      email,
      phoneNumber,
      address,
      avatar,
      identity,
      dob,
      isActive,
      startDate,
      endDate,
      teacherPositions = [],
      degrees = [],
    } = req.body;

    if (!name || !email) {
      throw new AppError("Tên giáo viên và email là bắt buộc", 400);
    }

    const existedUser = await User.findOne({ email: email.trim().toLowerCase() });

    if (existedUser) {
      throw new AppError("Email đã tồn tại", 409);
    }

    const cleanPositionIds = teacherPositions.filter(Boolean);

    if (cleanPositionIds.length > 0) {
      const positionCount = await TeacherPosition.countDocuments({
        _id: { $in: cleanPositionIds },
        isDeleted: false,
      });

      if (positionCount !== cleanPositionIds.length) {
        throw new AppError("Vị trí công tác không hợp lệ", 400);
      }
    }

    const user = await User.create({
      name,
      email,
      phoneNumber,
      address,
      avatar,
      identity,
      dob,
      role: ROLES.TEACHER,
    });

    const code = await generateTeacherCode();

    const teacher = await Teacher.create({
      userId: user._id,
      isActive,
      code,
      startDate,
      endDate,
      teacherPositions: cleanPositionIds,
      degrees,
    });

    const createdTeacher = await Teacher.findById(teacher._id)
      .populate("userId", "name email phoneNumber address avatar identity dob")
      .populate("teacherPositions", "name code des isActive");

    res.status(201).json({
      message: "Tạo giáo viên thành công",
      data: formatTeacher(createdTeacher),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTeachers,
  createTeacher,
};
