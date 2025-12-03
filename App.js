import React, { useState, useEffect } from 'react';
import './App.css';

const OFPPTAdminInterface = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [reports, setReports] = useState({});
  const [settings, setSettings] = useState({
    theme: 'light',
    notifications: true,
    language: 'ar',
    autoSave: true
  });

  // تهيئة البيانات الأولية
  useEffect(() => {
    // بيانات الطلاب
    const initialStudents = [
      { id: 1, name: 'محمد أحمد', level: 'السنة الأولى', email: 'mohamed@ofppt.ma', phone: '0612345678', status: 'نشط', sessions: 5, joinDate: '2023-09-01' },
      { id: 2, name: 'سارة خالد', level: 'السنة الثانية', email: 'sara@ofppt.ma', phone: '0623456789', status: 'يحتاج متابعة', sessions: 3, joinDate: '2023-10-15' },
      { id: 3, name: 'علي محمود', level: 'السنة الثالثة', email: 'ali@ofppt.ma', phone: '0634567890', status: 'نشط', sessions: 8, joinDate: '2023-08-20' },
      { id: 4, name: 'فاطمة الزهراء', level: 'السنة الأولى', email: 'fatima@ofppt.ma', phone: '0645678901', status: 'غير نشط', sessions: 1, joinDate: '2024-01-10' },
      { id: 5, name: 'يوسف الحسني', level: 'السنة الثانية', email: 'youssef@ofppt.ma', phone: '0656789012', status: 'نشط', sessions: 6, joinDate: '2023-11-05' },
      { id: 6, name: 'أمينة الرحماني', level: 'السنة الثالثة', email: 'amina@ofppt.ma', phone: '0667890123', status: 'متفوق', sessions: 10, joinDate: '2023-07-12' },
    ];

    // بيانات الجلسات
    const initialSessions = [
      { id: 1, studentId: 1, student: 'محمد أحمد', type: 'توجيه أكاديمي', date: '2024-01-15', time: '10:00', duration: '60', notes: 'مناقشة نتائج الفصل الأول', status: 'مجدولة' },
      { id: 2, studentId: 2, student: 'سارة خالد', type: 'إرشاد مهني', date: '2024-01-16', time: '14:00', duration: '45', notes: 'تحديد المسار المهني', status: 'مكتملة' },
      { id: 3, studentId: 3, student: 'علي محمود', type: 'دعم نفسي', date: '2024-01-17', time: '11:30', duration: '90', notes: 'مشاكل في التركيز', status: 'معلقة' },
      { id: 4, studentId: 4, student: 'فاطمة الزهراء', type: 'استشارة أسرية', date: '2024-01-18', time: '09:00', duration: '30', notes: 'مشاكل أسرية', status: 'ملغية' },
      { id: 5, studentId: 5, student: 'يوسف الحسني', type: 'توجيه أكاديمي', date: '2024-01-19', time: '15:30', duration: '60', notes: 'تحسين المعدل', status: 'مجدولة' },
    ];

    // بيانات التنبيهات
    const initialNotifications = [
      { id: 1, title: 'جلسة جديدة', message: 'لديك جلسة مع محمد أحمد غداً الساعة 10:00', time: 'قبل ساعة', type: 'warning', read: false },
      { id: 2, title: 'تقرير جاهز', message: 'تم إنشاء تقرير الشهر الأول', time: 'قبل 3 ساعات', type: 'info', read: false },
      { id: 3, title: 'تحديث النظام', message: 'تم تحديث النظام إلى النسخة 2.1', time: 'أمس', type: 'success', read: true },
    ];

    // بيانات التقارير
    const initialReports = {
      monthlyStats: {
        totalSessions: 24,
        completedSessions: 18,
        pendingSessions: 4,
        cancelledSessions: 2,
        averageRating: 4.5,
        studentGrowth: '+12%'
      },
      sessionTypes: [
        { type: 'توجيه أكاديمي', count: 12, percentage: 50 },
        { type: 'إرشاد مهني', count: 6, percentage: 25 },
        { type: 'دعم نفسي', count: 4, percentage: 16.7 },
        { type: 'استشارة أسرية', count: 2, percentage: 8.3 }
      ],
      monthlyChart: [65, 59, 80, 81, 56, 55, 40, 70, 85, 90, 75, 88]
    };

    setStudents(initialStudents);
    setSessions(initialSessions);
    setNotifications(initialNotifications);
    setReports(initialReports);
  }, []);

  // حالة النموذج
  const [newStudent, setNewStudent] = useState({ 
    name: '', 
    level: '', 
    email: '', 
    phone: '',
    status: 'نشط'
  });

  const [newSession, setNewSession] = useState({ 
    studentId: '', 
    type: '', 
    date: '', 
    time: '',
    duration: '60',
    notes: ''
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showStudentDetail, setShowStudentDetail] = useState(false);

  // إضافة طالب جديد
  const addStudent = () => {
    if (newStudent.name && newStudent.level && newStudent.email) {
      const student = {
        id: students.length + 1,
        ...newStudent,
        sessions: 0,
        joinDate: new Date().toISOString().split('T')[0]
      };
      setStudents([...students, student]);
      setNewStudent({ name: '', level: '', email: '', phone: '', status: 'نشط' });
      closeModal('addStudentModal');
      
      // إضافة تنبيه
      const newNotification = {
        id: notifications.length + 1,
        title: 'طالب جديد',
        message: `تمت إضافة الطالب ${student.name} إلى النظام`,
        time: 'الآن',
        type: 'success',
        read: false
      };
      setNotifications([newNotification, ...notifications]);
    }
  };

  // إضافة جلسة جديدة
  const addSession = () => {
    if (newSession.studentId && newSession.type && newSession.date) {
      const student = students.find(s => s.id === parseInt(newSession.studentId));
      const session = {
        id: sessions.length + 1,
        student: student?.name || '',
        ...newSession,
        status: 'مجدولة'
      };
      setSessions([...sessions, session]);
      setNewSession({ studentId: '', type: '', date: '', time: '', duration: '60', notes: '' });
      closeModal('addSessionModal');
    }
  };

  // تحديث حالة الجلسة
  const updateSessionStatus = (sessionId, newStatus) => {
    setSessions(sessions.map(session => 
      session.id === sessionId ? { ...session, status: newStatus } : session
    ));
  };

  // حذف جلسة
  const deleteSession = (sessionId) => {
    if (window.confirm('هل أنت متأكد من حذف هذه الجلسة؟')) {
      setSessions(sessions.filter(session => session.id !== sessionId));
    }
  };

  // عرض تفاصيل الطالب
  const viewStudentDetails = (student) => {
    setSelectedStudent(student);
    setShowStudentDetail(true);
  };

  // تصفية الطلاب حسب البحث
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.level.includes(searchTerm)
  );

  // إغلاق النافذة المنبثقة
  const closeModal = (modalId) => {
    document.getElementById(modalId).style.display = 'none';
  };

  // فتح النافذة المنبثقة
  const openModal = (modalId) => {
    document.getElementById(modalId).style.display = 'block';
  };

  // تحديث الإعدادات
  const updateSettings = (key, value) => {
    setSettings({ ...settings, [key]: value });
  };

  // قراءة التنبيهات
  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(notification =>
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  // حساب الإحصائيات
  const stats = {
    totalStudents: students.length,
    activeStudents: students.filter(s => s.status === 'نشط' || s.status === 'متفوق').length,
    totalSessions: sessions.length,
    upcomingSessions: sessions.filter(s => s.status === 'مجدولة').length,
    completedSessions: sessions.filter(s => s.status === 'مكتملة').length,
    urgentStudents: students.filter(s => s.status === 'يحتاج متابعة').length
  };

  // تقدير مخصص للألوان حسب المستوى
  const getLevelColor = (level) => {
    switch(level) {
      case 'السنة الأولى': return '#3498db';
      case 'السنة الثانية': return '#9b59b6';
      case 'السنة الثالثة': return '#e74c3c';
      default: return '#7f8c8d';
    }
  };

  // تقدير مخصص للحالة
  const getStatusColor = (status) => {
    switch(status) {
      case 'نشط': return '#27ae60';
      case 'متفوق': return '#2ecc71';
      case 'يحتاج متابعة': return '#e67e22';
      case 'غير نشط': return '#e74c3c';
      default: return '#7f8c8d';
    }
  };

  // تصيير لوحة التحكم
  const renderDashboard = () => (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h1>مرحباً، المستشار</h1>
        <p>إحصائيات نظام التوجيه والإرشاد - OFPPT</p>
      </div>

      <div className="stats-grid">
        {[
          { title: 'إجمالي الطلاب', value: stats.totalStudents, icon: '👥', color: '#3498db', change: '+5 هذا الشهر' },
          { title: 'طلاب نشطين', value: stats.activeStudents, icon: '✅', color: '#27ae60', change: '+12% عن الشهر الماضي' },
          { title: 'الجلسات المكتملة', value: stats.completedSessions, icon: '📊', color: '#9b59b6', change: '18 جلسة هذا الشهر' },
          { title: 'جلسات قادمة', value: stats.upcomingSessions, icon: '📅', color: '#f39c12', change: '5 جلسات الأسبوع القادم' },
          { title: 'طلاب يحتاجون متابعة', value: stats.urgentStudents, icon: '⚠️', color: '#e74c3c', change: 'متابعة عاجلة' },
          { title: 'معدل الرضا', value: '4.5/5', icon: '⭐', color: '#2ecc71', change: '+0.3 عن الشهر الماضي' },
        ].map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderTop: `4px solid ${stat.color}` }}>
            <div className="stat-header">
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-trend">
                <span className="trend-text">{stat.change}</span>
              </div>
            </div>
            <div className="stat-body">
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-row">
        <div className="chart-card">
          <h3>توزيع الجلسات حسب النوع</h3>
          <div className="chart-container">
            {reports.sessionTypes && reports.sessionTypes.map((item, index) => (
              <div key={index} className="chart-item">
                <div className="chart-label">
                  <span className="chart-dot" style={{ backgroundColor: getLevelColor(item.type) }}></span>
                  <span>{item.type}</span>
                </div>
                <div className="chart-bar">
                  <div 
                    className="bar-fill" 
                    style={{ 
                      width: `${item.percentage}%`,
                      backgroundColor: getLevelColor(item.type)
                    }}
                  ></div>
                  <span className="bar-value">{item.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="recent-activities">
          <div className="section-header">
            <h3>أحدث الجلسات</h3>
            <button className="btn-text">عرض الكل</button>
          </div>
          <div className="activities-list">
            {sessions.slice(0, 5).map(session => (
              <div key={session.id} className="activity-item">
                <div className="activity-icon" style={{ backgroundColor: getLevelColor(session.type) }}>
                  {session.type === 'توجيه أكاديمي' ? '📚' : 
                   session.type === 'إرشاد مهني' ? '💼' :
                   session.type === 'دعم نفسي' ? '🧠' : '👨‍👩‍👧'}
                </div>
                <div className="activity-details">
                  <h4>{session.student}</h4>
                  <p>{session.type} - {session.date} الساعة {session.time}</p>
                  <span className="activity-notes">{session.notes}</span>
                </div>
                <div className="activity-actions">
                  <span className={`status-badge ${session.status}`}>
                    {session.status}
                  </span>
                  <div className="action-buttons">
                    <button onClick={() => updateSessionStatus(session.id, 'مكتملة')} className="btn-icon success">✅</button>
                    <button onClick={() => deleteSession(session.id)} className="btn-icon danger">🗑️</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h3>إجراءات سريعة</h3>
        <div className="actions-grid">
          <button className="action-btn" onClick={() => openModal('addStudentModal')}>
            <span className="action-icon">➕</span>
            <span>إضافة طالب جديد</span>
          </button>
          <button className="action-btn" onClick={() => openModal('addSessionModal')}>
            <span className="action-icon">📅</span>
            <span>حجز جلسة</span>
          </button>
          <button className="action-btn" onClick={() => window.print()}>
            <span className="action-icon">🖨️</span>
            <span>طباعة التقارير</span>
          </button>
          <button className="action-btn" onClick={() => setActiveTab('reports')}>
            <span className="action-icon">📈</span>
            <span>عرض الإحصائيات</span>
          </button>
        </div>
      </div>
    </div>
  );

  // تصيير إدارة الطلاب
  const renderStudents = () => (
    <div className="students-content">
      <div className="page-header">
        <h2>إدارة الطلاب</h2>
        <div className="header-actions">
          <div className="search-box">
            <input
              type="text"
              placeholder="بحث عن طالب..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-btn">🔍</button>
          </div>
          <div className="filter-buttons">
            <select className="filter-select" onChange={(e) => setSearchTerm(e.target.value)}>
              <option value="">جميع المستويات</option>
              <option value="السنة الأولى">السنة الأولى</option>
              <option value="السنة الثانية">السنة الثانية</option>
              <option value="السنة الثالثة">السنة الثالثة</option>
            </select>
            <button className="btn primary" onClick={() => openModal('addStudentModal')}>
              <span className="btn-icon">➕</span> إضافة طالب
            </button>
          </div>
        </div>
      </div>

      <div className="students-table-container">
        <table className="students-table">
          <thead>
            <tr>
              <th>الطالب</th>
              <th>المستوى</th>
              <th>البريد الإلكتروني</th>
              <th>الهاتف</th>
              <th>الحالة</th>
              <th>عدد الجلسات</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id}>
                <td>
                  <div className="student-cell">
                    <div className="student-avatar" style={{ backgroundColor: getLevelColor(student.level) }}>
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="student-info">
                      <h4>{student.name}</h4>
                      <p className="join-date">انضم: {student.joinDate}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="level-badge" style={{ backgroundColor: getLevelColor(student.level) }}>
                    {student.level}
                  </span>
                </td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>
                  <span className="status-badge" style={{ backgroundColor: getStatusColor(student.status) }}>
                    {student.status}
                  </span>
                </td>
                <td>
                  <div className="sessions-count">
                    <span className="count-number">{student.sessions}</span>
                    <span className="count-label">جلسة</span>
                  </div>
                </td>
                <td>
                  <div className="table-actions">
                    <button 
                      className="btn-icon info"
                      onClick={() => viewStudentDetails(student)}
                      title="عرض التفاصيل"
                    >
                      👁️
                    </button>
                    <button className="btn-icon warning" title="إرسال رسالة">
                      ✉️
                    </button>
                    <button className="btn-icon primary" title="إضافة جلسة">
                      ➕
                    </button>
                    <button className="btn-icon danger" title="حذف">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <div className="pagination">
          <button className="page-btn">« السابق</button>
          <span className="page-info">الصفحة 1 من 2</span>
          <button className="page-btn">التالي »</button>
        </div>
        <div className="table-stats">
          <span>عرض {filteredStudents.length} من {students.length} طالب</span>
        </div>
      </div>
    </div>
  );

  // تصيير إدارة الجلسات
  const renderSessions = () => (
    <div className="sessions-content">
      <div className="page-header">
        <h2>إدارة الجلسات</h2>
        <div className="header-actions">
          <div className="date-filter">
            <input type="date" className="date-input" />
            <span>إلى</span>
            <input type="date" className="date-input" />
            <button className="btn secondary">تصفية</button>
          </div>
          <button className="btn primary" onClick={() => openModal('addSessionModal')}>
            <span className="btn-icon">➕</span> جلسة جديدة
          </button>
        </div>
      </div>

      <div className="sessions-view">
        <div className="view-toggle">
          <button className={`view-btn ${true ? 'active' : ''}`}>📋 قائمة</button>
          <button className="view-btn">📅 تقويم</button>
        </div>

        <div className="sessions-list">
          {sessions.map(session => (
            <div key={session.id} className="session-card">
              <div className="session-header">
                <div className="session-type" style={{ backgroundColor: getLevelColor(session.type) }}>
                  {session.type}
                </div>
                <div className="session-date">
                  <span className="date-day">{new Date(session.date).getDate()}</span>
                  <span className="date-month">{new Date(session.date).toLocaleString('ar', { month: 'long' })}</span>
                </div>
              </div>
              <div className="session-body">
                <div className="session-student">
                  <div className="student-avatar small">
                    {session.student.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4>{session.student}</h4>
                    <p>⏰ {session.time} - ⏱️ {session.duration} دقيقة</p>
                  </div>
                </div>
                <p className="session-notes">{session.notes}</p>
              </div>
              <div className="session-footer">
                <span className={`session-status ${session.status}`}>
                  {session.status}
                </span>
                <div className="session-actions">
                  <button 
                    className="btn-icon success"
                    onClick={() => updateSessionStatus(session.id, 'مكتملة')}
                    disabled={session.status === 'مكتملة'}
                  >
                    ✅
                  </button>
                  <button className="btn-icon warning">✏️</button>
                  <button 
                    className="btn-icon danger"
                    onClick={() => deleteSession(session.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // تصيير التقارير
  const renderReports = () => (
    <div className="reports-content">
      <div className="page-header">
        <h2>التقارير والإحصائيات</h2>
        <div className="header-actions">
          <select className="filter-select">
            <option>هذا الشهر</option>
            <option>الشهر الماضي</option>
            <option>هذا الربع</option>
            <option>هذه السنة</option>
          </select>
          <button className="btn primary">
            <span className="btn-icon">📥</span> تصدير التقرير
          </button>
        </div>
      </div>

      <div className="reports-grid">
        <div className="report-card full">
          <h3>مخطط النشاط الشهري</h3>
          <div className="chart-placeholder">
            <div className="chart-bars">
              {reports.monthlyChart && reports.monthlyChart.map((value, index) => (
                <div key={index} className="chart-bar-vertical">
                  <div 
                    className="bar-vertical-fill"
                    style={{ height: `${value}%` }}
                  ></div>
                  <span className="bar-label">{['ي', 'ف', 'م', 'أ', 'م', 'ي', 'ي', 'غ', 'ش', 'ك', 'ب', 'د'][index]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="report-card">
          <h3>ملخص الأداء</h3>
          <div className="performance-stats">
            <div className="perf-item">
              <div className="perf-icon success">🎯</div>
              <div>
                <h4>{reports.monthlyStats?.totalSessions || 0}</h4>
                <p>إجمالي الجلسات</p>
              </div>
            </div>
            <div className="perf-item">
              <div className="perf-icon primary">⏱️</div>
              <div>
                <h4>{reports.monthlyStats?.averageRating || '4.5'}/5</h4>
                <p>معدل الرضا</p>
              </div>
            </div>
            <div className="perf-item">
              <div className="perf-icon warning">📈</div>
              <div>
                <h4>{reports.monthlyStats?.studentGrowth || '+12%'}</h4>
                <p>نمو الطلاب</p>
              </div>
            </div>
          </div>
        </div><div className="report-card">
          <h3>أفضل الطلاب</h3>
          <div className="top-students">
            {students
              .filter(s => s.status === 'متفوق')
              .slice(0, 3)
              .map((student, index) => (
                <div key={student.id} className="top-student">
                  <div className="rank">#{index + 1}</div>
                  <div className="student-avatar small">
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="student-details">
                    <h4>{student.name}</h4>
                    <p>{student.level} - {student.sessions} جلسة</p>
                  </div>
                  <div className="student-score">
                    <span className="score-badge">⭐ {student.sessions * 0.5 + 4}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="detailed-report">
        <h3>تقرير مفصل</h3>
        <table className="report-table">
          <thead>
            <tr>
              <th>المؤشر</th>
              <th>القيمة</th>
              <th>التغيير</th>
              <th>الاتجاه</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>عدد الجلسات</td>
              <td>{stats.totalSessions}</td>
              <td>+12%</td>
              <td><span className="trend-up">📈</span></td>
            </tr>
            <tr>
              <td>معدل إتمام الجلسات</td>
              <td>{((stats.completedSessions / stats.totalSessions) * 100 || 0).toFixed(1)}%</td>
              <td>+5%</td>
              <td><span className="trend-up">📈</span></td>
            </tr>
            <tr>
              <td>معدل الرضا</td>
              <td>4.5/5</td>
              <td>+0.3</td>
              <td><span className="trend-up">📈</span></td>
            </tr>
            <tr>
              <td>نمو قاعدة الطلاب</td>
              <td>{stats.totalStudents}</td>
              <td>+5</td>
              <td><span className="trend-up">📈</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );// تصيير الإعدادات
  const renderSettings = () => (
    <div className="settings-content">
      <div className="page-header">
        <h2>الإعدادات</h2>
      </div>

      <div className="settings-grid">
        <div className="settings-card">
          <h3>⚙️ إعدادات الحساب</h3>
          <div className="settings-group">
            <div className="setting-item">
              <label>الاسم</label>
              <input type="text" defaultValue="المستشار" />
            </div>
            <div className="setting-item">
              <label>البريد الإلكتروني</label>
              <input type="email" defaultValue="admin@ofppt.ma" />
            </div>
            <div className="setting-item">
              <label>كلمة المرور</label>
              <input type="password" placeholder="أدخل كلمة المرور الجديدة" />
            </div>
            <button className="btn primary">حفظ التغييرات</button>
          </div>
        </div>

        <div className="settings-card">
          <h3>🎨 إعدادات الواجهة</h3>
          <div className="settings-group">
            <div className="setting-item">
              <label>المظهر</label>
              <div className="theme-selector">
                <button 
                  className={`theme-btn ${settings.theme === 'light' ? 'active' : ''}`}
                  onClick={() => updateSettings('theme', 'light')}
                >
                  ☀️ فاتح
                </button>
                <button 
                  className={`theme-btn ${settings.theme === 'dark' ? 'active' : ''}`}
                  onClick={() => updateSettings('theme', 'dark')}
                >
                  🌙 داكن
                </button>
              </div>
            </div>
            <div className="setting-item">
              <label>اللغة</label>
              <select 
                value={settings.language}
                onChange={(e) => updateSettings('language', e.target.value)}
                className="language-select"
              >
                <option value="ar">العربية</option>
                <option value="fr">Français</option>
                <option value="en">English</option>
              </select>
            </div>
            <div className="setting-item toggle">
              <label>التنبيهات</label>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.notifications}
                  onChange={(e) => updateSettings('notifications', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item toggle">
              <label>الحفظ التلقائي</label>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.autoSave}
                  onChange={(e) => updateSettings('autoSave', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <h3>🔔 الإشعارات</h3>
          <div className="notifications-list">
            {notifications.slice(0, 5).map(notification => (
              <div key={notification.id} className={`notification-item ${notification.read ? 'read' : 'unread'}`}>
                <div className="notification-icon">
                  {notification.type === 'success' ? '✅' : 
                   notification.type === 'warning' ? '⚠️' : 
                   notification.type === 'info' ? 'ℹ️' : '🔔'}
                </div>
                <div className="notification-content">
                  <h4>{notification.title}</h4>
                  <p>{notification.message}</p>
                  <span className="notification-time">{notification.time}</span>
                </div>
                {!notification.read && (
                  <button 
                    className="mark-read-btn"
                    onClick={() => markNotificationAsRead(notification.id)}
                  >
                    ✓
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="danger-zone">
        <h3>⚠️ منطقة الخطر</h3>
        <div className="danger-actions">
          <button className="btn danger">
            <span className="btn-icon">🗑️</span> حذف جميع البيانات
          </button>
          <button className="btn warning">
            <span className="btn-icon">🔄</span> إعادة تعيين النظام
          </button>
          <button className="btn secondary">
            <span className="btn-icon">📤</span> نسخ احتياطي
          </button>
        </div>
      </div>
    </div>
  );// تصيير المحتوى حسب التبويب النشط
  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return renderDashboard();
      case 'students': return renderStudents();
      case 'sessions': return renderSessions();
      case 'reports': return renderReports();
      case 'settings': return renderSettings();
      default: return renderDashboard();
    }
  };

  // نافذة تفاصيل الطالب المنبثقة
  const StudentDetailModal = () => {
    if (!selectedStudent) return null;

    return (
      <div className="modal" id="studentDetailModal" style={{ display: showStudentDetail ? 'block' : 'none' }}>
        <div className="modal-content large">
          <span className="close" onClick={() => setShowStudentDetail(false)}>&times;</span>
          <div className="student-detail-header">
            <div className="student-avatar large" style={{ backgroundColor: getLevelColor(selectedStudent.level) }}>
              {selectedStudent.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="student-header-info">
              <h2>{selectedStudent.name}</h2>
              <div className="student-meta">
                <span className="level-badge" style={{ backgroundColor: getLevelColor(selectedStudent.level) }}>
                  {selectedStudent.level}
                </span>
                <span className="status-badge" style={{ backgroundColor: getStatusColor(selectedStudent.status) }}>
                  {selectedStudent.status}
                </span>
              </div>
            </div>
          </div>

          <div className="student-detail-body">
            <div className="detail-section">
              <h3>📋 المعلومات الأساسية</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>البريد الإلكتروني</label>
                  <p>{selectedStudent.email}</p>
                </div>
                <div className="info-item">
                  <label>رقم الهاتف</label>
                  <p>{selectedStudent.phone}</p>
                </div>
                <div className="info-item">
                  <label>تاريخ الانضمام</label>
                  <p>{selectedStudent.joinDate}</p>
                </div>
                <div className="info-item">
                  <label>عدد الجلسات</label>
                  <p>{selectedStudent.sessions} جلسة</p>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h3>📊 سجل الجلسات</h3>
              <div className="sessions-history">
                {sessions
                  .filter(s => s.studentId === selectedStudent.id)
                  .map(session => (
                    <div key={session.id} className="history-item">
                      <div className="history-date">{session.date}</div>
                      <div className="history-details">
                        <h4>{session.type}</h4>
                        <p>{session.notes}</p>
                      </div>
                      <span className={`history-status ${session.status}`}>
                        {session.status}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="detail-section">
              <h3>📝 ملاحظات إضافية</h3>
              <textarea className="notes-textarea" placeholder="أضف ملاحظات حول الطالب..."></textarea>
            </div>
          </div>

          <div className="student-detail-footer">
            <button className="btn primary">إضافة جلسة جديدة</button>
            <button className="btn warning">إرسال رسالة</button>
            <button className="btn outline">تحرير المعلومات</button>
          </div>
        </div>
      </div>
    );
  };return (
    <div className={`admin-container ${settings.theme}`}>
      {/* الشريط الجانبي */}
      <div className="sidebar">
        <div className="logo">
          <div className="logo-icon">🎓</div>
          <div className="logo-text">
            <h1>OFPPT</h1>
            <p>التوجيه والإرشاد</p>
          </div>
        </div>

        <div className="user-profile">
          <div className="user-avatar">
            <img src="https://i.pravatar.cc/100" alt="المستشار" />
          </div>
          <div className="user-info">
            <h3>المستشار</h3>
            <p>admin@ofppt.ma</p>
            <span className="user-role">مدير النظام</span>
          </div>
        </div>

        <nav className="nav-menu">
          {[
            { id: 'dashboard', icon: '📊', label: 'لوحة التحكم', active: activeTab === 'dashboard' },
            { id: 'students', icon: '👥', label: 'إدارة الطلاب', active: activeTab === 'students' },
            { id: 'sessions', icon: '💬', label: 'إدارة الجلسات', active: activeTab === 'sessions' },
            { id: 'reports', icon: '📈', label: 'التقارير', active: activeTab === 'reports' },
            { id: 'settings', icon: '⚙️', label: 'الإعدادات', active: activeTab === 'settings' },
          ].map(item => (
            <button
              key={item.id}
              className={`nav-item ${item.active ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="system-status">
            <div className="status-indicator online"></div>
            <span>النظام متصل</span>
          </div>
          <button className="logout-btn" onClick={() => window.location.reload()}>
            <span>🚪</span>
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </div>

      {/* المحتوى الرئيسي */}
      <div className="main-content">
        {/* الشريط العلوي */}
        <div className="top-bar">
          <div className="top-bar-left">
            <h2 className="page-title">
              {activeTab === 'dashboard' && 'لوحة التحكم'}
              {activeTab === 'students' && 'إدارة الطلاب'}
              {activeTab === 'sessions' && 'إدارة الجلسات'}
              {activeTab === 'reports' && 'التقارير والإحصائيات'}
              {activeTab === 'settings' && 'الإعدادات'}
            </h2>
            <div className="breadcrumb">
              <span>OFPPT</span>
              <span>›</span>
              <span className="active">
                {activeTab === 'dashboard' && 'الرئيسية'}
                {activeTab === 'students' && 'الطلاب'}
                {activeTab === 'sessions' && 'الجلسات'}
                {activeTab === 'reports' && 'التقارير'}
                {activeTab === 'settings' && 'الإعدادات'}
              </span>
            </div>
          </div>

          <div className="top-bar-right">
            <div className="notification-bell">
              <button className="icon-btn">
                🔔
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="notification-badge">
                    {notifications.filter(n => !n.read).length}
                  </span>
                )}
              </button>
            </div>
            <div className="date-display">
              <span className="current-date">
                {new Date().toLocaleDateString('ar', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
          </div>
        </div>

        {/* محتوى الصفحة */}
        <div className="page-content">
          {renderContent()}
        </div>
      </div>

      {/* النوافذ المنبثقة */}
      <div className="modal" id="addStudentModal">
        <div className="modal-content">
          <span className="close" onClick={() => closeModal('addStudentModal')}>&times;</span>
          <h2>إضافة طالب جديد</h2>
          <div className="modal-form">
            <div className="form-row">
              <div className="form-group">
                <label>الاسم الكامل *</label>
                <input 
                  type="text" 
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                  placeholder="أدخل اسم الطالب"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>المستوى الدراسي *</label>
                <select 
                  value={newStudent.level}
                  onChange={(e) => setNewStudent({...newStudent, level: e.target.value})}
                  required
                >
                  <option value="">اختر المستوى</option>
                  <option value="السنة الأولى">السنة الأولى</option>
                  <option value="السنة الثانية">السنة الثانية</option>
                  <option value="السنة الثالثة">السنة الثالثة</option>
                </select>
              </div>
              <div className="form-group">
                <label>الحالة</label>
                <select 
                  value={newStudent.status}
                  onChange={(e) => setNewStudent({...newStudent, status: e.target.value})}
                >
                  <option value="نشط">نشط</option>
                  <option value="متفوق">متفوق</option>
                  <option value="يحتاج متابعة">يحتاج متابعة</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>البريد الإلكتروني *</label>
                <input 
                  type="email" 
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                  placeholder="example@ofppt.ma"
                  required
                />
              </div>
              <div className="form-group">
                <label>رقم الهاتف</label>
                <input 
                  type="tel" 
                  value={newStudent.phone}
                  onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
                  placeholder="06XXXXXXXX"
                />
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn secondary" onClick={() => closeModal('addStudentModal')}>
                إلغاء
              </button>
              <button className="btn primary" onClick={addStudent}>
                إضافة الطالب
              </button>
            </div>
          </div>
        </div>
      </div><div className="modal" id="addSessionModal">
        <div className="modal-content">
          <span className="close" onClick={() => closeModal('addSessionModal')}>&times;</span>
          <h2>حجز جلسة جديدة</h2>
          <div className="modal-form">
            <div className="form-row">
              <div className="form-group">
                <label>الطالب *</label>
                <select 
                  value={newSession.studentId}
                  onChange={(e) => setNewSession({...newSession, studentId: e.target.value})}
                  required
                >
                  <option value="">اختر الطالب</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>{student.name} - {student.level}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>نوع الجلسة *</label>
                <select 
                  value={newSession.type}
                  onChange={(e) => setNewSession({...newSession, type: e.target.value})}
                  required
                >
                  <option value="">اختر نوع الجلسة</option>
                  <option value="توجيه أكاديمي">توجيه أكاديمي</option>
                  <option value="إرشاد مهني">إرشاد مهني</option>
                  <option value="دعم نفسي">دعم نفسي</option>
                  <option value="استشارة أسرية">استشارة أسرية</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>التاريخ *</label>
                <input 
                  type="date" 
                  value={newSession.date}
                  onChange={(e) => setNewSession({...newSession, date: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>الوقت *</label>
                <input 
                  type="time" 
                  value={newSession.time}
                  onChange={(e) => setNewSession({...newSession, time: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>المدة (دقيقة)</label>
                <select 
                  value={newSession.duration}
                  onChange={(e) => setNewSession({...newSession, duration: e.target.value})}
                >
                  <option value="30">30 دقيقة</option>
                  <option value="45">45 دقيقة</option>
                  <option value="60">ساعة واحدة</option>
                  <option value="90">ساعة ونصف</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>ملاحظات</label>
              <textarea 
                value={newSession.notes}
                onChange={(e) => setNewSession({...newSession, notes: e.target.value})}
                placeholder="أضف ملاحظات حول الجلسة..."
                rows="3"
              ></textarea>
            </div>
            <div className="modal-actions">
              <button className="btn secondary" onClick={() => closeModal('addSessionModal')}>
                إلغاء
              </button>
              <button className="btn primary" onClick={addSession}>
                حجز الجلسة
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* نافذة تفاصيل الطالب */}
      <StudentDetailModal />

      {/* CSS Styles داخل المكون */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Tajawal', 'Segoe UI', sans-serif;
        }

        .admin-container {
          display: flex;
          min-height: 100vh;
          background: #f8f9fa;
        }

        .admin-container.dark {
          background: #1a1a1a;
          color: #ffffff;
        }

        .sidebar {
          width: 280px;
          background: linear-gradient(180deg, #2c3e50 0%, #1a252f 100%);
          color: white;
          display: flex;
          flex-direction: column;
          box-shadow: 2px 0 10px rgba(0,0,0,0.1);
          z-index: 100;
        }.logo {
          padding: 25px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .logo-icon {
          font-size: 2.5rem;
          background: #3498db;
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-text h1 {
          font-size: 1.5rem;
          margin: 0;
          color: #ffffff;
        }

        .logo-text p {
          font-size: 0.9rem;
          color: #bdc3c7;
          margin: 5px 0 0 0;
        }

        .user-profile {
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 15px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .user-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid #3498db;
        }

        .user-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .user-info h3 {
          font-size: 1.1rem;
          margin: 0;
        }

        .user-info p {
          font-size: 0.8rem;
          color: #95a5a6;
          margin: 2px 0;
        }

        .user-role {
          display: inline-block;
          background: rgba(52, 152, 219, 0.2);
          color: #3498db;
          padding: 2px 8px;
          border-radius: 10px;
          font-size: 0.7rem;
          margin-top: 5px;
        }

        .nav-menu {
          flex: 1;
          padding: 20px 0;
        }

        .nav-item {
          width: 100%;
          background: none;
          border: none;
          color: #bdc3c7;
          text-align: right;
          padding: 15px 25px;
          display: flex;
          align-items: center;
          gap: 15px;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 1rem;
        }

        .nav-item:hover {
          background: rgba(255,255,255,0.05);
          color: white;
        }

        .nav-item.active {
          background: linear-gradient(90deg, rgba(52, 152, 219, 0.2) 0%, rgba(52, 152, 219, 0.05) 100%);
          color: #3498db;
          border-right: 4px solid #3498db;
        }

        .nav-icon {
          font-size: 1.2rem;
        }

        .nav-label {
          flex: 1;
          text-align: right;
        }

        .sidebar-footer {
          padding: 20px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        .system-status {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
          color: #27ae60;
          font-size: 0.9rem;
        }

        .status-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #27ae60;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { opacity: 0.5; }
          50% { opacity: 1; }
          100% { opacity: 0.5; }
        }

        .logout-btn {
          width: 100%;
          background: rgba(231, 76, 60, 0.1);
          color: #e74c3c;
          border: 1px solid rgba(231, 76, 60, 0.2);
          padding: 12px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.9rem;
        }

        .logout-btn:hover {
          background: rgba(231, 76, 60, 0.2);
        }

        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .top-bar {
          background: white;
          padding: 20px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          border-bottom: 1px solid #eee;
        }

        .top-bar-left {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .page-title {
          font-size: 1.5rem;
          color: #2c3e50;
          margin: 0;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .breadcrumb .active {
          color: #3498db;
          font-weight: 500;
        }

        .top-bar-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .notification-bell {
          position: relative;
        }

        .icon-btn {
          background: none;
          border: none;
          font-size: 1.2rem;
          cursor: pointer;
          padding: 8px;
          border-radius: 50%;
          transition: background 0.3s;
        }

        .icon-btn:hover {
          background: #f5f5f5;
        }

        .notification-badge {
          position: absolute;
          top: 0;
          right: 0;
          background: #e74c3c;
          color: white;
          font-size: 0.7rem;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .date-display {
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .page-content {
          flex: 1;
          padding: 30px;
          overflow-y: auto;
          background: #f8f9fa;
        }

        .admin-container.dark .page-content {
          background: #1a1a1a;
          color: #ffffff;
        }

        .dashboard-content {
          animation: fadeIn 0.5s;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .welcome-section {
          margin-bottom: 30px;
        }

        .welcome-section h1 {
          font-size: 2rem;
          color: #2c3e50;
          margin-bottom: 10px;
        }

        .welcome-section p {
          color: #7f8c8d;
          font-size: 1rem;
        }

        .admin-container.dark .welcome-section h1 {
          color: #ffffff;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .stat-card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 15px rgba(0,0,0,0.1);
        }

        .admin-container.dark .stat-card {
          background: #2c3e50;
        }

        .stat-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }

        .stat-trend {
          font-size: 0.8rem;
          color: #27ae60;
          background: rgba(39, 174, 96, 0.1);
          padding: 4px 10px;
          border-radius: 20px;
        }

        .stat-body h3 {
          font-size: 2rem;
          margin: 0 0 5px 0;
          color: #2c3e50;
        }

        .admin-container.dark .stat-body h3 {
          color: #ffffff;
        }

        .stat-body p {
          color: #7f8c8d;
          margin: 0;
          font-size: 0.9rem;
        }

        .dashboard-row {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
        }

        @media (max-width: 1200px) {
          .dashboard-row {
            grid-template-columns: 1fr;
          }
        }

        .chart-card, .recent-activities {
          background: white;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }

        .admin-container.dark .chart-card,
        .admin-container.dark .recent-activities {
          background: #2c3e50;
        }

        .chart-card h3, .recent-activities h3 {
          margin: 0 0 20px 0;
          color: #2c3e50;
          font-size: 1.2rem;
        }

        .admin-container.dark .chart-card h3,
        .admin-container.dark .recent-activities h3 {
          color: #ffffff;
        }

        .chart-container {
          padding: 20px 0;
        }

        .chart-item {
          margin-bottom: 15px;
        }

        .chart-label {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
          color: #2c3e50;
          font-size: 0.9rem;
        }

        .admin-container.dark .chart-label {
          color: #ffffff;
        }

        .chart-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .chart-bar {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .bar-fill {
          height: 10px;
          border-radius: 5px;
          flex: 1;
          transition: width 1s ease-out;
        }

        .bar-value {
          font-size: 0.8rem;
          color: #7f8c8d;
          min-width: 40px;
        }.section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .btn-text {
          background: none;
          border: none;
          color: #3498db;
          cursor: pointer;
          font-size: 0.9rem;
          padding: 0;
        }

        .btn-text:hover {
          text-decoration: underline;
        }

        .activities-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .activity-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 10px;
          transition: background 0.3s;
        }

        .activity-item:hover {
          background: #e9ecef;
        }

        .admin-container.dark .activity-item {
          background: #34495e;
        }

        .admin-container.dark .activity-item:hover {
          background: #2c3e50;
        }

        .activity-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          color: white;
        }

        .activity-details {
          flex: 1;
        }

        .activity-details h4 {
          margin: 0 0 5px 0;
          color: #2c3e50;
          font-size: 1rem;
        }

        .admin-container.dark .activity-details h4 {
          color: #ffffff;
        }

        .activity-details p {
          margin: 0 0 5px 0;
          color: #7f8c8d;
          font-size: 0.85rem;
        }

        .activity-notes {
          display: block;
          font-size: 0.8rem;
          color: #95a5a6;
          background: rgba(0,0,0,0.03);
          padding: 4px 8px;
          border-radius: 4px;
          margin-top: 5px;
        }

        .activity-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
        }

        .status-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 500;
          text-align: center;
          min-width: 80px;
        }

        .status-badge.مكتملة {
          background: #d4edda;
          color: #155724;
        }

        .status-badge.مجدولة {
          background: #d1ecf1;
          color: #0c5460;
        }

        .status-badge.معلقة {
          background: #fff3cd;
          color: #856404;
        }

        .status-badge.ملغية {
          background: #f8d7da;
          color: #721c24;
        }

        .action-buttons {
          display: flex;
          gap: 5px;
        }

        .btn-icon {
          width: 30px;
          height: 30px;
          border-radius: 6px;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s;
        }

        .btn-icon.success {
          background: rgba(39, 174, 96, 0.1);
          color: #27ae60;
        }

        .btn-icon.success:hover {
          background: #27ae60;
          color: white;
        }

        .btn-icon.warning {
          background: rgba(243, 156, 18, 0.1);
          color: #f39c12;
        }

        .btn-icon.warning:hover {
          background: #f39c12;
          color: white;
        }

        .btn-icon.danger {
          background: rgba(231, 76, 60, 0.1);
          color: #e74c3c;
        }

        .btn-icon.danger:hover {
          background: #e74c3c;
          color: white;
        }

        .btn-icon.primary {
          background: rgba(52, 152, 219, 0.1);
          color: #3498db;
        }

        .btn-icon.primary:hover {
          background: #3498db;
          color: white;
        }

        .btn-icon.info {
          background: rgba(155, 89, 182, 0.1);
          color: #9b59b6;
        }

        .btn-icon.info:hover {
          background: #9b59b6;
          color: white;
        }

        .quick-actions {
          margin-top: 30px;
        }

        .quick-actions h3 {
          margin-bottom: 20px;
          color: #2c3e50;
          font-size: 1.2rem;
        }

        .admin-container.dark .quick-actions h3 {
          color: #ffffff;
        }

        .actions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
        }

        .action-btn {
          background: white;
          border: 2px dashed #ddd;
          border-radius: 12px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.3s;
          color: #2c3e50;
          font-size: 0.9rem;
        }

        .action-btn:hover {
          border-color: #3498db;
          background: #f8f9fa;
          transform: translateY(-3px);
        }

        .action-icon {
          font-size: 2rem;
        }

        /* إدارة الطلاب */
        .students-content, .sessions-content, .reports-content, .settings-content {
          animation: slideIn 0.5s;
        }

        .page-header {
          margin-bottom: 30px;
        }

        .page-header h2 {
          font-size: 1.8rem;
          color: #2c3e50;
          margin-bottom: 15px;
        }

        .admin-container.dark .page-header h2 {
          color: #ffffff;
        }

        .header-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .search-box {
          display: flex;
          background: white;
          border-radius: 25px;
          overflow: hidden;
          border: 1px solid #ddd;
          flex: 1;
          max-width: 400px;
        }

        .admin-container.dark .search-box {
          background: #2c3e50;
          border-color: #34495e;
        }

        .search-box input {
          flex: 1;
          border: none;
          padding: 12px 20px;
          font-size: 0.9rem;
          background: transparent;
          color: #2c3e50;
        }

        .admin-container.dark .search-box input {
          color: #ffffff;
        }

        .search-box input:focus {
          outline: none;
        }

        .search-btn {
          background: #3498db;
          color: white;
          border: none;
          padding: 0 20px;
          cursor: pointer;
          font-size: 1rem;
        }

        .filter-buttons {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .filter-select {
          padding: 10px 15px;
          border: 1px solid #ddd;
          border-radius: 6px;
          background: white;
          color: #2c3e50;
          font-size: 0.9rem;
          min-width: 150px;
        }

        .admin-container.dark .filter-select {
          background: #2c3e50;
          border-color: #34495e;
          color: #ffffff;
        }

        .btn {
          padding: 10px 20px;
          border-radius: 6px;
          border: none;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .btn.primary {
          background: #3498db;
          color: white;
        }

        .btn.primary:hover {
          background: #2980b9;
        }.btn.secondary {
          background: #95a5a6;
          color: white;
        }

        .btn.secondary:hover {
          background: #7f8c8d;
        }

        .btn.warning {
          background: #f39c12;
          color: white;
        }

        .btn.warning:hover {
          background: #d68910;
        }

        .btn.danger {
          background: #e74c3c;
          color: white;
        }

        .btn.danger:hover {
          background: #c0392b;
        }

        .btn.outline {
          background: transparent;
          color: #3498db;
          border: 2px solid #3498db;
        }

        .btn.outline:hover {
          background: #3498db;
          color: white;
        }

        .students-table-container {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          margin-bottom: 20px;
          overflow-x: auto;
        }

        .admin-container.dark .students-table-container {
          background: #2c3e50;
        }

        .students-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 1000px;
        }

        .students-table th {
          background: #f8f9fa;
          padding: 15px;
          text-align: right;
          color: #2c3e50;
          font-weight: 600;
          border-bottom: 2px solid #eee;
          font-size: 0.9rem;
        }

        .admin-container.dark .students-table th {
          background: #34495e;
          color: #ffffff;
          border-color: #2c3e50;
        }

        .students-table td {
          padding: 15px;
          border-bottom: 1px solid #eee;
          color: #2c3e50;
          font-size: 0.9rem;
        }

        .admin-container.dark .students-table td {
          color: #ffffff;
          border-color: #2c3e50;
        }

        .students-table tr:hover {
          background: #f8f9fa;
        }

        .admin-container.dark .students-table tr:hover {
          background: #34495e;
        }

        .student-cell {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .student-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 1rem;
        }

        .student-avatar.small {
          width: 35px;
          height: 35px;
          font-size: 0.9rem;
        }

        .student-avatar.large {
          width: 80px;
          height: 80px;
          font-size: 1.5rem;
        }

        .student-info h4 {
          margin: 0 0 5px 0;
          color: #2c3e50;
          font-size: 1rem;
        }

        .admin-container.dark .student-info h4 {
          color: #ffffff;
        }

        .student-info p {
          margin: 0;
          color: #7f8c8d;
          font-size: 0.8rem;
        }

        .join-date {
          font-size: 0.8rem;
          color: #95a5a6;
        }

        .level-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          color: white;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .status-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          color: white;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .sessions-count {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .count-number {
          font-weight: bold;
          color: #2c3e50;
        }

        .admin-container.dark .count-number {
          color: #ffffff;
        }

        .count-label {
          color: #7f8c8d;
          font-size: 0.8rem;
        }

        .table-actions {
          display: flex;
          gap: 5px;
        }

        .table-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
        }

        .pagination {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .page-btn {
          padding: 8px 16px;
          border: 1px solid #ddd;
          background: white;
          border-radius: 4px;
          cursor: pointer;
          color: #2c3e50;
          font-size: 0.9rem;
        }

        .page-btn:hover:not(:disabled) {
          background: #f8f9fa;
        }

        .admin-container.dark .page-btn {
          background: #2c3e50;
          border-color: #34495e;
          color: #ffffff;
        }

        .page-info {
          color: #7f8c8d;
          font-size: 0.9rem;
        }

        .table-stats {
          color: #7f8c8d;
          font-size: 0.9rem;
        }

        /* إدارة الجلسات */
        .date-filter {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .date-input {
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 0.9rem;
        }

        .admin-container.dark .date-input {
          background: #2c3e50;
          border-color: #34495e;
          color: #ffffff;
        }

        .sessions-view {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }

        .admin-container.dark .sessions-view {
          background: #2c3e50;
        }

        .view-toggle {
          display: flex;
          border-bottom: 1px solid #eee;
          padding: 20px;
        }

        .admin-container.dark .view-toggle {
          border-color: #34495e;
        }

        .view-btn {
          padding: 10px 20px;
          background: none;
          border: none;
          cursor: pointer;
          color: #7f8c8d;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .view-btn.active {
          color: #3498db;
          border-bottom: 2px solid #3498db;
        }

        .sessions-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
          padding: 20px;
        }

        @media (max-width: 768px) {
          .sessions-list {
            grid-template-columns: 1fr;
          }
        }

        .session-card {
          background: #f8f9fa;
          border-radius: 10px;
          overflow: hidden;
          transition: transform 0.3s;
        }

        .session-card:hover {
          transform: translateY(-5px);
        }

        .admin-container.dark .session-card {
          background: #34495e;
        }

        .session-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background: white;
        }

        .admin-container.dark .session-header {
          background: #2c3e50;
        }

        .session-type {
          padding: 5px 12px;
          border-radius: 20px;
          color: white;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .session-date {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .date-day {
          font-size: 1.5rem;
          font-weight: bold;
          color: #2c3e50;
        }

        .admin-container.dark .date-day {
          color: #ffffff;
        }

        .date-month {
          font-size: 0.8rem;
          color: #7f8c8d;
        }

        .session-body {
          padding: 15px;
        }

        .session-student {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }

        .session-student h4 {
          margin: 0 0 5px 0;
          color: #2c3e50;
          font-size: 1rem;
        }

        .admin-container.dark .session-student h4 {
          color: #ffffff;
        }

        .session-student p {
          margin: 0;
          color: #7f8c8d;
          font-size: 0.8rem;
        }

        .session-notes {
          margin: 10px 0 0 0;
          color: #95a5a6;
          font-size: 0.85rem;
          line-height: 1.4;
        }

        .session-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background: white;
          border-top: 1px solid #eee;
        }

        .admin-container.dark .session-footer {
          background: #2c3e50;
          border-color: #34495e;
        }

        .session-status {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .session-status.مكتملة {
          background: #d4edda;
          color: #155724;
        }

        .session-status.مجدولة {
          background: #d1ecf1;
          color: #0c5460;
        }

        .session-status.معلقة {
          background: #fff3cd;
          color: #856404;
        }

        .session-actions {
          display: flex;
          gap: 5px;
        }

        /* التقارير */
        .reports-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
        }

        @media (max-width: 1200px) {
          .reports-grid {
            grid-template-columns: 1fr;
          }
        }

        .report-card {
          background: white;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }

        .report-card.full {
          grid-column: 1 / -1;
        }

        .admin-container.dark .report-card {
          background: #2c3e50;
        }

        .report-card h3 {
          margin: 0 0 20px 0;
          color: #2c3e50;
          font-size: 1.2rem;
        }

        .admin-container.dark .report-card h3 {
          color: #ffffff;
        }

        .chart-placeholder {
          height: 200px;
          display: flex;
          align-items: flex-end;
          gap: 10px;
          padding: 20px 0;
        }.chart-bars {
          display: flex;
          align-items: flex-end;
          gap: 15px;
          width: 100%;
          height: 150px;
          padding: 0 20px;
        }

        .chart-bar-vertical {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex: 1;
          gap: 5px;
        }

        .bar-vertical-fill {
          width: 30px;
          border-radius: 6px 6px 0 0;
          background: linear-gradient(to top, #3498db, #2ecc71);
          transition: height 1s ease-out;
        }

        .bar-label {
          font-size: 0.8rem;
          color: #7f8c8d;
        }

        .performance-stats {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .perf-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 10px;
        }

        .admin-container.dark .perf-item {
          background: #34495e;
        }

        .perf-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }

        .perf-icon.success {
          background: rgba(39, 174, 96, 0.1);
          color: #27ae60;
        }

        .perf-icon.primary {
          background: rgba(52, 152, 219, 0.1);
          color: #3498db;
        }

        .perf-icon.warning {
          background: rgba(243, 156, 18, 0.1);
          color: #f39c12;
        }

        .perf-item h4 {
          margin: 0 0 5px 0;
          color: #2c3e50;
          font-size: 1.2rem;
        }

        .admin-container.dark .perf-item h4 {
          color: #ffffff;
        }

        .perf-item p {
          margin: 0;
          color: #7f8c8d;
          font-size: 0.9rem;
        }

        .top-students {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .top-student {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 10px;
        }

        .admin-container.dark .top-student {
          background: #34495e;
        }

        .rank {
          font-weight: bold;
          color: #3498db;
          font-size: 1.1rem;
          min-width: 30px;
        }

        .student-details {
          flex: 1;
        }

        .student-details h4 {
          margin: 0 0 5px 0;
          color: #2c3e50;
          font-size: 1rem;
        }

        .admin-container.dark .student-details h4 {
          color: #ffffff;
        }

        .student-details p {
          margin: 0;
          color: #7f8c8d;
          font-size: 0.8rem;
        }

        .student-score {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .score-badge {
          background: #ffeaa7;
          color: #d35400;
          padding: 4px 10px;
          border-radius: 15px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .detailed-report {
          background: white;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }

        .admin-container.dark .detailed-report {
          background: #2c3e50;
        }

        .detailed-report h3 {
          margin: 0 0 20px 0;
          color: #2c3e50;
          font-size: 1.2rem;
        }

        .admin-container.dark .detailed-report h3 {
          color: #ffffff;
        }

        .report-table {
          width: 100%;
          border-collapse: collapse;
        }

        .report-table th {
          background: #f8f9fa;
          padding: 15px;
          text-align: right;
          color: #2c3e50;
          font-weight: 600;
          border-bottom: 2px solid #eee;
          font-size: 0.9rem;
        }

        .admin-container.dark .report-table th {
          background: #34495e;
          color: #ffffff;
          border-color: #2c3e50;
        }

        .report-table td {
          padding: 15px;
          border-bottom: 1px solid #eee;
          color: #2c3e50;
          font-size: 0.9rem;
        }

        .admin-container.dark .report-table td {
          color: #ffffff;
          border-color: #2c3e50;
        }

        .trend-up {
          color: #27ae60;
        }

        .trend-down {
          color: #e74c3c;
        }

        /* الإعدادات */
        .settings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        @media (max-width: 768px) {
          .settings-grid {
            grid-template-columns: 1fr;
          }
        }

        .settings-card {
          background: white;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }

        .admin-container.dark .settings-card {
          background: #2c3e50;
        }

        .settings-card h3 {
          margin: 0 0 20px 0;
          color: #2c3e50;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .admin-container.dark .settings-card h3 {
          color: #ffffff;
        }

        .settings-group {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .setting-item.toggle {
          padding: 15px;
          background: #f8f9fa;
          border-radius: 10px;
        }

        .admin-container.dark .setting-item.toggle {
          background: #34495e;
        }

        .setting-item label {
          color: #2c3e50;
          font-weight: 500;
          font-size: 0.95rem;
        }

        .admin-container.dark .setting-item label {
          color: #ffffff;
        }

        .setting-item input[type="text"],
        .setting-item input[type="email"],
        .setting-item input[type="password"],
        .setting-item textarea {
          width: 200px;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 0.9rem;
          background: white;
          color: #2c3e50;
        }

        .admin-container.dark .setting-item input,
        .admin-container.dark .setting-item textarea {
          background: #34495e;
          border-color: #2c3e50;
          color: #ffffff;
        }

        .theme-selector {
          display: flex;
          gap: 10px;
        }

        .theme-btn {
          padding: 10px 20px;
          border: 1px solid #ddd;
          background: white;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
        }

        .theme-btn.active {
          background: #3498db;
          color: white;
          border-color: #3498db;
        }

        .admin-container.dark .theme-btn {
          background: #34495e;
          border-color: #2c3e50;
          color: #ffffff;
        }

        .language-select {
          width: 200px;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 6px;
          background: white;
          color: #2c3e50;
          font-size: 0.9rem;
        }

        .admin-container.dark .language-select {
          background: #34495e;
          border-color: #2c3e50;
          color: #ffffff;
        }

        .switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 24px;
        }

        .switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: .4s;
          border-radius: 34px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 16px;
          width: 16px;
          left: 4px;
          bottom: 4px;
          background-color: white;
          transition: .4s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: #3498db;
        }

        input:checked + .slider:before {
          transform: translateX(26px);
        }

        .notifications-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .notification-item {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 10px;
          border-left: 4px solid #3498db;
        }

        .notification-item.unread {
          background: #e3f2fd;
          border-left-color: #2196f3;
        }

        .admin-container.dark .notification-item {
          background: #34495e;
        }

        .notification-icon {
          font-size: 1.2rem;
        }

        .notification-content {
          flex: 1;
        }

        .notification-content h4 {
          margin: 0 0 5px 0;
          color: #2c3e50;
          font-size: 0.95rem;
        }

        .admin-container.dark .notification-content h4 {
          color: #ffffff;
        }

        .notification-content p {
          margin: 0 0 5px 0;
          color: #7f8c8d;
          font-size: 0.85rem;
        }

        .notification-time {
          font-size: 0.8rem;
          color: #95a5a6;
        }

        .mark-read-btn {
          background: none;
          border: none;
          color: #3498db;
          cursor: pointer;
          font-size: 1rem;
          padding: 0;
        }

        .danger-zone {
          background: #f8d7da;
          border: 2px dashed #e74c3c;
          border-radius: 12px;
          padding: 25px;
        }

        .admin-container.dark .danger-zone {
          background: rgba(231, 76, 60, 0.1);
          border-color: #e74c3c;
        }

        .danger-zone h3 {
          margin: 0 0 20px 0;
          color: #721c24;
          font-size: 1.2rem;
        }

        .admin-container.dark .danger-zone h3 {
          color: #f8d7da;
        }

        .danger-actions {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        /* النوافذ المنبثقة */
        .modal {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          z-index: 1000;
          animation: fadeIn 0.3s;
        }

        .modal-content {
          background: white;
          margin: 50px auto;
          padding: 30px;
          border-radius: 12px;
          width: 90%;
          max-width: 600px;
          max-height: 80vh;
          overflow-y: auto;
          position: relative;
          animation: slideIn 0.3s;
        }

        .modal-content.large {
          max-width: 800px;
        }

        .admin-container.dark .modal-content {
          background: #2c3e50;
        }

        .close {
          position: absolute;
          top: 20px;
          left: 25px;
          font-size: 1.5rem;
          cursor: pointer;
          color: #7f8c8d;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .close:hover {
          background: #f8f9fa;
        }

        .admin-container.dark .close:hover {
          background: #34495e;
        }

        .modal-content h2 {
          margin: 0 0 25px 0;
          color: #2c3e50;
          text-align: center;
        }

        .admin-container.dark .modal-content h2 {
          color: #ffffff;
        }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-row {
          display: flex;
          gap: 20px;
        }

        @media (max-width: 768px) {
          .form-row {
            flex-direction: column;
          }
        }

        .form-group {
          flex: 1;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #2c3e50;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .admin-container.dark .form-group label {
          color: #ffffff;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 0.9rem;
          background: white;
          color: #2c3e50;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #3498db;
          box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
        }

        .admin-container.dark .form-group input,
        .admin-container.dark .form-group select,
        .admin-container.dark .form-group textarea {
          background: #34495e;
          border-color: #2c3e50;
          color: #ffffff;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #eee;
        }

        .admin-container.dark .modal-actions {
          border-color: #34495e;
        }

        /* تفاصيل الطالب */
        .student-detail-header {
          display: flex;
          align-items: center;
          gap: 30px;
          margin-bottom: 30px;
        }

        .student-header-info h2 {
          margin: 0 0 10px 0;
          color: #2c3e50;
          text-align: right;
        }

        .admin-container.dark .student-header-info h2 {
          color: #ffffff;
        }

        .student-meta {
          display: flex;
          gap: 10px;
        }

        .student-detail-body {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .detail-section {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 20px;
        }

        .admin-container.dark .detail-section {
          background: #34495e;
        }

        .detail-section h3 {
          margin: 0 0 20px 0;
          color: #2c3e50;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .admin-container.dark .detail-section h3 {
          color: #ffffff;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }

        .info-item {
          background: white;
          padding: 15px;
          border-radius: 8px;
        }

        .admin-container.dark .info-item {
          background: #2c3e50;
        }

        .info-item label {
          display: block;
          margin-bottom: 8px;
          color: #7f8c8d;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .info-item p {
          margin: 0;
          color: #2c3e50;
          font-size: 0.95rem;
          font-weight: 500;
        }

        .admin-container.dark .info-item p {
          color: #ffffff;
        }

        .sessions-history {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .history-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          background: white;
          border-radius: 8px;
        }

        .admin-container.dark .history-item {
          background: #2c3e50;
        }

        .history-date {
          min-width: 100px;
          color: #3498db;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .history-details {
          flex: 1;
        }

        .history-details h4 {
          margin: 0 0 5px 0;
          color: #2c3e50;
          font-size: 1rem;
        }

        .admin-container.dark .history-details h4 {
          color: #ffffff;
        }

        .history-details p {
          margin: 0;
          color: #7f8c8d;
          font-size: 0.85rem;
        }

        .history-status {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .history-status.مكتملة {
          background: #d4edda;
          color: #155724;
        }

        .history-status.مجدولة {
          background: #d1ecf1;
          color: #0c5460;
        }

        .notes-textarea {
          width: 100%;
          min-height: 100px;
          padding: 15px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 0.9rem;
          background: white;
          color: #2c3e50;
          resize: vertical;
        }

        .admin-container.dark .notes-textarea {
          background: #34495e;
          border-color: #2c3e50;
          color: #ffffff;
        }.student-detail-footer {
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #eee;
        }

        .admin-container.dark .student-detail-footer {
          border-color: #34495e;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .admin-container {
            flex-direction: column;
          }
          
          .sidebar {
            width: 100%;
            height: auto;
          }
          
          .nav-menu {
            display: flex;
            overflow-x: auto;
            padding: 10px;
          }
          
          .nav-item {
            flex: 0 0 auto;
            white-space: nowrap;
          }
        }

        @media (max-width: 768px) {
          .top-bar {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
          }
          
          .header-actions {
            flex-direction: column;
            align-items: stretch;
          }
          
          .search-box {
            max-width: 100%;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .students-table-container {
            overflow-x: auto;
          }
          
          .actions-grid {
            grid-template-columns: 1fr;
          }
        }

        /* التمرير الناعم */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }

        .admin-container.dark ::-webkit-scrollbar-track {
          background: #2c3e50;
        }

        .admin-container.dark ::-webkit-scrollbar-thumb {
          background: #34495e;
        }

        .admin-container.dark ::-webkit-scrollbar-thumb:hover {
          background: #3d566e;
        }
      `}</style>
    </div>
  );
};

export default OFPPTAdminInterface;