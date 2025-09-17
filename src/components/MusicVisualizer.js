import React, { useState, useEffect } from 'react';
import './MusicVisualizer.css';

function MusicVisualizer({ isPlaying, currentSession }) {
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [progress, setProgress] = useState(0);
  const [currentTrack, setCurrentTrack] = useState('');

  useEffect(() => {
    if (isPlaying && currentSession) {
      const interval = setInterval(() => {
        const elapsed = (Date.now() - currentSession.startTime) / 1000;
        const total = currentSession.duration * 60;
        const remaining = Math.max(0, total - elapsed);
        
        setTimeRemaining(remaining);
        setProgress((elapsed / total) * 100);
        
        if (remaining === 0) {
          setProgress(100);
        }
      }, 1000);

      // Simulate track generation
      const trackNames = {
        focus: ['Deep Concentration', 'Minimal Waves', 'Focused Breathing'],
        calm: ['Ocean Breeze', 'Gentle Rain', 'Peaceful Meadow'],
        creative: ['Inspiring Dawn', 'Creative Flow', 'Imagination'],
        anxiety: ['Stress Relief', 'Calming Presence', 'Inner Peace'],
        energize: ['Morning Light', 'Gentle Motivation', 'Positive Energy']
      };
      
      const tracks = trackNames[currentSession.mood] || ['Ambient Sound'];
      setCurrentTrack(tracks[Math.floor(Math.random() * tracks.length)]);

      return () => clearInterval(interval);
    }
  }, [isPlaying, currentSession]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isPlaying) {
    return (
      <div className="music-visualizer inactive">
        <div className="visualizer-placeholder">
          <div className="pulse-circle"></div>
          <p>Select your mood and start a session to begin generating music</p>
        </div>
      </div>
    );
  }

  return (
    <div className="music-visualizer active">
      <div className="session-info">
        <h3>Now Playing: {currentTrack}</h3>
        <p>Mood: {currentSession.mood.charAt(0).toUpperCase() + currentSession.mood.slice(1)}</p>
      </div>

      <div className="visualizer-animation">
        <div className="wave-container">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="wave-bar"
              style={{ 
                animationDelay: `${i * 0.1}s`,
                height: `${Math.random() * 60 + 20}px`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="time-display">
          <span>{formatTime(timeRemaining)}</span>
          <span>remaining</span>
        </div>
      </div>

      <div className="adaptive-info">
        <p>🎵 Music is adapting to your focus patterns</p>
      </div>
    </div>
  );
}

export default MusicVisualizer;