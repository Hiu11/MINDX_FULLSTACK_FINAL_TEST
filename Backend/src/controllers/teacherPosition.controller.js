const AppError = require("../utils/AppError");
const TeacherPosition = require("../models/teacherPosition.model");

const getTeacherPositions = async (req, res, next) => {
  try {
    const positions = await TeacherPosition.find({ isDeleted: false }).sort({ createdAt: -1 });

    res.json({
      data: positions,
    });
  } catch (error) {
    next(error);
  }
};

const createTeacherPosition = async (req, res, next) => {
  try {
    const { name, code, des, isActive } = req.body;

    if (!name || !code) {
      throw new AppError("Tên vị trí và mã vị trí là bắt buộc", 400);
    }

    const existedPosition = await TeacherPosition.findOne({
      code: code.trim().toUpperCase(),
    });

    if (existedPosition) {
      throw new AppError("Mã vị trí công tác đã tồn tại", 409);
    }

    const position = await TeacherPosition.create({
      name,
      code,
      des,
      isActive,
    });

    res.status(201).json({
      message: "Tạo vị trí công tác thành công",
      data: position,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTeacherPositions,
  createTeacherPosition,
};

