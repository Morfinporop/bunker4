import { useState, useEffect } from 'react';

interface Props {
  onCreateRoom: (name: string) => void;
  onJoinRoom: (name: string, roomId: string) => void;
  initialRoomId: string;
  showNotif: (msg: string, type?: string) => void;
}

export default function MenuScreen({ onCreateRoom, onJoinRoom, initialRoomId, showNotif }: Props) {
  const [name, setName] = useState('');
  const [joinRoomId, setJoinRoomId] = useState(initialRoomId);
  const [tab, setTab] = useState<'create' | 'join'>(initialRoomId ? 'join' : 'create');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialRoomId) {
      setJoinRoomId(initialRoomId);
      setTab('join');
    }
  }, [initialRoomId]);

  const handleCreate = () => {
    if (!name.trim()) {
      showNotif('Введите ваше имя', 'danger');
      return;
    }
    setLoading(true);
    onCreateRoom(name.trim());
    setTimeout(() => setLoading(false), 2000);
  };

  const handleJoin = () => {
    if (!name.trim()) {
      showNotif('Введите ваше имя', 'danger');
      return;
    }
    if (!joinRoomId.trim()) {
      showNotif('Введите ID комнаты', 'danger');
      return;
    }
    setLoading(true);
    onJoinRoom(name.trim(), joinRoomId.trim().toUpperCase());
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div style={{ 
      position: 'relative', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '40px 20px' 
    }}>
      <div className="menu-bg" />
      <div className="menu-bg-img" />
      <div className="scan-grid" />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 520 }} className="animate-in">
        {/* Logo Section */}
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <div style={{
            position: 'relative',
            display: 'inline-block',
            padding: 10,
            borderRadius: 24,
            background: 'rgba(0, 10, 20, 0.8)',
            border: '3px solid var(--primary)',
            boxShadow: '0 0 40px var(--primary-glow)',
            marginBottom: 30,
          }}>
            <img
              src="https://get.run/upload/iblock/900/g0ky9u9n58z0jw8j1xa3botdff2p3sh2.jpg"
              alt="BUNKER"
              style={{
                width: 100,
                height: 100,
                borderRadius: 16,
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div style={{
              position: 'absolute',
              inset: -3,
              borderRadius: 24,
              background: 'linear-gradient(45deg, var(--primary), var(--accent))',
              opacity: 0.3,
              filter: 'blur(15px)',
              zIndex: -1,
            }} />
          </div>

          <h1 className="neon-text" style={{
            fontFamily: 'Orbitron',
            fontSize: 72,
            fontWeight: 900,
            letterSpacing: '0.15em',
            color: '#fff',
            marginBottom: 16,
            lineHeight: 1,
          }}>
            БУНКЕР
          </h1>

          <div style={{
            display: 'inline-block',
            padding: '8px 20px',
            borderRadius: 8,
            background: 'rgba(0, 180, 255, 0.1)',
            border: '1px solid var(--primary)',
            marginBottom: 20,
          }}>
            <p style={{ 
              fontSize: 14, 
              color: 'var(--primary)',
              fontFamily: 'Orbitron',
              fontWeight: 600,
              letterSpacing: '0.15em',
            }}>
              ONLINE SURVIVAL
            </p>
          </div>

          <p style={{
            fontSize: 15,
            color: 'var(--text-dim)',
            lineHeight: 1.7,
            maxWidth: 400,
            margin: '0 auto',
          }}>
            Мир уничтожен. Место в убежище ограничено.<br />
            Докажите, что вы достойны выжить.
          </p>
        </div>

        {/* Tab Switcher */}
        <div style={{
          display: 'flex',
          gap: 10,
          marginBottom: 24,
          background: 'rgba(0, 5, 10, 0.8)',
          padding: 8,
          borderRadius: 16,
          border: '2px solid var(--border)',
        }}>
          <button
            className={tab === 'create' ? 'btn btn-primary' : 'btn btn-secondary'}
            style={{ flex: 1, borderRadius: 10 }}
            onClick={() => setTab('create')}
          >
            ⊕ СОЗДАТЬ
          </button>
          <button
            className={tab === 'join' ? 'btn btn-primary' : 'btn btn-secondary'}
            style={{ flex: 1, borderRadius: 10 }}
            onClick={() => setTab('join')}
          >
            → ВОЙТИ
          </button>
        </div>

        {/* Form Card */}
        <div className="card" style={{ padding: 32 }}>
          <div style={{ marginBottom: 20 }}>
            <label style={{
              display: 'block',
              fontSize: 12,
              color: 'var(--primary)',
              fontFamily: 'Orbitron',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: 10,
            }}>
              ▸ ИМЯ ИГРОКА
            </label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Введите ваше имя"
              onKeyDown={(e) => e.key === 'Enter' && (tab === 'create' ? handleCreate() : handleJoin())}
              maxLength={24}
              autoFocus
            />
          </div>

          {tab === 'join' && (
            <div style={{ marginBottom: 20 }}>
              <label style={{
                display: 'block',
                fontSize: 12,
                color: 'var(--primary)',
                fontFamily: 'Orbitron',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 10,
              }}>
                ▸ ID КОМНАТЫ
              </label>
              <input
                className="input"
                value={joinRoomId}
                onChange={(e) => setJoinRoomId(e.target.value.toUpperCase())}
                placeholder="XXXXXXXX"
                onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                maxLength={8}
                style={{
                  letterSpacing: '0.2em',
                  fontFamily: 'Orbitron',
                  fontSize: 18,
                  fontWeight: 700,
                  textAlign: 'center',
                }}
              />
            </div>
          )}

          <button
            className="btn btn-primary btn-lg w-full"
            onClick={tab === 'create' ? handleCreate : handleJoin}
            disabled={loading}
            style={{ marginTop: 10 }}
          >
            {loading ? (
              <>
                <span style={{ animation: 'pulse 1s infinite' }}>◉</span>
                ПОДКЛЮЧЕНИЕ...
              </>
            ) : (
              tab === 'create' ? '⊕ СОЗДАТЬ КОМНАТУ' : '→ ВОЙТИ В БУНКЕР'
            )}
          </button>

          {/* Stats */}
          <div style={{
            marginTop: 24,
            paddingTop: 24,
            borderTop: '1px solid var(--border)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 16,
            textAlign: 'center',
          }}>
            {[
              { label: 'Игроков', value: '1–15' },
              { label: 'Мин. старт', value: '1' },
              { label: 'Раундов', value: '∞' },
            ].map(item => (
              <div key={item.label}>
                <div style={{
                  fontWeight: 900,
                  color: 'var(--primary)',
                  fontSize: 24,
                  fontFamily: 'Orbitron',
                  textShadow: '0 0 15px var(--primary-glow)',
                }}>
                  {item.value}
                </div>
                <div style={{
                  fontSize: 11,
                  color: 'var(--text-dim)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginTop: 4,
                }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
