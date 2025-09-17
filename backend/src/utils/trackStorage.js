const fs = require('fs');
const path = require('path');

// In production, this would handle file storage (AWS S3, local filesystem, etc.)
class TrackStorage {
  constructor() {
    this.storageDir = path.join(__dirname, '../../storage/tracks');
    this.ensureStorageDir();
  }

  ensureStorageDir() {
    if (!fs.existsSync(this.storageDir)) {
      fs.mkdirSync(this.storageDir, { recursive: true });
    }
  }

  async saveTrack(trackId, audioBuffer) {
    try {
      const filePath = path.join(this.storageDir, `${trackId}.mp3`);
      await fs.promises.writeFile(filePath, audioBuffer);
      return filePath;
    } catch (error) {
      console.error('Error saving track:', error);
      throw error;
    }
  }

  async getTrack(trackId) {
    try {
      const filePath = path.join(this.storageDir, `${trackId}.mp3`);
      
      if (!fs.existsSync(filePath)) {
        return null;
      }
      
      return fs.createReadStream(filePath);
    } catch (error) {
      console.error('Error getting track:', error);
      throw error;
    }
  }

  async deleteTrack(trackId) {
    try {
      const filePath = path.join(this.storageDir, `${trackId}.mp3`);
      
      if (fs.existsSync(filePath)) {
        await fs.promises.unlink(filePath);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Error deleting track:', error);
      throw error;
    }
  }

  getTrackPath(trackId) {
    return path.join(this.storageDir, `${trackId}.mp3`);
  }

  trackExists(trackId) {
    const filePath = this.getTrackPath(trackId);
    return fs.existsSync(filePath);
  }
}

module.exports = new TrackStorage();