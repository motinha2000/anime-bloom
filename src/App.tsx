import { useState } from 'react'
import AnimeCard from './components/AnimeCard'
import Home from './pages/Home'
import './App.css'

function App() {

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-gray-300/50 shadow-md z-10 p-4 flex items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🌸</span>
          <h1 className="text-2xl font-bold text-slate-800 m-0">Anime Bloom</h1>
        </div>

        <div>
          <input type="text"
            placeholder="Pesquisar anime..."
            className="px-4 py-2 border border-gray-400 rounded-md focus:outline none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </header>

      <main className="pt-24">
        <h2>Body</h2>
      </main>
      <footer className="fixed left-0 bottom-0 w-full bg-gray-300/30 text-align-center justify-between p-4">
        Site de aprendizado da api de testes Jikan. ©2025
      </footer>
    </>
  )
}

export default App
