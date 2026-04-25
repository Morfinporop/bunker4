import { useState } from 'react';
import { Socket } from 'socket.io-client';

interface Props {
  myCard: any;
  me: any;
  isHost: boolean;
  roomId: string;
  playerId?: string;
  players: any[];
  socket: Socket;
  showNotif: (msg: string, type?: string) => void;
}

const CHARS = [
  { key: 'profession', label: 'Профессия', icon: '💼' },
  { key: 'health', label: 'Здоровье', icon: '❤️' },
  { key: 'hobby', label: 'Хобби', icon: '🎯' },
  { key: 'phobia', label: 'Фобия', icon: '😨' },
  { key: 'character', label: 'Характер', icon: '🧠' },
  { key: 'extraInfo', label: 'Доп. сведения', icon: 'ℹ️' },
  { key: 'baggage', label: 'Багаж', icon: '🎒' },
  { key: 'biology', label: 'Биология', icon: '🧬' },
];

export default function CharacteristicsSection({ myCard, me, isHost, roomId, players, socket, showNotif }: Props) {
  const [, setHoveredKey] = useState<string | null>(null);

  if (!myCard) return null;

  const revealedChars = me?.revealedChars || [];
  const maxOpen = me?.maxOpen || 0;
  const openCount = me?.openCount || 0;
  const mandatoryChar = me?.mandatoryChar;
  const canRevealMore = openCount < maxOpen;

  const handleReveal = (key: string) => {
    if (revealedChars.includes(key)) return;
    if (!canRevealMore) {
      showNotif('Лимит открытий исчерпан', 'warning');
      return;
    }
    if (mandatoryChar && !revealedChars.includes(mandatoryChar) && key !== mandatoryChar && openCount === 0) {
      showNotif(`Сначала откройте обязательную: ${CHARS.find(c => c.key === mandatoryChar)?.label}`, 'warning');
      return;
    }
    socket.emit('reveal_characteristic', { roomId, charKey: key }, (res: any) => {
      if (!res?.success) showNotif(res?.error || 'Ошибка', 'danger');
      else showNotif('Характеристика раскрыта!', 'success');
    });
  };

  const getCharValue = (key: string) => {
    if (key === 'specialAbility') return myCard.specialAbility?.title;
    return myCard[key];
  };

  const getLockStatus = (key: string) => {
    if (revealedChars.includes(key)) return 'unlocked';
    if (maxOpen === 0) return 'blocked';
    if (!canRevealMore) return 'blocked';
    if (mandatoryChar && !revealedChars.includes(mandatoryChar) && key !== mandatoryChar && openCount === 0) return 'blocked';
    return 'locked';
  };

  return (
    <div style={{ padding: '80px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <h2 style={{ 
              fontFamily: 'Rajdhani', 
              fontSize: 32, 
              fontWeight: 700, 
              color: 'var(--text-bright)',
              marginBottom: 8,
            }}>
              МОИ ХАРАКТЕРИСТИКИ
            </h2>
            <p style={{ fontSize: 14, color: 'var(--text-dim)' }}>
              Нажмите на замок, чтобы раскрыть характеристику
            </p>
          </div>
          {maxOpen > 0 ? (
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <div className="card" style={{ padding: '12px 20px', textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontFamily: 'Rajdhani', fontWeight: 700, color: 'var(--primary)' }}>
                  {openCount} / {maxOpen}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                  Открыто
                </div>
              </div>
              {mandatoryChar && !revealedChars.includes(mandatoryChar) && (
                <div className="alert alert-warning" style={{ fontSize: 12, padding: '10px 16px' }}>
                  Обязательно: <strong>{CHARS.find(c => c.key === mandatoryChar)?.label}</strong>
                </div>
              )}
            </div>
          ) : (
            <div className="alert alert-info" style={{ fontSize: 13 }}>
              Ожидайте назначения от ведущего
            </div>
          )}
        </div>

        {/* Chars Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {CHARS.map(char => {
            const isRevealed = revealedChars.includes(char.key);
            const lockStatus = getLockStatus(char.key);
            const isMandatory = mandatoryChar === char.key && !isRevealed;
            const value = getCharValue(char.key);

            return (
              <div
                key={char.key}
                className="char-row"
                onMouseEnter={() => setHoveredKey(char.key)}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => lockStatus === 'locked' && handleReveal(char.key)}
                style={{
                  cursor: lockStatus === 'locked' ? 'pointer' : 'default',
                  borderColor: isMandatory ? 'var(--warning)' : isRevealed ? 'var(--success)' : undefined,
                }}
              >
                <div style={{ fontSize: 32 }}>{char.icon}</div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ 
                    fontSize: 12, 
                    color: isMandatory ? 'var(--warning)' : 'var(--text-dim)', 
                    fontFamily: 'Rajdhani',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    marginBottom: 4,
                  }}>
                    {char.label} {isMandatory ? '★ ОБЯЗАТЕЛЬНО' : ''}
                  </div>
                  {isRevealed ? (
                    <div style={{ fontSize: 15, color: 'var(--text-bright)', fontWeight: 500 }}>
                      {value}
                    </div>
                  ) : (
                    <div style={{ fontSize: 14, color: 'var(--text-dim)', fontStyle: 'italic' }}>
                      — скрыто —
                    </div>
                  )}
                </div>

                {/* Lock icon */}
                <div className={`lock-icon ${lockStatus}`}>
                  {isRevealed ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
                    </svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Host Controls */}
        {isHost && (
          <div style={{ marginTop: 40 }}>
            <div style={{ height: 1, background: 'var(--border)', marginBottom: 24 }} />
            <HostControls players={players} roomId={roomId} socket={socket} showNotif={showNotif} />
          </div>
        )}
      </div>
    </div>
  );
}

function HostControls({ players, roomId, socket, showNotif }: {
  players: any[];
  roomId: string;
  socket: Socket;
  showNotif: (msg: string, type?: string) => void;
}) {
  const [selectedPlayer, setSelectedPlayer] = useState('');
  const [maxOpen, setMaxOpen] = useState(3);
  const [mandatoryChar, setMandatoryChar] = useState('');
  const activePlayers = players.filter(p => !p.isKicked);

  const assign = () => {
    if (!selectedPlayer) { showNotif('Выберите игрока', 'warning'); return; }
    socket.emit('set_player_open_count', {
      roomId,
      playerId: selectedPlayer,
      maxOpen,
      mandatoryChar: mandatoryChar || null,
    }, (res: any) => {
      if (res?.success) showNotif('Назначено!', 'success');
      else showNotif('Ошибка', 'danger');
    });
  };

  return (
    <div className="card" style={{ padding: 24 }}>
      <div style={{ 
        fontSize: 16, 
        fontFamily: 'Rajdhani', 
        fontWeight: 700, 
        color: 'var(--warning)',
        marginBottom: 20,
      }}>
        ⚙ УПРАВЛЕНИЕ ОТКРЫТИЕМ ХАРАКТЕРИСТИК
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div style={{ flex: '1 1 200px' }}>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-dim)', fontFamily: 'Rajdhani', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
            Игрок
          </label>
          <select className="input" value={selectedPlayer} onChange={e => setSelectedPlayer(e.target.value)}>
            <option value="">— выбрать —</option>
            {activePlayers.map(p => (
              <option key={p.id} value={p.id}>{p.name} ({p.openCount || 0}/{p.maxOpen || 0})</option>
            ))}
          </select>
        </div>
        <div style={{ flex: '0 1 120px' }}>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-dim)', fontFamily: 'Rajdhani', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
            Макс. открытий
          </label>
          <input className="input" type="number" min={1} max={8} value={maxOpen} onChange={e => setMaxOpen(Number(e.target.value))} />
        </div>
        <div style={{ flex: '1 1 180px' }}>
          <label style={{ display: 'block', fontSize: 12, color: 'var(--text-dim)', fontFamily: 'Rajdhani', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
            Обязательная (необяз.)
          </label>
          <select className="input" value={mandatoryChar} onChange={e => setMandatoryChar(e.target.value)}>
            <option value="">— нет —</option>
            {CHARS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
          </select>
        </div>
        <button className="btn btn-primary" onClick={assign}>
          Назначить
        </button>
      </div>
    </div>
  );
}
