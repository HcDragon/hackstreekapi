import React from 'react';
import './MainContent.css';

function MainContent({ 
  prompt, 
  onPromptChange, 
  selectedMood, 
  isGenerating, 
  onGenerate,
  currentTrack 
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate();
  };

  return (
    <div className="main-content">
      <div className="generation-section">
        <div className="prompt-container">
          <h2>Create Your Focus Music</h2>
          <p>Describe the type of ambient music you want to generate</p>
          
          <form onSubmit={handleSubmit} className="prompt-form">
            <div className="input-group">
              <textarea
                value={prompt}
                onChange={(e) => onPromptChange(e.target.value)}
                placeholder="e.g., Gentle rain sounds with soft piano melodies for deep concentration..."
                className="prompt-input"
                rows={4}
              />
              <div className="input-footer">
                <div className="selected-mood">
                  {selectedMood && (
                    <span className="mood-tag">
                      Mood: {selectedMood.charAt(0).toUpperCase() + selectedMood.slice(1)}
                    </span>
                  )}
                </div>
                <button 
                  type="submit"
                  className="generate-btn"
                  disabled={isGenerating || (!prompt && !selectedMood)}
                >
                  {isGenerating ? (
                    <>
                      <div className="spinner"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <span className="generate-icon">🎵</span>
                      Generate Music
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        {isGenerating && (
          <div className="generation-progress">
            <div className="progress-content">
              <div className="progress-animation">
                <div className="wave"></div>
                <div className="wave"></div>
                <div className="wave"></div>
              </div>
              <h3>Generating your focus music...</h3>
              <p>AI is composing ambient sounds tailored to your needs</p>
            </div>
          </div>
        )}

        {currentTrack && (
          <div className="now-playing">
            <div className="now-playing-content">
              <div className="track-info">
                <h3>Now Playing</h3>
                <h4>{currentTrack.title}</h4>
                <p>{currentTrack.mood} • {currentTrack.duration} minutes</p>
              </div>
              <div className="audio-visualizer">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="bar" style={{ animationDelay: `${i * 0.1}s` }}></div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MainContent;