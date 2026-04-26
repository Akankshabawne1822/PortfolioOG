import React, { useRef, useState, useEffect } from "react";

// VideoPlayer.jsx
// Default-exported React component (JSX) using Tailwind CSS for styling.
// Usage: <VideoPlayer src="/path/to/video.mp4" poster="/path/to/poster.jpg" captions="/path/to/captions.vtt" />
// If you want to play the uploaded file in a local dev server, move the file into your project's
// public/ directory (e.g. public/video.mp4) and then pass src="/video.mp4".

export default function VideoPlayer({
  src = "/video.mp4",
  poster = "",
  captions = undefined,
  className = "",
  autoPlay = false,
  loop = false,
  muted = false,
}) {
  const videoRef = useRef(null);
  const progressRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(muted);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onTimeUpdate = () => setCurrentTime(v.currentTime);
    const onLoadedMeta = () => setDuration(v.duration || 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    v.addEventListener("timeupdate", onTimeUpdate);
    v.addEventListener("loadedmetadata", onLoadedMeta);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);

    return () => {
      v.removeEventListener("timeupdate", onTimeUpdate);
      v.removeEventListener("loadedmetadata", onLoadedMeta);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = isMuted;
  }, [isMuted]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) v.play();
    else v.pause();
  };

  const handleProgressClick = (e) => {
    const bar = progressRef.current;
    const v = videoRef.current;
    if (!bar || !v) return;
    const rect = bar.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    v.currentTime = percent * v.duration;
    setCurrentTime(v.currentTime);
  };

  const formatTime = (s = 0) => {
    if (!isFinite(s)) return "0:00";
    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = Math.floor(s % 60);
    return hh > 0 ? `${hh}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}` : `${mm}:${String(ss).padStart(2, "0")}`;
  };

  const toggleMute = () => setIsMuted((m) => !m);

  const changeVolume = (val) => {
    const v = videoRef.current;
    if (!v) return;
    const clamped = Math.max(0, Math.min(1, val));
    v.volume = clamped;
    setVolume(clamped);
    setIsMuted(clamped === 0);
  };

  const toggleFullscreen = async () => {
    const el = videoRef.current;
    if (!el) return;

    const container = el.parentElement;
    if (!container) return;

    if (!document.fullscreenElement) {
      try {
        await container.requestFullscreen();
        setIsFullscreen(true);
      } catch (e) {
        console.warn("Fullscreen request failed", e);
      }
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className={`max-w-4xl mx-auto p-4 ${className}`}>
      <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg">
        <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            className="absolute top-0 left-0 w-full h-full object-contain bg-black"
            playsInline
            autoPlay={autoPlay}
            loop={loop}
            muted={muted}
            tabIndex={0}
            onDoubleClick={toggleFullscreen}
          >
            {captions && <track kind="subtitles" srcLang="en" src={captions} default />}
            Sorry — your browser does not support the HTML5 Video element.
          </video>

          {/* Controls overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition"
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? (
                  <svg xmlns="public/Resourses/Screen Recording 2026-04-26 143810.mp4" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 6h4v12H6zM14 6h4v12h-4z" />
                  </svg>
                ) : (
                  <svg xmlns="public/Resourses/Screen Recording 2026-04-26 143810.mp4" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              <div className="flex-1">
                <div
                  ref={progressRef}
                  onClick={handleProgressClick}
                  className="h-2 rounded-md bg-white/20 cursor-pointer relative"
                  aria-label="Seek bar"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 rounded-md bg-white/70"
                    style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs mt-1 text-white/80">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={toggleMute} className="p-2 rounded-md bg-white/10 hover:bg-white/20" aria-label="Mute">
                  {isMuted || volume === 0 ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16.5 12l3.5 3.5-1.5 1.5L15 13.5 10 18H6V6h4l5 5 3.5-3.5L20 9.5z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 10v4h4l5 5V5L7 10H3z" />
                    </svg>
                  )}
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => changeVolume(parseFloat(e.target.value))}
                  className="w-20"
                  aria-label="Volume"
                />

                <button
                  onClick={toggleFullscreen}
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20"
                  aria-label="Fullscreen"
                >
                  <svg xmlns="public/Resourses/video/ScreenRecording2026-04-26143810.mp4" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 14H5v5h5v-2H7v-3zm12 5h-3v2h5v-5h-2v3zM7 5h3V3H5v5h2V5zm9 0h3v3h2V3h-5v2z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Download / source info footer */}
        <div className="px-4 py-2 text-sm text-white/80 flex items-center justify-between">
          <div>
            <strong>Source:</strong>
            <span className="ml-2">{src}</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={src}
              download
              className="px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 text-xs"
              target="_blank"
              rel="noreferrer"
            >
              Download
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
