// src/pages/LandingPage.js

import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="bg-gray-50 font-sans leading-normal tracking-normal">
      {/* Header and Hero Section */}
      <header className="py-12 bg-purple-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">EchoVerse</h1>
          <p className="text-xl font-light">Transform any text into a professional, human-like audiobook with the power of AI.</p>
          <div className="mt-8">
            {/* Call to action buttons */}
            <Link to="/register" className="bg-white text-purple-600 font-bold py-3 px-6 rounded-full text-lg shadow-lg hover:bg-gray-100 transition duration-300 mr-4">Sign Up Now</Link>
            <Link to="/login" className="bg-transparent border-2 border-white text-white font-bold py-3 px-6 rounded-full text-lg hover:bg-white hover:text-purple-600 transition duration-300">Log In</Link>
          </div>
        </div>
      </header>

      {/* Problem Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-purple-800">The Problem</h2>
          <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg flex-1 border-t-4 border-purple-600">
              <h3 className="text-2xl font-semibold mb-3">Expensive and Slow</h3>
              <p className="text-gray-600">Traditional audiobook production costs thousands and takes months, making it inaccessible for most creators.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg flex-1 border-t-4 border-purple-600">
              <h3 className="text-2xl font-semibold mb-3">Lack of Accessibility</h3>
              <p className="text-gray-600">Many people face barriers to consuming content due to limited audiobook availability.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg flex-1 border-t-4 border-purple-600">
              <h3 className="text-2xl font-semibold mb-3">Robotic Voices</h3>
              <p className="text-gray-600">Existing text-to-speech tools lack the natural emotion and tone needed for an engaging experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 text-purple-800">The Solution: EchoVerse</h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            EchoVerse is an **AI-powered web platform** that makes high-quality audiobook production fast, affordable, and accessible to everyone.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-purple-800">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold mb-3">Natural AI Voices</h3>
              <p className="text-gray-600">Choose from a diverse range of voices and customize accent, pitch, and emotion.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold mb-3">Multilingual Support</h3>
              <p className="text-gray-600">Reach a global audience with narration and optional translation in multiple languages.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold mb-3">Professional Polish</h3>
              <p className="text-gray-600">Add background music, sound effects, and chapter markers for a studio-quality finish.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold mb-3">Cloud-Powered Library</h3>
              <p className="text-gray-600">Securely save, manage, and download all your projects from your personal cloud library.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold mb-3">Advanced Editing</h3>
              <p className="text-gray-600">Fine-tune your audio with features like pronunciation editing and optional voice cloning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-purple-800 text-white text-center">
        <p>&copy; 2025 EchoVerse. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;