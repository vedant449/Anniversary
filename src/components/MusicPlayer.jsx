import { useState } from 'react'
import { Music2, Pause, Play } from 'lucide-react'

export default function MusicPlayer({ audioRef, isPlaying, onToggle, started }) {
  const [unavailable, setUnavailable] = useState(false)

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/anniversary-music.mp3"
        loop
        preload="none"
        onError={() => setUnavailable(true)}
      />
      <button
        className={`music-toggle${isPlaying ? ' is-playing' : ''}`}
        type="button"
        onClick={onToggle}
        disabled={!started}
        aria-label={isPlaying ? 'Pause anniversary music' : 'Play anniversary music'}
        title={!started ? 'Music starts when the surprise is opened' : unavailable ? 'Add anniversary-music.mp3 to public/music to enable music' : isPlaying ? 'Pause music' : 'Play music'}
      >
        <span className="music-icon">{isPlaying ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}</span>
        <span className="music-label">{unavailable ? 'Add music' : isPlaying ? 'Now playing' : started ? 'Music paused' : 'Music off'}</span>
        {!unavailable && <span className="music-equalizer" aria-hidden="true"><i /><i /><i /></span>}
        <Music2 className="music-note" size={14} aria-hidden="true" />
      </button>
    </>
  )
}