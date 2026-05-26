import { useState } from "react";

const initialForm = {
  name: "",
  code: "",
  des: "",
  isActive: true,
};

const PositionForm = ({ onSubmit, loading }) => {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit({
      ...form,
      code: form.code.trim().toUpperCase(),
    });
    setForm(initialForm);
  };

  return (
    <form className="position-form" onSubmit={handleSubmit}>
      <label>
        Mã
        <input name="code" value={form.code} onChange={handleChange} required autoFocus />
      </label>
      <label>
        Tên
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        Mô tả
        <textarea name="des" value={form.des} onChange={handleChange} rows="4" />
      </label>
      <div>
        <span className="field-title">Trạng thái</span>
        <div className="segmented">
          <button
            className={form.isActive ? "selected" : ""}
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, isActive: true }))}
          >
            Hoạt động
          </button>
          <button
            className={!form.isActive ? "selected" : ""}
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, isActive: false }))}
          >
            Ngừng
          </button>
        </div>
      </div>
      <button className="save-button compact" type="submit" disabled={loading}>
        {loading ? "Đang lưu..." : "Lưu"}
      </button>
    </form>
  );
};

export default PositionForm;
