@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Exo+2:wght@300;400;500;600;700&display=swap');

* { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --bg: #000000;
  --surface: rgba(15, 20, 30, 0.8);
  --border: rgba(0, 180, 255, 0.3);
  --text: #e0e8f0;
  --text-dim: #7a8a9a;
  --primary: #00b4ff;
  --primary-glow: rgba(0, 180, 255, 0.5);
  --accent: #ff00e6;
  --success: #00ff88;
  --danger: #ff3366;
  --warning: #ffaa00;
}

body {
  font-family: 'Exo 2', sans-serif;
  background: #000;
  color: var(--text);
  min-height: 100vh;
  overflow-x: hidden;
  position: relative;
}

body::before {
  content: '';
  position: fixed;
  inset: 0;
  background: 
    radial-gradient(circle at 20% 50%, rgba(0, 180, 255, 0.1), transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 0, 230, 0.1), transparent 50%);
  pointer-events: none;
  z-index: 0;
}

h1, h2, h3 {
  font-family: 'Orbitron', sans-serif;
  font-weight: 800;
  letter-spacing: 0.05em;
}

/* Scrollbar */
::-webkit-scrollbar { width: 10px; }
::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.5); }
::-webkit-scrollbar-thumb { 
  background: linear-gradient(180deg, var(--primary), var(--accent));
  border-radius: 5px;
}

/* Card */
.card {
  background: var(--surface);
  backdrop-filter: blur(30px);
  border: 1px solid var(--border);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(0, 180, 255, 0.1), transparent);
  opacity: 0;
  transition: opacity 0.4s;
}

.card:hover::before { opacity: 1; }
.card:hover {
  border-color: var(--primary);
  box-shadow: 0 0 40px var(--primary-glow);
  transform: translateY(-4px);
}

/* Button */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 32px;
  border: none;
  border-radius: 12px;
  font-family: 'Orbitron', sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
  transform: translateX(-100%);
  transition: transform 0.6s;
}

.btn:hover::before { transform: translateX(100%); }
.btn:active { transform: scale(0.95); }

.btn-primary {
  background: linear-gradient(135deg, #00b4ff, #0080ff);
  color: #fff;
  box-shadow: 0 8px 30px rgba(0, 180, 255, 0.4);
}

.btn-primary:hover {
  box-shadow: 0 12px 40px rgba(0, 180, 255, 0.6);
  transform: translateY(-2px);
}

.btn-secondary {
  background: transparent;
  color: var(--primary);
  border: 2px solid var(--primary);
}

.btn-secondary:hover {
  background: rgba(0, 180, 255, 0.1);
  box-shadow: 0 0 20px var(--primary-glow);
}

.btn-danger {
  background: linear-gradient(135deg, #ff3366, #ff0055);
  color: #fff;
  box-shadow: 0 8px 30px rgba(255, 51, 102, 0.4);
}

.btn-sm { padding: 10px 20px; font-size: 12px; }
.btn-lg { padding: 18px 40px; font-size: 16px; }

/* Input */
.input {
  background: rgba(0, 10, 20, 0.8);
  border: 2px solid var(--border);
  border-radius: 12px;
  color: var(--text);
  font-family: 'Exo 2', sans-serif;
  font-size: 15px;
  padding: 14px 20px;
  width: 100%;
  transition: all 0.3s;
  outline: none;
}

.input::placeholder { color: var(--text-dim); }
.input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 20px var(--primary-glow);
  background: rgba(0, 20, 40, 0.9);
}

/* Menu Background */
.menu-bg {
  position: fixed;
  inset: 0;
  background: #000;
  z-index: 0;
}

.menu-bg-img {
  position: fixed;
  inset: 0;
  background: url('https://get.run/upload/iblock/900/g0ky9u9n58z0jw8j1xa3botdff2p3sh2.jpg') center/cover;
  opacity: 0.15;
  filter: brightness(0.5) contrast(1.2);
  z-index: 0;
}

.menu-bg::after {
  content: '';
  position: fixed;
  inset: 0;
  background: 
    radial-gradient(circle at 30% 40%, rgba(0, 180, 255, 0.15), transparent 60%),
    radial-gradient(circle at 70% 70%, rgba(255, 0, 230, 0.15), transparent 60%);
  z-index: 1;
}

/* Grid scan effect */
.scan-grid {
  position: fixed;
  inset: 0;
  background-image: 
    linear-gradient(rgba(0, 180, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 180, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
  z-index: 2;
}

/* Lock Icon */
.lock-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  transition: all 0.3s;
  cursor: pointer;
  background: rgba(0, 0, 0, 0.6);
  border: 2px solid;
}

.lock-icon.locked {
  border-color: var(--danger);
  color: var(--danger);
}

.lock-icon.locked:hover {
  border-color: #ff6688;
  background: rgba(255, 51, 102, 0.1);
  box-shadow: 0 0 20px rgba(255, 51, 102, 0.4);
  transform: scale(1.1);
}

.lock-icon.unlocked {
  border-color: var(--success);
  color: var(--success);
  box-shadow: 0 0 15px rgba(0, 255, 136, 0.3);
}

.lock-icon.blocked {
  border-color: var(--text-dim);
  color: var(--text-dim);
  cursor: not-allowed;
  opacity: 0.4;
}

/* Char Row */
.char-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: 16px;
  border: 2px solid var(--border);
  background: rgba(0, 10, 20, 0.6);
  transition: all 0.3s;
  position: relative;
}

.char-row:hover {
  border-color: var(--primary);
  background: rgba(0, 20, 40, 0.7);
  box-shadow: 0 0 20px var(--primary-glow);
}

.char-row.revealed {
  border-color: var(--success);
  background: rgba(0, 40, 20, 0.3);
  box-shadow: 0 0 20px rgba(0, 255, 136, 0.2);
}

.char-row.revealed::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: var(--success);
  border-radius: 16px 0 0 16px;
}

/* Tag */
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 11px;
  font-family: 'Orbitron', sans-serif;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: 2px solid;
}

.tag-primary {
  background: rgba(0, 180, 255, 0.15);
  color: var(--primary);
  border-color: var(--primary);
  box-shadow: 0 0 15px rgba(0, 180, 255, 0.3);
}

.tag-success {
  background: rgba(0, 255, 136, 0.15);
  color: var(--success);
  border-color: var(--success);
}

.tag-warning {
  background: rgba(255, 170, 0, 0.15);
  color: var(--warning);
  border-color: var(--warning);
}

.tag-danger {
  background: rgba(255, 51, 102, 0.15);
  color: var(--danger);
  border-color: var(--danger);
}

.tag-dim {
  background: rgba(122, 138, 154, 0.15);
  color: var(--text-dim);
  border-color: var(--text-dim);
}

/* Alert */
.alert {
  padding: 16px 20px;
  border-radius: 12px;
  font-size: 14px;
  border: 2px solid;
  display: flex;
  align-items: center;
  gap: 12px;
  animation: slideIn 0.4s ease;
}

.alert-info {
  background: rgba(0, 180, 255, 0.1);
  border-color: var(--primary);
  color: var(--primary);
}

.alert-success {
  background: rgba(0, 255, 136, 0.1);
  border-color: var(--success);
  color: var(--success);
}

.alert-warning {
  background: rgba(255, 170, 0, 0.1);
  border-color: var(--warning);
  color: var(--warning);
}

.alert-danger {
  background: rgba(255, 51, 102, 0.1);
  border-color: var(--danger);
  color: var(--danger);
}

/* Progress Bar */
.progress-bar {
  height: 8px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.5);
  overflow: hidden;
  position: relative;
}

.progress-bar::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
  animation: shimmer 2s infinite;
}

.progress-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.progress-fill::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  animation: shimmer 1.5s infinite;
}

/* Player Card */
.player-card {
  background: var(--surface);
  backdrop-filter: blur(30px);
  border: 2px solid var(--border);
  border-radius: 16px;
  padding: 20px;
  transition: all 0.3s;
}

.player-card:hover {
  border-color: var(--primary);
  box-shadow: 0 0 30px var(--primary-glow);
  transform: translateY(-4px);
}

.player-card.kicked {
  opacity: 0.3;
  border-color: var(--danger);
}

/* Host Panel */
.host-panel {
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 100;
  max-width: 400px;
}

.host-panel-toggle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), #0080ff);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 40px var(--primary-glow);
  color: #fff;
  font-size: 28px;
  transition: all 0.3s;
  margin-left: auto;
}

.host-panel-toggle:hover {
  transform: scale(1.1) rotate(90deg);
  box-shadow: 0 12px 50px var(--primary-glow);
}

/* Voting */
.vote-card {
  padding: 16px 20px;
  border-radius: 14px;
  border: 2px solid var(--border);
  background: rgba(0, 10, 20, 0.6);
  transition: all 0.3s;
  cursor: pointer;
}

.vote-card:hover {
  border-color: var(--primary);
  background: rgba(0, 20, 40, 0.7);
  box-shadow: 0 0 25px var(--primary-glow);
}

.vote-card.selected {
  border-color: var(--danger);
  background: rgba(40, 0, 10, 0.5);
  box-shadow: 0 0 30px rgba(255, 51, 102, 0.5);
}

/* Overlay */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(10px);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.3s ease;
}

.modal {
  background: var(--surface);
  backdrop-filter: blur(40px);
  border: 2px solid var(--primary);
  border-radius: 24px;
  padding: 40px;
  max-width: 700px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 80px rgba(0, 180, 255, 0.4);
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 20px var(--primary-glow); }
  50% { box-shadow: 0 0 40px var(--primary-glow); }
}

.animate-in { animation: slideIn 0.6s ease both; }
.slide-in { animation: slideIn 0.5s ease both; }
.glow-effect { animation: glow 2s infinite; }

/* Utilities */
.w-full { width: 100%; }
.text-center { text-align: center; }
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.gap-8 { gap: 8px; }
.gap-12 { gap: 12px; }
.gap-16 { gap: 16px; }
.gap-20 { gap: 20px; }
.gap-24 { gap: 24px; }

/* Grid */
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.grid-auto { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }

@media (max-width: 768px) {
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
  .host-panel { bottom: 20px; right: 20px; }
}

/* Neon text effect */
.neon-text {
  text-shadow: 
    0 0 10px var(--primary),
    0 0 20px var(--primary),
    0 0 30px var(--primary);
}

/* Glitch effect for disaster */
.glitch {
  position: relative;
}

.glitch::before,
.glitch::after {
  content: attr(data-text);
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
}

.glitch::before {
  animation: glitch-1 2s infinite;
  clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
  transform: translate(-2px, -2px);
  opacity: 0.8;
}

.glitch::after {
  animation: glitch-2 2s infinite;
  clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
  transform: translate(2px, 2px);
  opacity: 0.8;
}

@keyframes glitch-1 {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(-2px, 2px); }
  40% { transform: translate(-2px, -2px); }
  60% { transform: translate(2px, 2px); }
  80% { transform: translate(2px, -2px); }
}

@keyframes glitch-2 {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(2px, -2px); }
  40% { transform: translate(2px, 2px); }
  60% { transform: translate(-2px, -2px); }
  80% { transform: translate(-2px, 2px); }
}
