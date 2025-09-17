import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import GeneratedTracks from './components/GeneratedTracks';
import './App.css';

function App() {
  const [selectedMood, setSelectedMood] = useState('');
  const [sessionLength, setSessionLength] = useState(25);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTracks, setGeneratedTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [prompt, setPrompt] = useState('');

  const generateMusic = () => {
    if (!selectedMood && !prompt) return;
    
    setIsGenerating(true);
    
    // Simulate music generation
    setTimeout(() => {
      const newTrack = {
        id: Date.now(),
        title: prompt || `${selectedMood} Focus Session`,
        mood: selectedMood,
        duration: sessionLength,
        prompt: prompt,
        createdAt: new Date(),
        isPlaying: false
      };
      
      setGeneratedTracks(prev => [newTrack, ...prev]);
      setIsGenerating(false);
      setPrompt('');
    }, 3000);
  };

  const playTrack = (trackId) => {
    const track = generatedTracks.find(t => t.id === trackId);
    const willPlay = !track?.isPlaying;
    
    setGeneratedTracks(prev => 
      prev.map(t => ({
        ...t,
        isPlaying: t.id === trackId ? willPlay : false
      }))
    );
    
    setCurrentTrack(willPlay ? { ...track, isPlaying: true } : null);
  };

  return (
    <div className="app">
      <Sidebar 
        selectedMood={selectedMood}
        onMoodSelect={setSelectedMood}
        sessionLength={sessionLength}
        onSessionLengthChange={setSessionLength}
      />
      
      <div className="main-container">
        <MainContent
          prompt={prompt}
          onPromptChange={setPrompt}
          selectedMood={selectedMood}
          isGenerating={isGenerating}
          onGenerate={generateMusic}
          currentTrack={currentTrack}
        />
        
        <GeneratedTracks
          tracks={generatedTracks}
          onPlayTrack={playTrack}
        />
      </div>
    </div>
  );
}

export default App;