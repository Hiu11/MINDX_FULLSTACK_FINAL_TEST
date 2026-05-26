require("dotenv").config();

const fs = require("fs");
const path = require("path");
const connectDB = require("../config/db");
const Teacher = require("../models/teacher.model");
const TeacherPosition = require("../models/teacherPosition.model");
const User = require("../models/user.model");

const dataDir = path.join(__dirname, "..", "data");

const parseMongoExportValue = (value) => {
  if (Array.isArray(value)) {
    return value.map(parseMongoExportValue);
  }

  if (value && typeof value === "object") {
    if (value.$oid) {
      return value.$oid;
    }

    if (value.$date) {
      return new Date(value.$date);
    }

    return Object.keys(value).reduce((result, key) => {
      result[key] = parseMongoExportValue(value[key]);
      return result;
    }, {});
  }

  return value;
};

const readJson = (fileName) => {
  const raw = fs.readFileSync(path.join(dataDir, fileName), "utf-8");
  return JSON.parse(raw).map(parseMongoExportValue);
};

const importMockData = async () => {
  await connectDB();

  const users = readJson("school.users.json").map((user) => ({
    ...user,
    email: user.email || `${user._id}@mock.local`,
    isDeleted: false,
  }));
  const teachers = readJson("school.teachers.json").map((teacher) => ({
    ...teacher,
    isDeleted: false,
    teacherPositions: teacher.teacherPositions || teacher.teacherPositionsId || [],
  }));
  const teacherPositions = readJson("school.teacherpositions.json").map((position) => ({
    ...position,
    isDeleted: false,
  }));

  await Promise.all([User.deleteMany({}), Teacher.deleteMany({}), TeacherPosition.deleteMany({})]);

  await User.insertMany(users);
  await TeacherPosition.insertMany(teacherPositions);
  await Teacher.insertMany(teachers);

  console.log(`Imported ${users.length} users`);
  console.log(`Imported ${teacherPositions.length} teacher positions`);
  console.log(`Imported ${teachers.length} teachers`);
  console.log("Mock data import completed");
  process.exit(0);
};

importMockData().catch((error) => {
  console.error(error);
  process.exit(1);
});
