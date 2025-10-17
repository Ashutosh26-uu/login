import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ email, onLogout, isDarkMode, toggleTheme }) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [projects] = useState([
    { id: 1, name: 'Website Redesign', status: 'In Progress', progress: 75 },
    { id: 2, name: 'Mobile App', status: 'Completed', progress: 100 },
    { id: 3, name: 'Brand Identity', status: 'Planning', progress: 25 }
  ]);
  const [messages] = useState([
    { id: 1, from: 'Ashutosh Mishra', subject: 'Project Update', time: '2 hours ago' },
    { id: 2, from: 'Raj Mishra', subject: 'Meeting Tomorrow', time: '5 hours ago' },
    { id: 3, from: 'Ravi', subject: 'Weekly Report', time: '1 day ago' }
  ]);

  const renderContent = () => {
    switch(activeSection) {
      case 'profile':
        return (
          <div className="section-content">
            <h2>👤 Profile Settings</h2>
            <div className="profile-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" value={email.split('@')[0]} readOnly />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={email} readOnly />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select>
                  <option>Active</option>
                  <option>Away</option>
                  <option>Busy</option>
                </select>
              </div>
              <button className="save-btn">Save Changes</button>
            </div>
          </div>
        );
      case 'messages':
        return (
          <div className="section-content">
            <h2>💬 Messages</h2>
            <div className="messages-list">
              {messages.map(msg => (
                <div key={msg.id} className="message-item">
                  <div className="message-avatar">{msg.from.charAt(0)}</div>
                  <div className="message-details">
                    <h4>{msg.from}</h4>
                    <p>{msg.subject}</p>
                    <span className="message-time">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="section-content">
            <h2>⚙️ Settings</h2>
            <div className="settings-grid">
              <div className="setting-item">
                <h4>Theme</h4>
                <button onClick={toggleTheme} className="setting-btn">
                  {isDarkMode ? 'Switch to Light' : 'Switch to Dark'}
                </button>
              </div>
              <div className="setting-item">
                <h4>Notifications</h4>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="setting-item">
                <h4>Language</h4>
                <select>
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 'analytics':
        return (
          <div className="section-content">
            <h2>📈 Analytics</h2>
            <div className="analytics-grid">
              <div className="analytics-card">
                <h4>Projects Overview</h4>
                {projects.map(project => (
                  <div key={project.id} className="project-item">
                    <div className="project-info">
                      <span>{project.name}</span>
                      <span className={`status ${project.status.toLowerCase().replace(' ', '-')}`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress" style={{width: `${project.progress}%`}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return (
          <>
            <div className="user-info">
              <div className="user-avatar">
                {email.charAt(0).toUpperCase()}
                <div className="avatar-ring"></div>
              </div>
              <div className="user-details">
                <h2>Hello! 👋</h2>
                <p className="user-email">{email}</p>
                <p className="welcome-text">Welcome to your creative workspace</p>
                <div className="status-badge">🟢 Online</div>
              </div>
            </div>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-number">{projects.length}</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">💬</div>
                <div className="stat-number">{messages.length}</div>
                <div className="stat-label">Messages</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-number">{projects.filter(p => p.status === 'Completed').length}</div>
                <div className="stat-label">Completed</div>
              </div>
            </div>
            
            <div className="dashboard-cards">
              <div className="card gradient-1" onClick={() => setActiveSection('profile')}>
                <div className="card-icon">👤</div>
                <h3>Profile</h3>
                <p>Manage your account settings</p>
                <div className="card-arrow">→</div>
              </div>
              <div className="card gradient-2" onClick={() => setActiveSection('messages')}>
                <div className="card-icon">💬</div>
                <h3>Messages</h3>
                <p>Check your latest messages</p>
                <div className="card-arrow">→</div>
              </div>
              <div className="card gradient-3" onClick={() => setActiveSection('settings')}>
                <div className="card-icon">⚙️</div>
                <h3>Settings</h3>
                <p>Configure your preferences</p>
                <div className="card-arrow">→</div>
              </div>
              <div className="card gradient-4" onClick={() => setActiveSection('analytics')}>
                <div className="card-icon">📈</div>
                <h3>Analytics</h3>
                <p>View your performance data</p>
                <div className="card-arrow">→</div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className={`dashboard-container ${isDarkMode ? 'dark' : ''}`}>
      <div className="floating-shapes">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
      </div>
      
      <div className="dashboard-header">
        <div className="header-left">
          <h1>✨ Dashboard</h1>
          {activeSection !== 'dashboard' && (
            <button onClick={() => setActiveSection('dashboard')} className="back-btn">
              ← Back
            </button>
          )}
        </div>
        <div className="header-actions">
          <button onClick={toggleTheme} className="theme-toggle">
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
      
      <div className="dashboard-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default Dashboard;