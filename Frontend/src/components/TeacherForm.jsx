import { useState } from "react";

const emptyDegree = {
  type: "Cử nhân",
  school: "",
  major: "",
  year: "",
  isGraduated: true,
};

const initialForm = {
  name: "",
  email: "",
  phoneNumber: "",
  address: "",
  avatar: "",
  identity: "",
  dob: "",
  isActive: true,
  startDate: "",
  teacherPositions: [],
  degrees: [emptyDegree],
};

const TeacherForm = ({ positions, onSubmit, loading }) => {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleDegreeChange = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      degrees: prev.degrees.map((degree, degreeIndex) =>
        degreeIndex === index ? { ...degree, [field]: value } : degree
      ),
    }));
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const addDegree = () => {
    setForm((prev) => ({
      ...prev,
      degrees: [...prev.degrees, { ...emptyDegree }],
    }));
  };

  const removeDegree = (index) => {
    setForm((prev) => ({
      ...prev,
      degrees: prev.degrees.filter((_, degreeIndex) => degreeIndex !== index),
    }));
  };

  const handlePositionsChange = (event) => {
    const { value, checked } = event.target;

    setForm((prev) => ({
      ...prev,
      teacherPositions: checked
        ? [...prev.teacherPositions, value]
        : prev.teacherPositions.filter((positionId) => positionId !== value),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const degrees = form.degrees
      .filter((degree) => degree.type && degree.school)
      .map((degree) => ({
        ...degree,
        year: Number(degree.year) || undefined,
      }));

    await onSubmit({
      name: form.name,
      email: form.email,
      phoneNumber: form.phoneNumber,
      address: form.address,
      avatar: form.avatar,
      identity: form.identity,
      dob: form.dob || undefined,
      isActive: form.isActive,
      startDate: form.startDate || undefined,
      teacherPositions: form.teacherPositions,
      degrees,
    });

    setForm(initialForm);
  };

  return (
    <form className="teacher-form" onSubmit={handleSubmit}>
      <div className="teacher-form-top">
        <div className="illustration-avatar">
          {form.avatar ? <img src={form.avatar} alt="Avatar preview" /> : "GV"}
        </div>
        <label className="upload-box">
          <strong>Upload file</strong>
          <span>Chọn ảnh</span>
          <input type="file" accept="image/*" onChange={handleAvatarChange} />
        </label>
      </div>

      <div className="form-section">
        <div className="section-heading"><span>Thông tin cá nhân</span></div>
        <div className="form-grid two">
          <label>
            Họ và tên
            <input name="name" value={form.name} onChange={handleChange} placeholder="VD: Nguyễn Văn A" required />
          </label>
          <label>
            Ngày sinh
            <input name="dob" type="date" value={form.dob} onChange={handleChange} />
          </label>
          <label>
            Số điện thoại
            <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="Nhập số điện thoại" />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="example@school.edu.vn" required />
          </label>
          <label>
            Số CCCD
            <input name="identity" value={form.identity} onChange={handleChange} placeholder="Nhập số CCCD" />
          </label>
          <label>
            Địa chỉ
            <input name="address" value={form.address} onChange={handleChange} placeholder="Địa chỉ thường trú" />
          </label>
        </div>
      </div>

      <div className="form-section">
        <div className="section-heading"><span>Thông tin công tác</span></div>
        <div className="position-picker">
          <span>Vị trí công tác</span>
          <div className="position-options">
            {positions.map((position) => (
              <label className="position-chip" key={position._id}>
                <input
                  type="checkbox"
                  value={position._id}
                  checked={form.teacherPositions.includes(position._id)}
                  onChange={handlePositionsChange}
                />
                <span>{position.code} - {position.name}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="section-heading"><span>Học vị</span></div>
        <div className="degree-header">
          <span>Bậc</span>
          <span>Trường</span>
          <span>Chuyên ngành</span>
          <span>Tốt nghiệp</span>
          <button type="button" onClick={addDegree}>Thêm</button>
        </div>
        {form.degrees.map((degree, index) => (
          <div className="degree-row" key={index}>
            <label>
              <select value={degree.type} onChange={(event) => handleDegreeChange(index, "type", event.target.value)}>
                <option>Cử nhân</option>
                <option>Thạc sĩ</option>
                <option>Tiến sĩ</option>
                <option>Doctorate</option>
                <option>Master</option>
                <option>Bachelor</option>
              </select>
            </label>
            <label>
              <input value={degree.school} onChange={(event) => handleDegreeChange(index, "school", event.target.value)} placeholder="Tên trường" />
            </label>
            <label>
              <input value={degree.major} onChange={(event) => handleDegreeChange(index, "major", event.target.value)} placeholder="Chuyên ngành" />
            </label>
            <label>
              <input value={degree.year} type="number" onChange={(event) => handleDegreeChange(index, "year", event.target.value)} placeholder="Năm" />
            </label>
            <button className="remove-degree" type="button" onClick={() => removeDegree(index)} disabled={form.degrees.length === 1}>
              Xóa
            </button>
          </div>
        ))}
      </div>

      <div className="form-footer">
        <label className="switch-line">
          <input name="isActive" type="checkbox" checked={form.isActive} onChange={handleChange} />
          Đang công tác
        </label>
        <button className="save-button" type="submit" disabled={loading}>
          {loading ? "Đang lưu..." : "Lưu"}
        </button>
      </div>
    </form>
  );
};

export default TeacherForm;
