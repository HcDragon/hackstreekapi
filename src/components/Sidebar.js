import React from 'react';
import './Sidebar.css';

const moods = [
  { id: 'focus', name: 'Deep Focus', icon: '🎯', color: '#6366f1' },
  { id: 'calm', name: 'Calm Study', icon: '🌊', color: '#06b6d4' },
  { id: 'creative', name: 'Creative Flow', icon: '✨', color: '#8b5cf6' },
  { id: 'anxiety', name: 'Anxiety Relief', icon: '🌸', color: '#ec4899' },
  { id: 'energize', name: 'Gentle Energy', icon: '☀️', color: '#f59e0b' }
];

const durations = [15, 25, 45, 60, 90];

function Sidebar({ selectedMood, onMoodSelect, sessionLength, onSessionLengthChange }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>FocusAI</h1>
        <p>Generative Music Studio</p>
      </div>

      <div className="sidebar-section">
        <h3>Mood & Style</h3>
        <div className="mood-list">
          {moods.map(mood => (
            <button
              key={mood.id}
              className={`mood-item ${selectedMood === mood.id ? 'active' : ''}`}
              onClick={() => onMoodSelect(mood.id)}
              style={{ '--mood-color': mood.color }}
            >
              <span className="mood-icon">{mood.icon}</span>
              <span className="mood-name">{mood.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3>Session Length</h3>
        <div className="duration-grid">
          {durations.map(duration => (
            <button
              key={duration}
              className={`duration-item ${sessionLength === duration ? 'active' : ''}`}
              onClick={() => onSessionLengthChange(duration)}
            >
              {duration}m
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="credits">
          <p>✨ Powered by AI</p>
          <p>Generate unlimited focus music</p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;