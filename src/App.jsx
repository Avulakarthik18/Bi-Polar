import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AIPlayground from './components/AIPlayground'
import PipelineConsole from './components/PipelineConsole'
import ExperimentLab from './components/ExperimentLab'
import StorySections from './components/StorySections'
import TerminalREPL from './components/TerminalREPL'
import { soundEngine } from './utils/soundEngine'
import './index.css'

function App() {
  const [isUnstable, setIsUnstable] = useState(false)
  const [flash, setFlash] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    if (isUnstable) {
      document.body.classList.add('unstable')
    } else {
      document.body.classList.remove('unstable')
    }
  }, [isUnstable])

  const toggleMode = () => {
    soundEngine.playTransition()
    setFlash(true)
    setTimeout(() => {
      setIsUnstable(!isUnstable)
      if (!isUnstable) {
        soundEngine.startChaosStatic()
      } else {
        soundEngine.startStableHum()
      }
    }, 200)
    setTimeout(() => setFlash(false), 400)
  }

  const handleFirstInteraction = () => {
    if (isUnstable) {
      soundEngine.startChaosStatic()
    } else {
      soundEngine.startStableHum()
    }
    window.removeEventListener('click', handleFirstInteraction)
  }

  useEffect(() => {
    window.addEventListener('click', handleFirstInteraction)
    return () => window.removeEventListener('click', handleFirstInteraction)
  }, [isUnstable])

  return (
    <div className="app-container">
      <div className="custom-cursor" style={{ left: cursorPos.x, top: cursorPos.y }}></div>
      <div className={`flash-overlay ${flash ? 'flash-active' : ''}`}></div>

      <Navbar isUnstable={isUnstable} onToggle={toggleMode} />
      <Hero isUnstable={isUnstable} onToggle={toggleMode} />
      <AIPlayground isUnstable={isUnstable} onToggle={toggleMode} />
      <PipelineConsole isUnstable={isUnstable} />
      <ExperimentLab isUnstable={isUnstable} />
      <StorySections isUnstable={isUnstable} />
      <TerminalREPL isUnstable={isUnstable} onToggle={toggleMode} />
      
      <section id="about">
          <div className="card">
            <h2>{isUnstable ? 'The Void' : 'About Us'}</h2>
            <p>
              {isUnstable 
                ? 'We are the architects of the glitch. We build systems that learn to fail forward into higher states of consciousness.' 
                : 'We build adaptive AI systems that evolve beyond predictable behavior. Our lab focuses on the intersection of structured engineering and chaotic experimental intelligence.'}
            </p>
          </div>
      </section>

      <section id="contact">
          <div className="card" style={{ textAlign: 'center' }}>
            <h2>{isUnstable ? 'INITIATE SYNC' : 'Ready to Evolve?'}</h2>
            <p style={{ marginBottom: '2rem' }}>
              {isUnstable ? 'The signal is waiting. Connect your neural net.' : 'Let’s build the next generation of intelligent systems together.'}
            </p>
            <button className="primary-btn">{isUnstable ? 'CONNECT TO VOID' : 'Connect With Us'}</button>
          </div>
      </section>

      <footer style={{ padding: '4rem 2rem', textAlign: 'center', opacity: 0.6, fontSize: '0.9rem' }}>
        <p>&copy; 2026 Bipolar AI Lab. {isUnstable ? 'EXISTENCE IS EXPERIMENTAL.' : 'Engineering the Unpredictable.'}</p>
      </footer>
    </div>
  )
}

export default App
