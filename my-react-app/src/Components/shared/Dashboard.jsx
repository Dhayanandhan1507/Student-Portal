import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiDownload,
  FiUsers,
  FiUserCheck,
  FiUserX,
  FiTrendingUp,
} from 'react-icons/fi';
import { useTheme } from './ThemeContext';
import FadeIn from '../animations/FadeIn';
import SlideUp from '../animations/SlideUp';
import Button from './Button';
import Modal from './Modal';
import Input from './Input';
import Card from './Card';
import { useToast } from './Toast';
import './Dashboard.css';

const initialStudents = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', class: 'III CSE', course: 'React JS', attendance: 'Present', grade: 'A' },
  { id: 2, name: 'Priya Patel', email: 'priya@example.com', class: 'II CSE', course: 'Python', attendance: 'Absent', grade: 'B+' },
  { id: 3, name: 'Arun Kumar', email: 'arun@example.com', class: 'I CSE', course: 'Data Science', attendance: 'Present', grade: 'A-' },
  { id: 4, name: 'Sneha Reddy', email: 'sneha@example.com', class: 'III CSE', course: 'Web Dev', attendance: 'Present', grade: 'A' },
  { id: 5, name: 'Vikram Singh', email: 'vikram@example.com', class: 'II CSE', course: 'React JS', attendance: 'Absent', grade: 'B' },
  { id: 6, name: 'Anita Joshi', email: 'anita@example.com', class: 'I CSE', course: 'Python', attendance: 'Present', grade: 'A+' },
];

const filters = ['All', 'Present', 'Absent'];
const sortOptions = ['Name (A-Z)', 'Name (Z-A)', 'Grade (High-Low)', 'Grade (Low-High)'];

function Dashboard() {
  const { theme } = useTheme();
  const { addToast } = useToast();
  const [students, setStudents] = useState(initialStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState(sortOptions[0]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', class: '', course: '', attendance: 'Present', grade: 'A' });
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredStudents = useMemo(() => {
    let result = [...students];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((s) =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.course.toLowerCase().includes(q) ||
        s.class.toLowerCase().includes(q)
      );
    }
    if (filter !== 'All') result = result.filter((s) => s.attendance === filter);
    result.sort((a, b) => {
      switch (sort) {
        case 'Name (A-Z)':
          return a.name.localeCompare(b.name);
        case 'Name (Z-A)':
          return b.name.localeCompare(a.name);
        case 'Grade (High-Low)':
          return b.grade.localeCompare(a.grade);
        case 'Grade (Low-High)':
          return a.grade.localeCompare(b.grade);
        default:
          return 0;
      }
    });
    return result;
  }, [students, searchQuery, filter, sort]);

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = useMemo(
    () => ({
      total: students.length,
      present: students.filter((s) => s.attendance === 'Present').length,
      absent: students.filter((s) => s.attendance === 'Absent').length,
      avgGrade: students.length ? students.reduce((a, b) => a + b.grade.charCodeAt(0), 0) / students.length : 0,
    }),
    [students]
  );

  const resetForm = () => {
    setFormData({ name: '', email: '', class: '', course: '', attendance: 'Present', grade: 'A' });
    setEditingStudent(null);
  };

  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      email: student.email,
      class: student.class,
      course: student.course,
      attendance: student.attendance,
      grade: student.grade,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (editingStudent) {
        setStudents((prev) => prev.map((s) => (s.id === editingStudent.id ? { ...s, ...formData } : s)));
        addToast('Student updated successfully', 'success');
      } else {
        const newStudent = { id: Date.now(), ...formData };
        setStudents((prev) => [...prev, newStudent]);
        addToast('Student added successfully', 'success');
      }
      setLoading(false);
      setIsModalOpen(false);
      resetForm();
    }, 800);
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    addToast('Student removed', 'info');
    if (selectedStudent?.id === id) setSelectedStudent(null);
  };

  const handleView = (student) => {
    setSelectedStudent(student);
    setIsViewOpen(true);
  };

  const handleExport = () => {
    addToast('Exporting student data...', 'info');
    setTimeout(() => addToast('Data exported successfully', 'success'), 1500);
  };

  return (
    <div className={`dashboard-page ${theme}`}>
      <div className="dashboard-container">
        <FadeIn>
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Student Management</h1>
              <p className="dashboard-subtitle">Manage and monitor all student records</p>
            </div>
            <div className="dashboard-actions">
              <motion.button className="export-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleExport}>
                <FiDownload size={18} />
                Export
              </motion.button>
              <Button variant="primary" icon={FiPlus} onClick={openAddModal}>
                Add Student
              </Button>
            </div>
          </div>
        </FadeIn>

        <div className="dashboard-stats">
          <SlideUp>
            <Card title="Total Students" subtitle="All enrolled" icon={FiUsers} iconColor="#6366f1">
              <p className="stat-number">{stats.total}</p>
            </Card>
          </SlideUp>
          <SlideUp delay={0.1}>
            <Card title="Present Today" subtitle="In class" icon={FiUserCheck} iconColor="#22c55e">
              <p className="stat-number">{stats.present}</p>
            </Card>
          </SlideUp>
          <SlideUp delay={0.2}>
            <Card title="Absent Today" subtitle="Not in class" icon={FiUserX} iconColor="#ef4444">
              <p className="stat-number">{stats.absent}</p>
            </Card>
          </SlideUp>
          <SlideUp delay={0.3}>
            <Card title="Avg Grade" subtitle="Overall" icon={FiTrendingUp} iconColor="#f59e0b">
              <p className="stat-number">{stats.avgGrade.toFixed(1)}</p>
            </Card>
          </SlideUp>
        </div>

        <SlideUp delay={0.2}>
          <div className="dashboard-toolbar">
            <div className="toolbar-left">
              <div className="search-box">
                <FiSearch size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>
              <div className="filter-group">
                {filters.map((f) => (
                  <motion.button
                    key={f}
                    className={`filter-chip ${filter === f ? 'active' : ''}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setFilter(f);
                      setCurrentPage(1);
                    }}
                  >
                    {f}
                  </motion.button>
                ))}
              </div>
            </div>
            <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              {sortOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </SlideUp>

        <SlideUp delay={0.3}>
          <Card hoverable={false}>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Class</th>
                    <th>Course</th>
                    <th>Status</th>
                    <th>Grade</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence mode="popLayout">
                    {paginatedStudents.map((student, i) => (
                      <motion.tr
                        key={student.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ delay: i * 0.05 }}
                        layout
                      >
                        <td>
                          <div className="student-name-cell">
                            <div
                              className="student-avatar"
                              style={{
                                background: `linear-gradient(135deg, ${['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e'][i % 6]}, ${
                                  ['#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e', '#ef4444'][i % 6]
                                })`,
                              }}
                            >
                              {student.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            {student.name}
                          </div>
                        </td>
                        <td className="text-muted">{student.email}</td>
                        <td>{student.class}</td>
                        <td>{student.course}</td>
                        <td>
                          <span className={`status-badge ${student.attendance === 'Present' ? 'present' : 'absent'}`}>
                            {student.attendance}
                          </span>
                        </td>
                        <td>
                          <span className="grade-badge">{student.grade}</span>
                        </td>
                        <td>
                          <div className="action-btns">
                            <motion.button className="action-btn view" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleView(student)}>
                              <FiEye size={16} />
                            </motion.button>
                            <motion.button className="action-btn edit" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => openEditModal(student)}>
                              <FiEdit2 size={16} />
                            </motion.button>
                            <motion.button className="action-btn delete" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => handleDelete(student.id)}>
                              <FiTrash2 size={16} />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                  {paginatedStudents.length === 0 && (
                    <tr>
                      <td colSpan="7" className="empty-state">
                        <p>No students found matching your criteria</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <motion.button
                  className="page-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  Previous
                </motion.button>
                <div className="page-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <motion.button
                      key={page}
                      className={`page-num ${currentPage === page ? 'active' : ''}`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </motion.button>
                  ))}
                </div>
                <motion.button
                  className="page-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  Next
                </motion.button>
              </div>
            )}
          </Card>
        </SlideUp>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title={editingStudent ? 'Edit Student' : 'Add New Student'}
        size="md"
      >
        <form className="student-form" onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            placeholder="Enter student name"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="student@example.com"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            required
          />
          <div className="form-row">
            <Input
              label="Class"
              placeholder="e.g., III CSE"
              value={formData.class}
              onChange={(e) => setFormData((prev) => ({ ...prev, class: e.target.value }))}
              required
            />
            <Input
              label="Course"
              placeholder="e.g., React JS"
              value={formData.course}
              onChange={(e) => setFormData((prev) => ({ ...prev, course: e.target.value }))}
              required
            />
          </div>
          <div className="form-row">
            <div className="select-wrapper">
              <label className="input-label">Attendance</label>
              <select value={formData.attendance} onChange={(e) => setFormData((prev) => ({ ...prev, attendance: e.target.value }))}>
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
            <div className="select-wrapper">
              <label className="input-label">Grade</label>
              <select value={formData.grade} onChange={(e) => setFormData((prev) => ({ ...prev, grade: e.target.value }))}>
                {['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-actions">
            <Button type="button" variant="secondary" onClick={() => { setIsModalOpen(false); resetForm(); }}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={loading}>
              {editingStudent ? 'Update Student' : 'Add Student'}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isViewOpen} onClose={() => setIsViewOpen(false)} title="Student Details" size="sm">
        {selectedStudent && (
          <div className="student-details">
            <div className="detail-row">
              <span className="detail-label">Name</span>
              <span className="detail-value">{selectedStudent.name}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Email</span>
              <span className="detail-value">{selectedStudent.email}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Class</span>
              <span className="detail-value">{selectedStudent.class}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Course</span>
              <span className="detail-value">{selectedStudent.course}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Attendance</span>
              <span className={`status-badge ${selectedStudent.attendance === 'Present' ? 'present' : 'absent'}`}>
                {selectedStudent.attendance}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Grade</span>
              <span className="grade-badge large">{selectedStudent.grade}</span>
            </div>
            <div className="detail-actions">
              <Button variant="outline" onClick={() => { setIsViewOpen(false); openEditModal(selectedStudent); }}>
                Edit
              </Button>
              <Button variant="danger" onClick={() => { handleDelete(selectedStudent.id); setIsViewOpen(false); }}>
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Dashboard;
