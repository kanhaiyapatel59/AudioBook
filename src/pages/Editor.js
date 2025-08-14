import React, { useState } from 'react';
import axios from 'axios';

const Editor = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState('');
  const [voice, setVoice] = useState('voice1');

  const handleGenerate = async () => {
    if (!text) return;

    setLoading(true);
    setAudioUrl('');

    try {
      const response = await axios.post('http://localhost:5001/api/generate', {
        text,
        voice
      });

      setAudioUrl(response.data.audioUrl);
      console.log('Audio generation successful:', response.data.message);
    } catch (error) {
      console.error('Error generating audio:', error);
      alert('Failed to generate audio. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold text-center mb-6 text-purple-800">AI Audio Editor</h1>
        <p className="text-center text-gray-600 mb-8">Enter your text below to generate human-like speech.</p>
        
        <textarea
          className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-600 mb-4"
          placeholder="Type or paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>
        
        <div className="mb-6">
          <label className="block text-gray-700 font-bold mb-2">Select a Voice:</label>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
            value={voice}
            onChange={(e) => setVoice(e.target.value)}
          >
            <option value="voice1">Female Voice 1</option>
            <option value="voice2">Male Voice 1</option>
            <option value="voice3">News Anchor</option>
          </select>
        </div>
        
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full px-4 py-3 text-lg font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-600 disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Generate Audio'}
        </button>
        
        {audioUrl && (
          <div className="mt-8 text-center">
            <h3 className="text-2xl font-bold text-purple-800 mb-4">Generated Audio</h3>
            <audio controls src={audioUrl} className="w-full" />
          </div>
          
        )}
      </div>
    </div>
  );
};

export default Editor;