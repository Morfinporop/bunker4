import { useState } from 'react';
import { Socket } from 'socket.io-client';

interface Props {
  players: any[];
  playerId: string;
  isHost: boolean;
  roomId: string;
  socket: Socket;
  showNotif: (msg: string, type?: string) => void;
  history: any[];
  votingTarget: string | null;
  votes: Record<string, string>;
}

const CHAR_KEYS = [
  { key: 'profession', label: 'Профессия', short: 'Проф.' },
  { key: 'health', label: 'Здоровье', short: 'Здоровье' },
  { key: 'hobby', label: 'Хобби', short: 'Хобби' },
  { key: 'phobia', label: 'Фобия', short: 'Фобия' },
  { key: 'character', label: 'Характер', short: 'Хар-р' },
  { key: 'extraInfo', label: 'Доп. сведения', short: 'Доп.' },
  { key: 'baggage', label: 'Багаж', short: 'Багаж' },
  { key: 'biology', label: 'Биология', short: 'Биол.' },
];

const HISTORY_COLORS: Record<string, string> = {
  join: '#27ae60',
  start: '#f0c040',
  reveal: '#3498db',
  host_reveal: '#8e44ad',
  host_action: '#d4a017',
  kick: '#c0392b',
  voting: '#e74c3c',
  vote_result: '#e74c3c',
  ability: '#8e44ad',
  bunker_reveal: '#16a085',
  round: '#7f8c8d',
  disconnect: '#7f8c8d',
  undo: '#f0c040',
};

export default function TableSection({ players, playerId, isHost, roomId, socket, showNotif, history, votingTarget, votes }: Props) {
  const [tab, setTab] = useState<'table' | 'history'>('table');
  const [hostRevealTarget, setHostRevealTarget] = useState('');
  const [hostRevealChar, setHostRevealChar] = useState('profession');

  const activePlayers = players.filter(p => !p.isKicked);
  const kickedPlayers = players.filter(p => p.isKicked);

  // Count votes per player
  const voteCounts: Record<string, number> = {};
  Object.values(votes).forEach(id => { voteCounts[id] = (voteCounts[id] || 0) + 1; });
  const maxVoteCount = Math.max(0, ...Object.values(voteCounts));

  const hostReveal = () => {
    if (!hostRevealTarget) { showNotif('Выберите игрока', 'error'); return; }
    socket.emit('host_reveal_characteristic', {
      roomId,
      playerId: hostRevealTarget,
      charKey: hostRevealChar,
    }, (res: any) => {
      if (res?.success) showNotif('Характеристика раскрыта!', 'success');
      else showNotif('Ошибка', 'error');
    });
  };

  const kickPlayer = (pid: string) => {
    socket.emit('kick_player', { roomId, playerId: pid }, (res: any) => {
      if (res?.success) showNotif('Игрок выбыл', 'success');
      else showNotif('Ошибка', 'error');
    });
  };

  return (
    <div style={{ padding: '60px 20px', background: 'radial-gradient(ellipse at 50% 0%, rgba(5,8,15,0.95), var(--bg))' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=60&q=80" alt="" style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover', opacity: 0.7 }} />
          <div>
            <h2 style={{ fontFamily: 'Oswald', fontSize: 28, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-bright)', lineHeight: 1 }}>
              СОСТОЯНИЕ ИГРОКОВ
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-dim)', marginTop: 4 }}>
              {activePlayers.length} активных · {kickedPlayers.length} выбыли
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'rgba(0,0,0,0.4)', padding: 4, borderRadius: 10, border: '1px solid var(--border)', width: 'fit-content' }}>
          {(['table', 'history'] as const).map(t => (
            <button key={t} className="btn btn-sm" onClick={() => setTab(t)} style={{
              background: tab === t ? 'rgba(41,128,185,0.3)' : 'transparent',
              color: tab === t ? 'var(--blue2)' : 'var(--text-dim)',
              border: tab === t ? '1px solid rgba(41,128,185,0.4)' : '1px solid transparent',
            }}>
              {t === 'table' ? '⊞ Таблица игроков' : '◉ История событий'}
            </button>
          ))}
        </div>

        {tab === 'table' && (
          <div>
            {/* Players grid cards */}
            <div className="grid-auto" style={{ marginBottom: 32 }}>
              {players.map((p) => {
                const isMe = p.id === playerId;
                const voteCount = voteCounts[p.id] || 0;
                const hasMaxVotes = voteCount === maxVoteCount && maxVoteCount > 0;
                const isVotingTarget = p.id === votingTarget;

                return (
                  <div key={p.id} className={`player-table-card ${p.isKicked ? 'kicked' : ''}`} style={{
                    border: isVotingTarget ? '1px solid rgba(192,57,43,0.6)' : isMe ? '1px solid rgba(41,128,185,0.4)' : '1px solid var(--border)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}>
                    {isVotingTarget && (
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--red), var(--red2))' }} />
                    )}

                    {/* Player header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <div style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        background: p.isKicked ? 'rgba(192,57,43,0.2)' : p.isHost ? 'linear-gradient(135deg, rgba(212,160,23,0.3), rgba(212,160,23,0.1))' : 'linear-gradient(135deg, rgba(41,128,185,0.3), rgba(41,128,185,0.1))',
                        border: `1px solid ${p.isKicked ? 'rgba(192,57,43,0.3)' : p.isHost ? 'rgba(212,160,23,0.4)' : 'rgba(41,128,185,0.3)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'Oswald',
                        fontSize: 16,
                        fontWeight: 600,
                        color: p.isKicked ? 'var(--red2)' : 'var(--text-bright)',
                        flexShrink: 0,
                      }}>
                        {p.isKicked ? '✕' : p.name.charAt(0).toUpperCase()}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 14, fontWeight: 500, color: p.isKicked ? 'var(--text-dim)' : 'var(--text-bright)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {p.name}
                          {isMe && <span style={{ marginLeft: 6, fontSize: 11, color: 'var(--blue2)' }}>(вы)</span>}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 1 }}>
                          {p.isKicked ? '✗ Выбыл' : p.isHost ? '★ Ведущий' : `Открыто: ${p.revealedChars?.length || 0}`}
                        </div>
                      </div>
                      {p.isHost && <span className="tag tag-gold" style={{ fontSize: 9 }}>ВЕДУЩИЙ</span>}
                      {p.isImmune && <span className="tag tag-blue" style={{ fontSize: 9 }}>ИММУН.</span>}
                    </div>

                    {/* Characteristics visible to all */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {CHAR_KEYS.map(char => {
                        const isRevealed = p.revealedChars?.includes(char.key);
                        const value = p.card?.[char.key];
                        if (!isRevealed) return null;
                        return (
                          <div key={char.key} style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                            <span style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'Oswald', letterSpacing: '0.06em', minWidth: 52, paddingTop: 1, textTransform: 'uppercase' }}>{char.short}</span>
                            <span style={{ fontSize: 12, color: 'var(--text-bright)', flex: 1 }}>
                              {typeof value === 'object' ? value?.title : value}
                            </span>
                          </div>
                        );
                      })}
                      {(p.revealedChars?.length === 0 || !p.revealedChars) && !p.isKicked && (
                        <div style={{ fontSize: 12, color: 'rgba(100,120,140,0.4)', fontStyle: 'italic' }}>Нет раскрытых характеристик</div>
                      )}
                    </div>

                    {/* Vote count */}
                    {Object.keys(votes).length > 0 && !p.isKicked && (
                      <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                          <span style={{ fontSize: 11, color: 'var(--text-dim)', fontFamily: 'Oswald' }}>Голосов</span>
                          <span style={{ fontSize: 14, fontFamily: 'Oswald', fontWeight: 600, color: hasMaxVotes ? 'var(--red2)' : 'var(--text-dim)' }}>{voteCount}</span>
                        </div>
                        <div className="vote-bar">
                          <div className="vote-bar-fill" style={{ width: `${maxVoteCount > 0 ? voteCount / maxVoteCount * 100 : 0}%` }} />
                        </div>
                      </div>
                    )}

                    {/* Voting target label */}
                    {isVotingTarget && (
                      <div className="tag tag-red" style={{ marginTop: 10, width: '100%', justifyContent: 'center' }}>
                        ★ Большинство голосов
                      </div>
                    )}

                    {/* Host: kick button */}
                    {isHost && !p.isKicked && !p.isHost && (
                      <button
                        className="btn btn-danger btn-sm w-full"
                        style={{ marginTop: 12, fontSize: 11 }}
                        onClick={() => kickPlayer(p.id)}
                      >
                        Исключить из игры
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Host: force reveal */}
            {isHost && (
              <div className="glass-dark" style={{ padding: 20, borderRadius: 10 }}>
                <div style={{ fontFamily: 'Oswald', fontSize: 16, letterSpacing: '0.05em', color: 'var(--gold2)', marginBottom: 16 }}>
                  ⚙ ВЕДУЩИЙ: Принудительное раскрытие
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
                  <div style={{ flex: '1 1 160px' }}>
                    <label style={{ display: 'block', fontSize: 11, color: 'var(--text-dim)', fontFamily: 'Oswald', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>Игрок</label>
                    <select className="input" value={hostRevealTarget} onChange={e => setHostRevealTarget(e.target.value)} style={{ background: 'rgba(8,12,20,0.9)', color: 'var(--text-bright)' }}>
                      <option value="">— выбрать —</option>
                      {activePlayers.filter(p => !p.isHost || p.id === playerId).map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ flex: '1 1 160px' }}>
                    <label style={{ display: 'block', fontSize: 11, color: 'var(--text-dim)', fontFamily: 'Oswald', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>Характеристика</label>
                    <select className="input" value={hostRevealChar} onChange={e => setHostRevealChar(e.target.value)} style={{ background: 'rgba(8,12,20,0.9)', color: 'var(--text-bright)' }}>
                      {CHAR_KEYS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                    </select>
                  </div>
                  <button className="btn btn-gold" onClick={hostReveal}>Раскрыть</button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'history' && (
          <div className="glass" style={{ padding: 24 }}>
            <div style={{ fontFamily: 'Oswald', fontSize: 16, color: 'var(--text-dim)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              История событий ({history.length})
            </div>
            <div style={{ maxHeight: 500, overflowY: 'auto', display: 'flex', flexDirection: 'column-reverse', gap: 0 }}>
              {history.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-dim)', fontSize: 14, padding: '40px 0' }}>
                  История пуста
                </div>
              ) : (
                [...history].reverse().map((ev) => (
                  <div key={ev.id} className="history-item">
                    <div className="history-dot" style={{ background: HISTORY_COLORS[ev.type] || 'var(--text-dim)' }} />
                    <div style={{ flex: 1 }}>
                      <span style={{ color: 'var(--text)' }}>{ev.description}</span>
                      <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-dim)' }}>
                        {new Date(ev.timestamp).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
