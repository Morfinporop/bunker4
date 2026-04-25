import { useState } from 'react';
import { Socket } from 'socket.io-client';

interface Props {
  myCard: any;
  me: any;
  players: any[];
  playerId: string;
  roomId: string;
  socket: Socket;
  showNotif: (msg: string, type?: string) => void;
}

const NEEDS_TARGET = ['sa1', 'sa4', 'sa6', 'sa10', 'sa11', 'sa12'];
const NEEDS_CHAR_KEY = ['sa4'];
const CHAR_KEYS = [
  { key: 'profession', label: 'Профессия' },
  { key: 'health', label: 'Здоровье' },
  { key: 'hobby', label: 'Хобби' },
  { key: 'phobia', label: 'Фобия' },
  { key: 'character', label: 'Характер' },
  { key: 'extraInfo', label: 'Доп. сведения' },
  { key: 'baggage', label: 'Багаж' },
  { key: 'biology', label: 'Биология' },
];

export default function AbilitiesSection({ myCard, me, players, playerId, roomId, socket, showNotif }: Props) {
  const [targetPlayerId, setTargetPlayerId] = useState('');
  const [charKey, setCharKey] = useState('profession');
  const [used, setUsed] = useState(false);
  const [activating, setActivating] = useState(false);

  if (!myCard?.specialAbility) return null;

  const ability = myCard.specialAbility;
  const isRevealed = me?.revealedChars?.includes('specialAbility');
  const otherPlayers = players.filter(p => p.id !== playerId && !p.isKicked);

  const useAbility = () => {
    if (used) { showNotif('Способность уже использована', 'warning'); return; }
    setActivating(true);

    const data: Record<string, string> = {};
    if (NEEDS_CHAR_KEY.includes(ability.id)) data.charKey = charKey;

    socket.emit('use_special_ability', {
      roomId,
      targetPlayerId: NEEDS_TARGET.includes(ability.id) ? targetPlayerId : undefined,
      data,
    }, (res: any) => {
      setActivating(false);
      if (res?.success) {
        setUsed(true);
        showNotif('Способность активирована!', 'success');
      } else {
        showNotif(res?.error || 'Ошибка', 'danger');
      }
    });
  };

  return (
    <div style={{ padding: '80px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
          <div style={{
            width: 56,
            height: 56,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #8e44ad, #9b59b6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
          }}>
            ⚡
          </div>
          <div>
            <h2 style={{ 
              fontFamily: 'Rajdhani', 
              fontSize: 32, 
              fontWeight: 700, 
              color: 'var(--text-bright)',
              lineHeight: 1,
            }}>
              СПЕЦИАЛЬНАЯ СПОСОБНОСТЬ
            </h2>
            <p style={{ fontSize: 14, color: 'var(--text-dim)', marginTop: 4 }}>
              Ваша уникальная возможность
            </p>
          </div>
        </div>

        {!isRevealed ? (
          <div className="card" style={{ padding: 48, textAlign: 'center' }}>
            <div style={{ fontSize: 64, marginBottom: 16, opacity: 0.5 }}>🔒</div>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 20, fontWeight: 700, color: 'var(--text-dim)', marginBottom: 8 }}>
              Способность скрыта
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-dim)' }}>
              Откройте характеристику "Спец. возможность"
            </p>
          </div>
        ) : (
          <div className="card" style={{ padding: 28, borderLeft: '4px solid #9b59b6' }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginBottom: 24 }}>
              <div style={{ fontSize: 48 }}>⚡</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
                  <h3 style={{ fontFamily: 'Rajdhani', fontSize: 24, fontWeight: 700, color: '#c39bd3' }}>
                    {ability.title}
                  </h3>
                  <span className={`tag tag-${ability.trigger === 'auto' ? 'warning' : 'primary'}`}>
                    {ability.trigger === 'auto' ? '⚡ АВТО' : '☞ РУЧНАЯ'}
                  </span>
                  {used && <span className="tag tag-dim">ИСПОЛЬЗОВАНА</span>}
                </div>
                <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.7 }}>
                  {ability.description}
                </p>
              </div>
            </div>

            {!used && (
              <div>
                <div style={{ height: 1, background: 'var(--border)', marginBottom: 20 }} />

                {NEEDS_TARGET.includes(ability.id) && (
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: 'block', fontSize: 12, color: 'var(--text-dim)', fontFamily: 'Rajdhani', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
                      Выбрать цель
                    </label>
                    <select className="input" value={targetPlayerId} onChange={e => setTargetPlayerId(e.target.value)}>
                      <option value="">— выбрать игрока —</option>
                      {otherPlayers.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                )}

                {NEEDS_CHAR_KEY.includes(ability.id) && (
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ display: 'block', fontSize: 12, color: 'var(--text-dim)', fontFamily: 'Rajdhani', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
                      Характеристика для раскрытия
                    </label>
                    <select className="input" value={charKey} onChange={e => setCharKey(e.target.value)}>
                      {CHAR_KEYS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                    </select>
                  </div>
                )}

                <button
                  className="btn btn-primary btn-lg w-full"
                  onClick={useAbility}
                  disabled={activating || (NEEDS_TARGET.includes(ability.id) && !targetPlayerId)}
                  style={{ background: 'linear-gradient(135deg, #8e44ad, #9b59b6)' }}
                >
                  {activating ? 'Активация...' : '⚡ АКТИВИРОВАТЬ СПОСОБНОСТЬ'}
                </button>
              </div>
            )}

            {used && (
              <div className="alert alert-info">
                Способность была использована в этой игре
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
