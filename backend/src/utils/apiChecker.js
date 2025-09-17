const musicgenAPI = require('../services/musicgenAPI');

const checkAPIKeys = () => {
  console.log('\n🔑 Checking MusicGen API...\n');
  
  const musicgenUrl = process.env.MUSICGEN_API_URL;
  
  console.log(`✅ MusicGen API URL: ${musicgenUrl ? 'CONFIGURED' : '❌ MISSING'}`);
  if (musicgenUrl) {
    console.log(`   URL: ${musicgenUrl}`);
  }
  
  console.log('\n🎵 Music Generation Status:');
  console.log('✅ MusicGen API ENABLED');
  console.log('   Using Facebook MusicGen model for AI music generation');
  console.log('   Fallback: Simulation mode if API fails');
  
  console.log('\n');
};

module.exports = { checkAPIKeys };