const { v4: uuidv4 } = require('uuid');
const musicGenerator = require('../utils/musicGenerator');
const trackStorage = require('../utils/trackStorage');
const musicgenAPI = require('../services/musicgenAPI');

// In-memory storage for demo (use database in production)
let tracks = [];

const getDemoAudioUrl = (mood) => {
  const demoAudios = {
    focus: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
    calm: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
    creative: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
    anxiety: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
    energize: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3'
  };
  return demoAudios[mood] || demoAudios.focus;
};

const generateWithAI = async (track) => {
  try {
    // Use MusicGen API
    let result = await musicgenAPI.generateTrack({
      mood: track.mood,
      duration: track.duration,
      prompt: track.prompt
    });
    
    if (result.success) {
      const index = tracks.findIndex(t => t.id === track.id);
      if (index !== -1) {
        tracks[index] = {
          ...track,
          status: 'completed',
          progress: 100,
          audioBuffer: result.audioBuffer,
          completedAt: new Date(),
          provider: 'ai'
        };
      }
    } else {
      // Mark as failed if no AI generation works
      const index = tracks.findIndex(t => t.id === track.id);
      if (index !== -1) {
        tracks[index] = {
          ...track,
          status: 'failed',
          message: 'Music generation failed. Please try again.',
          progress: 0
        };
        
        // Auto-retry with simulation after 3 seconds
        setTimeout(() => {
          musicGenerator.generateTrack(track, (updatedTrack) => {
            const retryIndex = tracks.findIndex(t => t.id === track.id);
            if (retryIndex !== -1) {
              tracks[retryIndex] = {
                ...updatedTrack,
                demoAudioUrl: getDemoAudioUrl(updatedTrack.mood)
              };
            }
          });
        }, 3000);
      }
    }
  } catch (error) {
    console.error('AI generation failed:', error);
    // Mark as failed
    const index = tracks.findIndex(t => t.id === track.id);
    if (index !== -1) {
      tracks[index] = {
        ...track,
        status: 'failed',
        message: 'Music generation failed. Please try again.',
        progress: 0
      };
    }
  }
};

const generateMusic = async (req, res) => {
  try {
    const { prompt, mood, duration, sessionLength } = req.body;

    // Simulate music generation process
    const trackId = uuidv4();
    const generationStartTime = Date.now();

    // Create track metadata
    const track = {
      id: trackId,
      title: prompt || `${mood} Focus Session`,
      prompt: prompt || '',
      mood: mood || 'focus',
      duration: sessionLength || duration || 5,
      status: 'preparing',
      message: 'Preparing AI music generation...',
      createdAt: new Date(),
      generationStartTime,
      progress: 0,
      demoAudioUrl: getDemoAudioUrl(mood || 'focus')
    };

    tracks.push(track);

    // Add delay before starting generation
    setTimeout(() => {
      // Update status to generating
      const index = tracks.findIndex(t => t.id === trackId);
      if (index !== -1) {
        tracks[index].status = 'generating';
        tracks[index].message = 'AI is composing your music...';
      }
      generateWithAI(track);
    }, 2000); // 2 second delay

    res.json({
      success: true,
      trackId,
      message: 'Music generation started',
      estimatedTime: '2-3 minutes'
    });

  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({ 
      error: 'Failed to start music generation' 
    });
  }
};

const getTracks = (req, res) => {
  try {
    const sortedTracks = tracks
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map(track => ({
        ...track,
        audioUrl: track.status === 'completed' 
          ? (track.audioBuffer 
              ? `http://localhost:3002/api/music/tracks/${track.id}/stream` 
              : track.demoAudioUrl || getDemoAudioUrl(track.mood))
          : null
      }));

    res.json({
      success: true,
      tracks: sortedTracks,
      total: tracks.length
    });
  } catch (error) {
    console.error('Get tracks error:', error);
    res.status(500).json({ error: 'Failed to fetch tracks' });
  }
};

const getTrack = (req, res) => {
  try {
    const { id } = req.params;
    const track = tracks.find(t => t.id === id);

    if (!track) {
      return res.status(404).json({ error: 'Track not found' });
    }

    res.json({
      success: true,
      track: {
        ...track,
        audioUrl: track.status === 'completed' ? `/api/music/tracks/${track.id}/download` : null
      }
    });
  } catch (error) {
    console.error('Get track error:', error);
    res.status(500).json({ error: 'Failed to fetch track' });
  }
};

const deleteTrack = (req, res) => {
  try {
    const { id } = req.params;
    const trackIndex = tracks.findIndex(t => t.id === id);

    if (trackIndex === -1) {
      return res.status(404).json({ error: 'Track not found' });
    }

    tracks.splice(trackIndex, 1);

    res.json({
      success: true,
      message: 'Track deleted successfully'
    });
  } catch (error) {
    console.error('Delete track error:', error);
    res.status(500).json({ error: 'Failed to delete track' });
  }
};

const downloadTrack = (req, res) => {
  try {
    const { id } = req.params;
    const track = tracks.find(t => t.id === id);

    if (!track) {
      return res.status(404).json({ error: 'Track not found' });
    }

    if (track.status !== 'completed') {
      return res.status(400).json({ error: 'Track not ready for download' });
    }

    if (track.audioBuffer) {
      res.set({
        'Content-Type': 'audio/mpeg',
        'Content-Disposition': `attachment; filename="${track.title}.mp3"`
      });
      res.send(track.audioBuffer);
    } else {
      res.json({
        success: true,
        message: 'Demo track - no actual audio file',
        track: {
          id: track.id,
          title: track.title,
          format: 'mp3',
          duration: track.duration
        }
      });
    }
  } catch (error) {
    console.error('Download track error:', error);
    res.status(500).json({ error: 'Failed to download track' });
  }
};

const streamTrack = (req, res) => {
  try {
    const { id } = req.params;
    const track = tracks.find(t => t.id === id);

    if (!track || track.status !== 'completed') {
      return res.status(404).json({ error: 'Track not found or not ready' });
    }

    if (track.audioBuffer) {
      res.set({
        'Content-Type': 'audio/mpeg',
        'Accept-Ranges': 'bytes'
      });
      res.send(track.audioBuffer);
    } else {
      // Serve demo audio file based on mood
      const demoUrl = track.demoAudioUrl || getDemoAudioUrl(track.mood);
      res.redirect(demoUrl);
    }
  } catch (error) {
    console.error('Stream track error:', error);
    res.status(500).json({ error: 'Failed to stream track' });
  }
};

module.exports = {
  generateMusic,
  getTracks,
  getTrack,
  deleteTrack,
  downloadTrack,
  streamTrack
};