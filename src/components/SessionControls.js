import React from 'react';
import './SessionControls.css';

function SessionControls({ 
  sessionLength, 
  onSessionLengthChange, 
  isPlaying, 
  onStart, 
  onStop, 
  disabled 
}) {
  const sessionOptions = [15, 25, 45, 60, 90];

  return (
    <div className="session-controls">
      <h2>Session Settings</h2>
      
      <div className="duration-selector">
        <label>Session Duration (minutes)</label>
        <div className="duration-buttons">
          {sessionOptions.map(duration => (
            <button
              key={duration}
              className={`duration-btn ${sessionLength === duration ? 'active' : ''}`}
              onClick={() => onSessionLengthChange(duration)}
              disabled={isPlaying}
            >
              {duration}m
            </button>
          ))}
        </div>
      </div>

      <div className="playback-controls">
        {!isPlaying ? (
          <button 
            className="play-btn"
            onClick={onStart}
            disabled={disabled}
          >
            <span className="play-icon">▶</span>
            Start Focus Session
          </button>
        ) : (
          <button 
            className="stop-btn"
            onClick={onStop}
          >
            <span className="stop-icon">⏹</span>
            Stop Session
          </button>
        )}
      </div>

      {disabled && (
        <p className="hint">Select a mood to start your session</p>
      )}
    </div>
  );
}

export default SessionControls;