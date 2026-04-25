import { useState } from 'react';
import { Socket } from 'socket.io-client';

interface Props {
  room: any;
  playerId: string;
  roomId: string;
  onStartGame: () => void;
  socket: Socket;
  showNotif: (msg: string, type?: string) => void;
}

export default function LobbyScreen({ room, playerId, roomId, onStartGame, showNotif }: Props) {
  const [copied, setCopied] = useState(false);

  const isHost = room?.players?.find((p: any) => p.id === playerId)?.isHost;
  const players = room?.players || [];
  const playerCount = players.length;
  const canStart = playerCount >= 1; // Для тестирования
  const inviteLink = `${window.location.origin}?room=${roomId}`;

  const copyLink = () => {
    navigator.clipboard.writeText(inviteLink).then(() => {
      setCopied(true);
      showNotif('Ссылка скопирована!', 'success');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '40px 20px' 
    }}>
      <div className="menu-bg" />
      <div className="menu-bg-img" />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 680 }} className="animate-in">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span className="tag tag-primary" style={{ marginBottom: 16, display: 'inline-block' }}>
            КОМНАТА
          </span>
          <h1 style={{ 
            fontFamily: 'Rajdhani', 
            fontSize: 48, 
            fontWeight: 700, 
            letterSpacing: '0.25em', 
            color: 'var(--text-bright)',
            marginBottom: 12,
          }}>
            {roomId}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-dim)' }}>
            {isHost ? '⚙ Вы — Ведущий игры' : 'Ожидание начала игры...'}
          </p>
        </div>

        {/* Invite Link */}
        <div className="card" style={{ padding: 20, marginBottom: 24 }}>
          <label style={{ 
            display: 'block', 
            fontSize: 11, 
            color: 'var(--text-dim)', 
            fontFamily: 'Rajdhani',
            fontWeight: 600,
            textTransform: 'uppercase', 
            marginBottom: 10,
          }}>
            Пригласительная ссылка
          </label>
          <div 
            onClick={copyLink}
            style={{ 
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              background: 'rgba(10, 15, 22, 0.6)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              cursor: 'pointer',
              transition: 'all 0.25s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <span style={{ 
              flex: 1, 
              fontSize: 13, 
              color: 'var(--text-dim)', 
              fontFamily: 'Roboto Mono',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {inviteLink}
            </span>
            <span style={{ 
              fontSize: 12, 
              color: copied ? 'var(--success)' : 'var(--primary)',
              fontFamily: 'Rajdhani',
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}>
              {copied ? '✓ Скопировано' : '□ Копировать'}
            </span>
          </div>
        </div>

        {/* Players */}
        <div className="card" style={{ padding: 24, marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'Rajdhani', fontSize: 20, fontWeight: 700, color: 'var(--text-bright)' }}>
              Игроки в комнате
            </h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ 
                fontFamily: 'Rajdhani', 
                fontSize: 28, 
                fontWeight: 700, 
                color: canStart ? 'var(--success)' : 'var(--warning)',
              }}>
                {playerCount}
              </span>
              <span style={{ color: 'var(--text-dim)', fontSize: 16 }}>/ 15</span>
            </div>
          </div>

          {/* Progress */}
          <div className="progress-bar" style={{ marginBottom: 20 }}>
            <div 
              className="progress-fill" 
              style={{
                width: `${Math.min(playerCount / 15 * 100, 100)}%`,
                background: canStart 
                  ? 'linear-gradient(90deg, var(--success), var(--primary))' 
                  : 'linear-gradient(90deg, var(--warning), var(--primary))',
              }} 
            />
          </div>

          {!canStart && (
            <div className="alert alert-warning" style={{ marginBottom: 20, fontSize: 13 }}>
              Минимум 1 игрок для тестирования. Ещё нужно: <strong>{1 - playerCount}</strong>
            </div>
          )}

          {/* Players list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {players.map((p: any, i: number) => (
              <div 
                key={p.id} 
                className="slide-in"
                style={{ 
                  animationDelay: `${i * 0.05}s`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  background: p.isHost 
                    ? 'rgba(44, 123, 229, 0.1)' 
                    : 'rgba(10, 15, 22, 0.4)',
                  border: `1px solid ${p.isHost ? 'rgba(44, 123, 229, 0.3)' : 'var(--border)'}`,
                  borderRadius: 10,
                }}
              >
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: p.isHost 
                    ? 'linear-gradient(135deg, var(--primary), var(--primary-light))'
                    : 'linear-gradient(135deg, rgba(140, 150, 165, 0.3), rgba(140, 150, 165, 0.1))',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Rajdhani',
                  fontSize: 18,
                  fontWeight: 700,
                  color: 'var(--text-bright)',
                }}>
                  {p.name.charAt(0).toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-bright)' }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>
                    {p.isHost ? '⚙ Ведущий' : `Игрок #${i + 1}`}
                  </div>
                </div>
                {p.isHost && <span className="tag tag-primary">ВЕДУЩИЙ</span>}
                {p.id === playerId && !p.isHost && <span className="tag tag-success">ВЫ</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Start button */}
        {isHost && (
          <button
            className="btn btn-primary btn-lg w-full"
            onClick={onStartGame}
            disabled={!canStart}
          >
            {canStart ? '▶ НАЧАТЬ ИГРУ' : `Ожидание игроков (${playerCount}/1)`}
          </button>
        )}

        {!isHost && (
          <div className="alert alert-info" style={{ textAlign: 'center' }}>
            Ожидание ведущего...
          </div>
        )}
      </div>
    </div>
  );
}
