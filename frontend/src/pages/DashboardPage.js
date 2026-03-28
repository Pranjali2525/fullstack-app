import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

// ── Stat Card ──────────────────────────────────────────
const StatCard = ({ icon, label, value, bg, delay }) => (
  <div className="stat-card" style={{ animationDelay: delay }}>
    <div className="stat-icon" style={{ background: bg }}>{icon}</div>
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
  </div>
);

// ── Leads Table ────────────────────────────────────────
const LeadsTable = ({ leads, loading }) => (
  <div className="data-table-card">
    <div className="table-header">
      <span className="table-title">🎯 Leads</span>
      <span className="table-count">{leads.length} records</span>
    </div>
    {loading ? (
      <div className="loading-state"><div className="spinner" /><span>Loading leads...</span></div>
    ) : (
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Company</th><th>Email</th><th>Status</th><th>Value</th><th>Date</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.company}</td>
              <td style={{ color: 'var(--text-muted)' }}>{lead.email}</td>
              <td>
                <span className={`badge badge-${lead.status.toLowerCase()}`}>{lead.status}</span>
              </td>
              <td style={{ color: 'var(--accent-light)', fontWeight: 600 }}>{lead.value}</td>
              <td style={{ color: 'var(--text-muted)' }}>{lead.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);

// ── Tasks Table ────────────────────────────────────────
const TasksTable = ({ tasks, loading }) => (
  <div className="data-table-card">
    <div className="table-header">
      <span className="table-title">✅ Tasks</span>
      <span className="table-count">{tasks.length} records</span>
    </div>
    {loading ? (
      <div className="loading-state"><div className="spinner" /><span>Loading tasks...</span></div>
    ) : (
      <table>
        <thead>
          <tr>
            <th>Task</th><th>Priority</th><th>Status</th><th>Assignee</th><th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>
                <span className={`badge badge-${task.priority.toLowerCase()}`}>{task.priority}</span>
              </td>
              <td>
                <span className={`badge ${
                  task.status === 'Completed' ? 'badge-completed' :
                  task.status === 'In Progress' ? 'badge-progress' : 'badge-pending'
                }`}>{task.status}</span>
              </td>
              <td>{task.assignee}</td>
              <td style={{ color: 'var(--text-muted)' }}>{task.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);

// ── Users Table ────────────────────────────────────────
const UsersTable = ({ users, loading }) => (
  <div className="data-table-card">
    <div className="table-header">
      <span className="table-title">👥 Team Members</span>
      <span className="table-count">{users.length} records</span>
    </div>
    {loading ? (
      <div className="loading-state"><div className="spinner" /><span>Loading users...</span></div>
    ) : (
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent), #8b5cf6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 700, color: 'white', flexShrink: 0
                  }}>
                    {u.name.charAt(0)}
                  </div>
                  {u.name}
                </div>
              </td>
              <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <span className={`badge badge-${u.status.toLowerCase()}`}>{u.status}</span>
              </td>
              <td style={{ color: 'var(--text-muted)' }}>{u.joined}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);

// ── Dashboard Page ─────────────────────────────────────
const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: '◈' },
  { id: 'leads', label: 'Leads', icon: '🎯' },
  { id: 'tasks', label: 'Tasks', icon: '✅' },
  { id: 'users', label: 'Team', icon: '👥' },
];

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [leads, setLeads] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingStates, setLoadingStates] = useState({ stats: true, leads: true, tasks: true, users: true });

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [statsRes, leadsRes, tasksRes, usersRes] = await Promise.all([
          axios.get('/api/dashboard/stats'),
          axios.get('/api/dashboard/leads'),
          axios.get('/api/dashboard/tasks'),
          axios.get('/api/dashboard/users'),
        ]);
        setStats(statsRes.data.data);
        setLeads(leadsRes.data.data);
        setTasks(tasksRes.data.data);
        setUsers(usersRes.data.data);
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoadingStates({ stats: false, leads: false, tasks: false, users: false });
      }
    };
    fetchAll();
  }, []);

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const getInitials = (name) => name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '??';

  const renderContent = () => {
    switch (activeTab) {
      case 'leads': return <LeadsTable leads={leads} loading={loadingStates.leads} />;
      case 'tasks': return <TasksTable tasks={tasks} loading={loadingStates.tasks} />;
      case 'users': return <UsersTable users={users} loading={loadingStates.users} />;
      default:
        return (
          <>
            <div className="stats-grid">
              <StatCard icon="🎯" label="Total Leads" value={stats?.totalLeads ?? '—'} bg="rgba(99,102,241,0.15)" delay="0.05s" />
              <StatCard icon="✅" label="Active Tasks" value={stats?.totalTasks ?? '—'} bg="rgba(245,158,11,0.15)" delay="0.1s" />
              <StatCard icon="👥" label="Team Members" value={stats?.totalUsers ?? '—'} bg="rgba(16,185,129,0.15)" delay="0.15s" />
              <StatCard icon="💰" label="Revenue" value={stats ? `₹${(stats.revenue / 1000).toFixed(0)}K` : '—'} bg="rgba(239,68,68,0.15)" delay="0.2s" />
            </div>
            <LeadsTable leads={leads.slice(0, 4)} loading={loadingStates.leads} />
          </>
        );
    }
  };

  const pageInfo = {
    overview: { title: `Good day, ${user?.name?.split(' ')[0] || 'there'} 👋`, subtitle: 'Here\'s what\'s happening with your business today.' },
    leads:    { title: 'Leads', subtitle: 'Track and manage your sales pipeline' },
    tasks:    { title: 'Tasks', subtitle: 'Stay on top of your team\'s work' },
    users:    { title: 'Team', subtitle: 'Manage your team members' },
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">⚡</div>
          <span className="sidebar-logo-text">NovaCRM</span>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">{getInitials(user?.name)}</div>
            <div className="user-info">
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-role">{user?.role || 'member'}</div>
            </div>
          </div>
          <button className="btn-logout" onClick={handleLogout}>
            <span>↩</span> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title">{pageInfo[activeTab].title}</h1>
          <p className="page-subtitle">{pageInfo[activeTab].subtitle}</p>
        </div>
        {renderContent()}
      </main>
    </div>
  );
}
