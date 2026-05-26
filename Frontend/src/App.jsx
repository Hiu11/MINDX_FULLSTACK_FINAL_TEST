import { useEffect, useMemo, useState } from "react";
import { GraduationCap } from "lucide-react";
import Drawer from "./components/Drawer";
import PositionForm from "./components/PositionForm";
import TeacherForm from "./components/TeacherForm";
import { createTeacher, getTeachers } from "./services/teacherService";
import {
  createTeacherPosition,
  getTeacherPositions,
} from "./services/teacherPositionService";

const getErrorMessage = (error) => {
  return error.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại";
};

const getBestDegree = (degrees = []) => {
  if (!degrees.length) {
    return "Chưa cập nhật";
  }

  const degree = degrees[0];
  return `Bậc: ${degree.type || "N/A"}\nChuyên ngành: ${degree.major || "N/A"}`;
};

const App = () => {
  const [activeTab, setActiveTab] = useState("teachers");
  const [teachers, setTeachers] = useState([]);
  const [positions, setPositions] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [keyword, setKeyword] = useState("");
  const [teacherDrawerOpen, setTeacherDrawerOpen] = useState(false);
  const [positionDrawerOpen, setPositionDrawerOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const filteredTeachers = useMemo(() => {
    const search = keyword.trim().toLowerCase();
    if (!search) {
      return teachers;
    }

    return teachers.filter((teacher) => {
      return [teacher.code, teacher.name, teacher.email, teacher.phoneNumber, teacher.address]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(search));
    });
  }, [teachers, keyword]);

  const fetchTeachers = async (page = pagination.page) => {
    setLoading(true);
    setError("");

    try {
      const response = await getTeachers({
        page,
        limit: pagination.limit,
      });

      setTeachers(response.data.data || []);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleLimitChange = async (event) => {
    const nextLimit = Number(event.target.value);
    setPagination((prev) => ({ ...prev, page: 1, limit: nextLimit }));
    setLoading(true);
    setError("");

    try {
      const response = await getTeachers({
        page: 1,
        limit: nextLimit,
      });

      setTeachers(response.data.data || []);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const fetchPositions = async () => {
    setError("");

    try {
      const response = await getTeacherPositions();
      setPositions(response.data.data || []);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  useEffect(() => {
    fetchTeachers(1);
    fetchPositions();
  }, []);

  const handleCreateTeacher = async (payload) => {
    setSubmitting(true);
    setMessage("");
    setError("");

    try {
      await createTeacher(payload);
      setMessage("Tạo giáo viên thành công");
      setTeacherDrawerOpen(false);
      await fetchTeachers(1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreatePosition = async (payload) => {
    setSubmitting(true);
    setMessage("");
    setError("");

    try {
      await createTeacherPosition(payload);
      setMessage("Tạo vị trí công tác thành công");
      setPositionDrawerOpen(false);
      await fetchPositions();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const refreshCurrentTab = () => {
    if (activeTab === "teachers") {
      fetchTeachers(pagination.page);
    } else {
      fetchPositions();
    }
  };

  return (
    <div className="school-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo" aria-label="School System logo">
            <GraduationCap size={24} strokeWidth={2.2} />
          </div>
          <div>
            <strong>School System</strong>
            <span>Admin</span>
          </div>
        </div>
        <nav className="side-nav">
          <button type="button">Thống kê</button>
          <button type="button">Lớp học</button>
          <button type="button">Học sinh</button>
          <button
            className={activeTab === "teachers" ? "active" : ""}
            type="button"
            onClick={() => setActiveTab("teachers")}
          >
            Giáo viên
          </button>
          <button
            className={activeTab === "positions" ? "active" : ""}
            type="button"
            onClick={() => setActiveTab("positions")}
          >
            Vị trí công tác
          </button>
        </nav>
      </aside>

      <main className="workspace">
        <header className="app-header">
          <div>
            <p className="crumb">{activeTab === "teachers" ? "Giáo viên" : "Dữ liệu / Vị trí công tác"}</p>
            <h1>{activeTab === "teachers" ? "Danh sách giáo viên" : "Danh sách vị trí công tác"}</h1>
          </div>
          <div className="admin-card">
            <span className="avatar">A</span>
            <div>
              <strong>Admin</strong>
              <small>ADMIN</small>
            </div>
          </div>
        </header>

        {(message || error) && (
          <div className={error ? "toast error" : "toast success"}>{error || message}</div>
        )}

        {activeTab === "teachers" ? (
          <section className="content-card">
            <div className="card-tools">
              <label className="search-box">
                <span>⌕</span>
                <input
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="Tìm kiếm thông tin"
                />
              </label>
              <button className="ghost-button" type="button" onClick={refreshCurrentTab}>
                Tải lại
              </button>
              <button className="dark-button" type="button" onClick={() => setTeacherDrawerOpen(true)}>
                Tạo mới
              </button>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Mã</th>
                    <th>Giáo viên</th>
                    <th>Trình độ cao nhất</th>
                    <th>Bộ môn</th>
                    <th>TT Công tác</th>
                    <th>Địa chỉ</th>
                    <th>Trạng thái</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="8" className="empty">Đang tải dữ liệu...</td>
                    </tr>
                  ) : filteredTeachers.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="empty">Chưa có giáo viên</td>
                    </tr>
                  ) : (
                    filteredTeachers.map((teacher) => (
                      <tr key={teacher._id}>
                        <td className="code-cell">{teacher.code}</td>
                        <td className="teacher-cell">
                          <div className="teacher-photo">
                            {teacher.avatar ? <img src={teacher.avatar} alt={teacher.name} /> : teacher.name?.charAt(0) || "G"}
                          </div>
                          <div>
                            <strong>{teacher.name}</strong>
                            <span>{teacher.email}</span>
                            <span>{teacher.phoneNumber}</span>
                          </div>
                        </td>
                        <td className="pre-line">{getBestDegree(teacher.degrees)}</td>
                        <td className="muted">N/A</td>
                        <td>
                          {teacher.teacherPositions?.length
                            ? teacher.teacherPositions.map((position) => position.name).join(", ")
                            : "Chưa cập nhật"}
                        </td>
                        <td>{teacher.address || "Chưa cập nhật"}</td>
                        <td>
                          <span className={teacher.isActive ? "status active" : "status"}>
                            {teacher.isActive ? "Đang công tác" : "Ngừng"}
                          </span>
                        </td>
                        <td>
                          <button
                            className="detail-button"
                            type="button"
                            onClick={() => setSelectedTeacher(teacher)}
                          >
                            Chi tiết
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <span>Tổng: {pagination.total}</span>
              <button
                type="button"
                disabled={pagination.page <= 1}
                onClick={() => fetchTeachers(pagination.page - 1)}
              >
                ‹
              </button>
              {Array.from({ length: pagination.totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  className={page === pagination.page ? "page-active" : ""}
                  type="button"
                  onClick={() => fetchTeachers(page)}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => fetchTeachers(pagination.page + 1)}
              >
                ›
              </button>
              <select className="limit-select" value={pagination.limit} onChange={handleLimitChange}>
                <option value="10">10 dòng/trang</option>
                <option value="20">20 dòng/trang</option>
                <option value="50">50 dòng/trang</option>
                <option value="100">100 dòng/trang</option>
              </select>
            </div>
          </section>
        ) : (
          <section className="content-card">
            <div className="card-tools">
              <button className="ghost-button" type="button" onClick={refreshCurrentTab}>
                Làm mới
              </button>
              <button className="dark-button" type="button" onClick={() => setPositionDrawerOpen(true)}>
                Tạo
              </button>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>STT</th>
                    <th>Mã</th>
                    <th>Tên</th>
                    <th>Trạng thái</th>
                    <th>Mô tả</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {positions.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty">Chưa có vị trí công tác</td>
                    </tr>
                  ) : (
                    positions.map((position, index) => (
                      <tr key={position._id}>
                        <td>{index + 1}</td>
                        <td className="code-cell">{position.code}</td>
                        <td>{position.name}</td>
                        <td>
                          <span className={position.isActive ? "status active" : "status"}>
                            {position.isActive ? "Hoạt động" : "Ngừng"}
                          </span>
                        </td>
                        <td>{position.des || "Chưa cập nhật"}</td>
                        <td>
                          <button className="gear-button" type="button" aria-label="Cài đặt">⚙</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <Drawer
        title="Tạo thông tin giáo viên"
        size="large"
        open={teacherDrawerOpen}
        onClose={() => setTeacherDrawerOpen(false)}
      >
        <TeacherForm positions={positions} onSubmit={handleCreateTeacher} loading={submitting} />
      </Drawer>

      <Drawer
        title="Vị trí công tác"
        open={positionDrawerOpen}
        onClose={() => setPositionDrawerOpen(false)}
      >
        <PositionForm onSubmit={handleCreatePosition} loading={submitting} />
      </Drawer>

      <Drawer
        title="Chi tiết giáo viên"
        open={Boolean(selectedTeacher)}
        onClose={() => setSelectedTeacher(null)}
      >
        {selectedTeacher && (
          <div className="detail-panel">
            <div className="detail-avatar">
              {selectedTeacher.avatar ? <img src={selectedTeacher.avatar} alt={selectedTeacher.name} /> : selectedTeacher.name?.charAt(0) || "G"}
            </div>
            <h3>{selectedTeacher.name}</h3>
            <p>{selectedTeacher.email}</p>

            <div className="detail-list">
              <div><span>Mã GV</span><strong>{selectedTeacher.code}</strong></div>
              <div><span>Số điện thoại</span><strong>{selectedTeacher.phoneNumber || "Chưa cập nhật"}</strong></div>
              <div><span>Địa chỉ</span><strong>{selectedTeacher.address || "Chưa cập nhật"}</strong></div>
              <div><span>Trạng thái</span><strong>{selectedTeacher.isActive ? "Đang công tác" : "Ngừng"}</strong></div>
              <div>
                <span>Vị trí công tác</span>
                <strong>
                  {selectedTeacher.teacherPositions?.length
                    ? selectedTeacher.teacherPositions.map((position) => position.name).join(", ")
                    : "Chưa cập nhật"}
                </strong>
              </div>
            </div>

            <div className="detail-section-title">Học vấn</div>
            {selectedTeacher.degrees?.length ? (
              selectedTeacher.degrees.map((degree, index) => (
                <div className="degree-detail" key={index}>
                  <strong>{degree.type || "N/A"}</strong>
                  <span>{degree.school || "Chưa cập nhật"}</span>
                  <span>{degree.major || "Chưa cập nhật"} - {degree.year || "N/A"}</span>
                </div>
              ))
            ) : (
              <p className="detail-empty">Chưa cập nhật học vấn</p>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default App;
