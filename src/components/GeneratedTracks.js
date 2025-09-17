import React from 'react';
import './GeneratedTracks.css';

function GeneratedTracks({ tracks, onPlayTrack }) {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (tracks.length === 0) {
    return (
      <div className="generated-tracks empty">
        <div className="empty-state">
          <div className="empty-icon">🎵</div>
          <h3>No tracks generated yet</h3>
          <p>Create your first focus music track using the generator above</p>
        </div>
      </div>
    );
  }

  return (
    <div className="generated-tracks">
      <div className="tracks-header">
        <h2>Your Generated Tracks</h2>
        <span className="track-count">{tracks.length} track{tracks.length !== 1 ? 's' : ''}</span>
      </div>
      
      <div className="tracks-list">
        {tracks.map(track => (
          <div key={track.id} className={`track-item ${track.isPlaying ? 'playing' : ''}`}>
            <button 
              className="play-button"
              onClick={() => onPlayTrack(track.id)}
            >
              {track.isPlaying ? (
                <div className="pause-icon">
                  <div className="pause-bar"></div>
                  <div className="pause-bar"></div>
                </div>
              ) : (
                <div className="play-icon">▶</div>
              )}
            </button>
            
            <div className="track-info">
              <h4 className="track-title">{track.title}</h4>
              <div className="track-meta">
                <span className="track-mood">{track.mood}</span>
                <span className="track-duration">{track.duration} min</span>
                <span className="track-date">{formatDate(track.createdAt)}</span>
              </div>
              {track.prompt && (
                <p className="track-prompt">"{track.prompt}"</p>
              )}
            </div>
            
            <div className="track-actions">
              <button className="action-btn" title="Download">
                ⬇
              </button>
              <button className="action-btn" title="Share">
                🔗
              </button>
              <button className="action-btn" title="More options">
                ⋯
              </button>
            </div>
            
            {track.isPlaying && (
              <div className="playing-indicator">
                <div className="wave-mini"></div>
                <div className="wave-mini"></div>
                <div className="wave-mini"></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default GeneratedTracks;