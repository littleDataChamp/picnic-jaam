import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Play, Pause, SkipBack, SkipForward, ListMusic, X } from 'lucide-react';
import { picnicSpots, tracks, categories } from './data';
import './index.css';

export default function App() {
  const [currentSpotIndex, setCurrentSpotIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(categories[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const audioRef = useRef(null);
  const spot = picnicSpots[currentSpotIndex];
  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => console.log("Audio file missing, visuals only."));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration);
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100 || 0);
    }
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percent = clickX / rect.width;
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = percent * audioRef.current.duration;
    }
  };

  const formatTime = (secs) => {
    if (isNaN(secs)) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <>
      <div className="background-container">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={spot.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{
              position: 'absolute',
              inset: '-5%',
              backgroundImage: `url(${spot.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        </AnimatePresence>
        <div className="background-overlay" style={{
          position: 'absolute', inset: 0, 
          background: 'linear-gradient(to bottom, rgba(30,25,20,0.1), rgba(20,18,15,0.7))', pointerEvents: 'none'
        }} />
        <div className="grain-layer" style={{
          position: 'absolute', inset: 0, opacity: 0.15, mixBlendMode: 'overlay', pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }} />
      </div>

      <div style={{ position: 'absolute', top: '2rem', right: '2rem', zIndex: 50 }}>
        <motion.button 
          whileHover={{ y: -2, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          style={{
            background: 'var(--clr-beige)', color: 'var(--clr-dark-brown)', padding: '12px 20px',
            borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
          }}
        >
          <MapPin size={18} /> Change Picnic Spot
        </motion.button>
        
        <AnimatePresence>
          {isDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              style={{
                position: 'absolute', top: 'calc(100% + 10px)', right: 0, width: 280,
                background: 'var(--clr-off-white)', borderRadius: '12px', overflow: 'hidden',
                boxShadow: '0 10px 40px rgba(0,0,0,0.4)', color: 'var(--clr-charcoal)'
              }}
            >
              <div style={{ padding: 16, background: 'var(--clr-beige)', fontWeight: 700, fontSize: '0.8rem', letterSpacing: 1 }}>
                📍 CHOOSE A MEMORY
              </div>
              <ul style={{ listStyle: 'none', maxHeight: 350, overflowY: 'auto' }}>
                {picnicSpots.map((s, idx) => (
                  <motion.li 
                    key={s.id}
                    whileHover={{ backgroundColor: 'rgba(0,0,0,0.03)', x: 4 }}
                    onClick={() => { setCurrentSpotIndex(idx); setIsDropdownOpen(false); }}
                    style={{ padding: 16, borderBottom: '1px solid rgba(0,0,0,0.05)', cursor: 'pointer' }}
                  >
                    <strong style={{ display: 'block', fontSize: '0.95rem' }}>📍 {s.location}</strong>
                    <span style={{ fontFamily: 'var(--font-hand)', fontSize: '1.1rem', color: 'var(--clr-faded-blue)' }}>{s.description}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <main style={{ position: 'absolute', top: '45%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', width: '100%', padding: '0 2rem', zIndex: 10 }}>
        <AnimatePresence mode="wait">
          <motion.h1
            key={spot.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.9, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '3rem', letterSpacing: 4, textShadow: '0 4px 16px rgba(0,0,0,0.6)' }}
          >
            {spot.title}
          </motion.h1>
        </AnimatePresence>
      </main>

      <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 900, padding: '0 20px', zIndex: 40 }}>
        <motion.div 
          className="glass-panel"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          style={{ padding: '20px 24px', borderRadius: 22, display: 'flex', alignItems: 'center', gap: 20 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, minWidth: 0 }}>
            <motion.div 
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              style={{ width: 72, height: 72, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
            >
              <img src={currentTrack.artwork} alt="Album" style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                onError={(e) => e.target.src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiBmaWxsPSIjMmIyYjJiIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2Q0ZGNkNiIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iNDAiIGZpbGw9IiM4YjhlODUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7DljwvdGV4dD48L3N2Zz4="} 
              />
            </motion.div>
            <div style={{ minWidth: 0 }}>
              {isPlaying && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: 2, color: 'var(--clr-muted-yellow)', marginBottom: 4 }}>PLAYING</motion.div>}
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentTrack.title}</h2>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentTrack.artist} • {currentTrack.year}</p>
            </div>
          </div>

          <div style={{ flex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <button className="icon-btn" onClick={prevTrack}><SkipBack size={24} /></button>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="play-btn" onClick={togglePlay}>
                {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
              </motion.button>
              <button className="icon-btn" onClick={nextTrack}><SkipForward size={24} /></button>
              <button className="icon-btn" onClick={() => setIsPlaylistOpen(true)}><ListMusic size={24} /></button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: 12 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', minWidth: 35 }}>{formatTime(currentTime)}</span>
              <div onClick={handleSeek} style={{ flex: 1, height: 24, display: 'flex', alignItems: 'center', cursor: 'pointer', position: 'relative' }}>
                <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.2)', borderRadius: 2 }} />
                <motion.div style={{ position: 'absolute', left: 0, height: 4, background: 'white', borderRadius: 2, width: `${progress}%` }} />
                <motion.div style={{ position: 'absolute', left: `${progress}%`, width: 12, height: 12, background: 'white', borderRadius: '50%', transform: 'translateX(-50%)', boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
              </div>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', minWidth: 35 }}>{formatTime(duration)}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isPlaylistOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsPlaylistOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)', zIndex: 90 }}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 400, maxWidth: '100vw', background: 'var(--clr-cream)', color: 'var(--clr-charcoal)', zIndex: 100, display: 'flex', flexDirection: 'column', boxShadow: '-10px 0 40px rgba(0,0,0,0.5)' }}
            >
              <div style={{ padding: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <h3 style={{ fontWeight: 700, letterSpacing: 2 }}>PLAYLIST</h3>
                <button onClick={() => setIsPlaylistOpen(false)} style={{ color: 'var(--clr-charcoal)' }}><X size={24} /></button>
              </div>
              <div className="playlist-categories" style={{ display: 'flex', overflowX: 'auto', padding: '16px 24px 0', gap: 20, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                {categories.map(cat => (
                  <button key={cat} onClick={() => setCurrentCategory(cat)} style={{ paddingBottom: 12, fontWeight: 600, fontSize: '0.85rem', color: currentCategory === cat ? 'var(--clr-charcoal)' : 'rgba(0,0,0,0.4)', position: 'relative' }}>
                    {cat}
                    {currentCategory === cat && <motion.div layoutId="underline" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: 'var(--clr-subtle-orange)' }} />}
                  </button>
                ))}
              </div>
              <div className="playlist-scroll" style={{ flex: 1, overflowY: 'auto', padding: '12px 0' }}>
                <AnimatePresence mode="popLayout">
                  {tracks.map((track, index) => track.category === currentCategory && (
                    <motion.div
                      key={track.title}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ backgroundColor: 'rgba(0,0,0,0.03)', x: 4 }}
                      onClick={() => { setCurrentTrackIndex(index); setIsPlaying(true); }}
                      style={{ display: 'flex', alignItems: 'center', padding: '12px 24px', gap: 16, cursor: 'pointer', background: index === currentTrackIndex ? 'rgba(0,0,0,0.05)' : 'transparent', borderLeft: index === currentTrackIndex ? '3px solid var(--clr-subtle-orange)' : '3px solid transparent' }}
                    >
                      <img src={track.artwork} alt={track.title} style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover' }} />
                      <div>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 4 }}>{track.title}</h4>
                        <p style={{ fontFamily: 'var(--font-hand)', fontSize: '1.1rem', color: 'rgba(0,0,0,0.6)' }}>{track.artist}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <audio ref={audioRef} src={currentTrack.audio} onTimeUpdate={handleTimeUpdate} onEnded={nextTrack} />
    </>
  );
}
