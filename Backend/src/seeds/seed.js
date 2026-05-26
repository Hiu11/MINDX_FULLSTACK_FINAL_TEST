require("dotenv").config();

const connectDB = require("../config/db");
const ROLES = require("../constants/roles");
const Teacher = require("../models/teacher.model");
const TeacherPosition = require("../models/teacherPosition.model");
const User = require("../models/user.model");

const seed = async () => {
  await connectDB();

  await Promise.all([User.deleteMany({}), Teacher.deleteMany({}), TeacherPosition.deleteMany({})]);

  const positions = await TeacherPosition.insertMany([
    {
      name: "Giáo viên Toán",
      code: "GV_TOAN",
      des: "Giảng dạy môn Toán",
    },
    {
      name: "Giáo viên Văn",
      code: "GV_VAN",
      des: "Giảng dạy môn Ngữ văn",
    },
    {
      name: "Tổ trưởng chuyên môn",
      code: "TO_TRUONG",
      des: "Quản lý tổ chuyên môn",
    },
  ]);

  const users = await User.insertMany([
    {
      name: "Nguyễn Văn An",
      email: "an.nguyen@example.com",
      phoneNumber: "0901234567",
      address: "Hà Nội",
      identity: "001200000001",
      dob: "1990-02-12",
      role: ROLES.TEACHER,
    },
    {
      name: "Trần Thị Bình",
      email: "binh.tran@example.com",
      phoneNumber: "0912345678",
      address: "Đà Nẵng",
      identity: "048200000002",
      dob: "1992-08-21",
      role: ROLES.TEACHER,
    },
  ]);

  await Teacher.insertMany([
    {
      userId: users[0]._id,
      code: "1234567890",
      teacherPositions: [positions[0]._id, positions[2]._id],
      startDate: "2020-09-01",
      degrees: [
        {
          type: "Cử nhân",
          school: "Đại học Sư phạm Hà Nội",
          major: "Sư phạm Toán",
          year: 2012,
          isGraduated: true,
        },
      ],
    },
    {
      userId: users[1]._id,
      code: "9876543210",
      teacherPositions: [positions[1]._id],
      startDate: "2021-08-15",
      degrees: [
        {
          type: "Thạc sĩ",
          school: "Đại học Đà Nẵng",
          major: "Ngữ văn",
          year: 2017,
          isGraduated: true,
        },
      ],
    },
  ]);

  console.log("Seed data successfully");
  process.exit(0);
};

seed();

