const fetch = require('node-fetch');

class MubertAPI {
  constructor() {
    this.baseURL = 'https://api-b2b.mubert.com/v2';
    this.license = process.env.MUBERT_LICENSE || 'ttmmubertlicense20210426';
    this.token = process.env.MUBERT_TOKEN || null;
  }

  async generateTrack({ mood, duration, prompt }) {
    try {
      const tags = this.getMoodTags(mood);
      const finalTags = prompt ? `${tags}, ${prompt}` : tags;

      const response = await fetch(`${this.baseURL}/GetServiceAccess`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: 'GetServiceAccess',
          params: {
            license: this.license,
            token: this.token,
            mode: 'track',
            format: 'mp3',
            duration: duration * 60,
            tags: finalTags,
            bitrate: 320
          }
        })
      });

      const data = await response.json();
      
      if (data.status === 1) {
        return {
          success: true,
          trackUrl: data.data.tasks[0].download_link,
          taskId: data.data.tasks[0].task_id
        };
      } else {
        throw new Error(data.error || 'Mubert API error');
      }
    } catch (error) {
      console.error('Mubert API error:', error);
      return { success: false, error: error.message };
    }
  }

  getMoodTags(mood) {
    const moodTags = {
      focus: 'ambient, concentration, minimal, peaceful, study',
      calm: 'relaxing, meditation, soft, tranquil, nature',
      creative: 'inspiring, uplifting, creative, flowing, artistic',
      anxiety: 'calming, stress-relief, gentle, soothing, healing',
      energize: 'motivating, positive, light, energetic, morning'
    };
    
    return moodTags[mood] || moodTags.focus;
  }
}

module.exports = new MubertAPI();