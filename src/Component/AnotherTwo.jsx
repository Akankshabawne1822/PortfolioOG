// VideoPlayer.jsx
// Single-file React component (JSX) to display and control the uploaded MP4.
// Uses Tailwind CSS for styling (no imports required in this file).
// Default `src` points to the uploaded file path on the server. Replace if needed.

import React, { useRef, useState, useEffect } from 'react'

export default function VideoPlayer({ src = '/mnt/data/a5a0fabd-2de3-48d1-b586-904badfc6f80.mp4', poster = '' }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    const onTime = () => setProgress((v.currentTime / v.duration) * 100 || 0)
    const onLoaded = () => setDuration(v.duration || 0)

    v.addEventListener('timeupdate', onTime)
    v.addEventListener('loadedmetadata', onLoaded)

    return () => {
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('loadedmetadata', onLoaded)
    }
  }, [])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const handleSeek = (e) => {
    const v = videoRef.current
    if (!v) return
    const rect = e.target.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const pct = clickX / rect.width
    v.currentTime = pct * v.duration
    setProgress(pct * 100)
  }

  const handleVolume = (value) => {
    const v = videoRef.current
    if (!v) return
    const vol = Math.max(0, Math.min(1, value))
    v.volume = vol
    setVolume(vol)
    setMuted(vol === 0)
  }

  const changeSpeed = (s) => {
    const v = videoRef.current
    if (!v) return
    v.playbackRate = s
    setSpeed(s)
  }

  const toggleFullscreen = async () => {
    const container = videoRef.current?.parentElement
    if (!container) return
    if (!document.fullscreenElement) {
      await container.requestFullscreen().catch(() => {})
      setIsFullscreen(true)
    } else {
      await document.exitFullscreen().catch(() => {})
      setIsFullscreen(false)
    }
  }

  const downloadVideo = () => {
    const a = document.createElement('a')
    a.href = src
    a.download = src.split('/').pop() || 'video.mp4'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const formatTime = (t = 0) => {
    if (!isFinite(t)) return '0:00'
    const h = Math.floor(t / 3600)
    const m = Math.floor((t % 3600) / 60)
    const s = Math.floor(t % 60)
    return h > 0 ? `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}` : `${m}:${String(s).padStart(2,'0')}`
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden" role="group">
        <div className="relative bg-black">
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            className="w-full h-auto max-h-[70vh] object-contain"
            onClick={togglePlay}
            onDoubleClick={toggleFullscreen}
            controls={false}
          />

          {/* Overlay controls */}
          <div className="absolute left-0 right-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
            <div className="flex items-center gap-3">
              <button onClick={togglePlay} className="px-3 py-2 rounded-md bg-white/10 hover:bg-white/20">
                {playing ? 'Pause' : 'Play'}
              </button>

              <div className="flex items-center gap-2">
                <button onClick={() => { setMuted(!muted); const v = videoRef.current; if (v) v.muted = !muted }} className="px-2 py-1 rounded-md bg-white/5">{muted ? 'Unmute' : 'Mute'}</button>
                <input type="range" min={0} max={1} step={0.01} value={volume} onChange={(e) => handleVolume(parseFloat(e.target.value))} />
              </div>

              <div className="flex-1">
                <div onClick={handleSeek} className="h-2 bg-white/20 rounded cursor-pointer relative">
                  <div className="absolute left-0 top-0 bottom-0 bg-white rounded" style={{ width: `${progress}%` }} />
                </div>
                <div className="text-xs mt-1 text-white/80">{formatTime((progress/100)*duration)} / {formatTime(duration)}</div>
              </div>

              <select value={speed} onChange={(e) => changeSpeed(parseFloat(e.target.value))} className="bg-white/5 rounded p-1">
                <option value={0.5}>0.5x</option>
                <option value={0.75}>0.75x</option>
                <option value={1}>1x</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2x</option>
              </select>

              <button onClick={toggleFullscreen} className="px-2 py-1 rounded-md bg-white/5">{isFullscreen ? 'Exit' : 'Fullscreen'}</button>

              <button onClick={downloadVideo} className="px-3 py-2 rounded-md bg-white/10">Download</button>
            </div>
          </div>
        </div>

        {/* Caption / metadata area */}
        <div className="p-4 bg-white">
          <h3 className="text-lg font-semibold">Uploaded Video</h3>
          <p className="text-sm text-gray-600 mt-1">Source: <code className="break-all">{src}</code></p>
          <p className="text-sm text-gray-600 mt-2">Tip: double-click the video to toggle fullscreen.</p>
        </div>
      </div>
    </div>
  )
}
