const Teacher = require("../models/teacher.model");

const generateTeacherCode = async () => {
  let code;
  let existedTeacher;

  do {
    code = String(Math.floor(1000000000 + Math.random() * 9000000000));
    existedTeacher = await Teacher.findOne({ code });
  } while (existedTeacher);

  return code;
};

module.exports = generateTeacherCode;

