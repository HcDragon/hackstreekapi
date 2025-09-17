import React from 'react';
import './MoodSelector.css';

const moods = [
  { id: 'focus', name: 'Deep Focus', icon: '🎯', description: 'Minimal ambient sounds for concentration' },
  { id: 'calm', name: 'Calm Study', icon: '🌊', description: 'Gentle waves and soft tones' },
  { id: 'creative', name: 'Creative Flow', icon: '✨', description: 'Inspiring melodies for brainstorming' },
  { id: 'anxiety', name: 'Anxiety Relief', icon: '🌸', description: 'Soothing sounds to reduce stress' },
  { id: 'energize', name: 'Gentle Energy', icon: '☀️', description: 'Uplifting but non-distracting' }
];

function MoodSelector({ selectedMood, onMoodSelect }) {
  return (
    <div className="mood-selector">
      <h2>Choose Your Mood</h2>
      <div className="mood-grid">
        {moods.map(mood => (
          <button
            key={mood.id}
            className={`mood-card ${selectedMood === mood.id ? 'selected' : ''}`}
            onClick={() => onMoodSelect(mood.id)}
          >
            <div className="mood-icon">{mood.icon}</div>
            <h3>{mood.name}</h3>
            <p>{mood.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;