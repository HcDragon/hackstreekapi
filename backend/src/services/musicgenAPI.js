const fetch = require('node-fetch');

class MusicgenAPI {
  constructor() {
    this.baseURL = process.env.MUSICGEN_API_URL || 'https://api-inference.huggingface.co/models/facebook/musicgen-small';
  }

  async generateTrack({ mood, duration, prompt }) {
    try {
      const finalPrompt = this.buildPrompt(mood, prompt, duration);
      
      const response = await fetch(this.baseURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          inputs: finalPrompt,
          parameters: {
            duration: Math.min(duration * 60, 30)
          }
        })
      });

      if (response.ok) {
        const audioBuffer = await response.buffer();
        return {
          success: true,
          audioBuffer,
          format: 'wav'
        };
      } else {
        const error = await response.text();
        throw new Error(error);
      }
    } catch (error) {
      console.error('Musicgen API error:', error);
      return { success: false, error: error.message };
    }
  }

  buildPrompt(mood, customPrompt, duration) {
    const moodPrompts = {
      focus: 'ambient minimal peaceful instrumental meditation',
      calm: 'relaxing soft gentle nature sounds peaceful',
      creative: 'inspiring uplifting creative flowing artistic',
      anxiety: 'calming stress-relief gentle soothing healing',
      energize: 'motivating positive light energetic upbeat'
    };

    const baseMood = moodPrompts[mood] || moodPrompts.focus;
    const durationText = duration <= 1 ? 'short' : duration <= 3 ? 'medium' : 'long';
    
    return customPrompt 
      ? `${baseMood} ${customPrompt} ${durationText} duration`
      : `${baseMood} ${durationText} duration ambient music`;
  }
}

module.exports = new MusicgenAPI();