# MusicGen AI Music Generation Setup
python
# Legitimate ways to use MusicGen:

from transformers import MusicgenForConditionalGeneration
from transformers import AutoProcessor
import torch

def setup_musicgen():
    # Load the official, public MusicGen model
    model = MusicgenForConditionalGeneration.from_pretrained("facebook/musicgen-small")
    processor = AutoProcessor.from_pretrained("facebook/musicgen-small")
    return model, processor

def generate_music(model, processor, prompt, duration=10):
    # Generate music legally using the public model
    inputs = processor(
        text=[prompt],
        padding=True,
        return_tensors="pt",
    )
    
    audio_values = model.generate(
        **inputs,
        max_new_tokens=duration * 50,  # Approximate tokens for duration
        do_sample=True
    )
    
    return audio_values

# Usage example with proper attribution
MODEL_ATTRIBUTION = "Using Meta's MusicGen (facebook/musicgen-small) - https://huggingface.co/facebook/musicgen-small"
## 🎵 MusicGen API

### **Facebook MusicGen Model**
- **Model**: `facebook/musicgen-small`
- **API**: Direct model inference
- **Free**: No authentication required
- **Duration**: Up to 30 seconds per generation

## 🔄 Fallback System

The app uses this priority order:
1. **MusicGen API** - Direct model access
2. **Simulation** - Always works as fallback

## 🚀 Quick Start

1. **No setup required** - MusicGen API is pre-configured
2. **Start backend**:
   ```bash
   npm start
   ```
3. **Generate music** - Uses MusicGen AI!

## 📝 Notes

- **MusicGen**: 30-second limit per generation
- **No authentication**: Direct API access
- **Automatic fallback**: Simulation if API fails
- **High quality**: Facebook's trained music model

The app automatically uses MusicGen for AI music generation!