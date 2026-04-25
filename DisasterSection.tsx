import { useState, useEffect, useRef } from 'react';
import { Socket } from 'socket.io-client';

interface Props {
  bunker: any;
  revealedInfo: string[];
  isHost: boolean;
  roomId: string;
  socket: Socket;
  showNotif: (msg: string, type?: string) => void;
}

const INFO_ITEMS = [
  { key: 'location', label: 'Местоположение', icon: '📍' },
  { key: 'food', label: 'Запасы еды', icon: '🍖' },
  { key: 'water', label: 'Запасы воды', icon: '💧' },
  { key: 'medicine', label: 'Медикаменты', icon: '💊' },
  { key: 'broken', label: 'Неисправности', icon: '⚠' },
  { key: 'capacity', label: 'Вместимость', icon: '👥' },
];

function getBunkerValue(bunker: any, key: string) {
  switch (key) {
    case 'location': return bunker.location;
    case 'food': return bunker.supplies?.food || '—';
    case 'water': return bunker.supplies?.water || '—';
    case 'medicine': return bunker.supplies?.medicine || '—';
    case 'broken': return bunker.broken;
    case 'capacity': return `${bunker.capacity} человек`;
    default: return '—';
  }
}

export default function BunkerSection({ bunker, revealedInfo, isHost, roomId, socket, showNotif }: Props) {
  const [foodYears, setFoodYears] = useState(bunker?.foodYears || 1);
  const [waterMonths, setWaterMonths] = useState(bunker?.waterMonths || 6);
  const prevFood = useRef(bunker?.foodYears);
  const prevWater = useRef(bunker?.waterMonths);

  useEffect(() => {
    if (bunker?.foodYears !== prevFood.current) {
      setFoodYears(bunker.foodYears);
      prevFood.current = bunker.foodYears;
    }
    if (bunker?.waterMonths !== prevWater.current) {
      setWaterMonths(bunker.waterMonths);
      prevWater.current = bunker.waterMonths;
    }
  }, [bunker?.foodYears, bunker?.waterMonths]);

  const revealInfo = (key: string) => {
    if (!isHost) return;
    socket.emit('reveal_bunker_info', { roomId, infoType: key }, (res: any) => {
      if (res?.success) showNotif(`Раскрыто: ${INFO_ITEMS.find(i => i.key === key)?.label}`, 'success');
    });
  };

  if (!bunker) return null;

  return (
    <div style={{ padding: '80px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ 
              width: 56, 
              height: 56, 
              borderRadius: 12,
              background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
            }}>
              🏢
            </div>
            <div>
              <h2 style={{ 
                fontFamily: 'Rajdhani', 
                fontSize: 32, 
                fontWeight: 700, 
                color: 'var(--text-bright)',
                lineHeight: 1,
              }}>
                БУНКЕР
              </h2>
              <p style={{ fontSize: 14, color: 'var(--text-dim)', marginTop: 4 }}>
                Информация о вашем убежище
              </p>
            </div>
            {isHost && <span className="tag tag-warning" style={{ marginLeft: 'auto' }}>ВЕДУЩИЙ</span>}
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid-2" style={{ marginBottom: 32 }}>
          {INFO_ITEMS.map(item => {
            const isRevealed = revealedInfo.includes(item.key);
            const value = getBunkerValue(bunker, item.key);

            return (
              <div 
                key={item.key} 
                className="card" 
                style={{
                  padding: 20,
                  borderColor: isRevealed ? 'rgba(44, 123, 229, 0.4)' : undefined,
                  position: 'relative',
                }}
              >
                {isRevealed && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: 4,
                    background: 'var(--primary)',
                    borderRadius: '16px 0 0 16px',
                  }} />
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ fontSize: 32 }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ 
                      fontSize: 12, 
                      color: 'var(--text-dim)', 
                      fontFamily: 'Rajdhani',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      marginBottom: 6,
                    }}>
                      {item.label}
                    </div>
                    {isRevealed ? (
                      <div style={{ 
                        fontSize: item.key === 'food' || item.key === 'water' ? 20 : 15,
                        fontWeight: item.key === 'food' || item.key === 'water' ? 700 : 500,
                        fontFamily: item.key === 'food' || item.key === 'water' ? 'Rajdhani' : 'Inter',
                        color: 'var(--text-bright)',
                      }}>
                        {item.key === 'food' ? `${foodYears} ${foodYears === 1 ? 'год' : foodYears < 5 ? 'года' : 'лет'}` :
                         item.key === 'water' ? `${waterMonths} ${waterMonths === 1 ? 'месяц' : waterMonths < 5 ? 'месяца' : 'месяцев'}` :
                         value}
                      </div>
                    ) : (
                      <div style={{ fontSize: 14, color: 'var(--text-dim)', fontStyle: 'italic' }}>
                        Засекречено
                      </div>
                    )}
                  </div>
                  {isHost && !isRevealed && (
                    <button className="btn btn-sm btn-secondary" onClick={() => revealInfo(item.key)}>
                      Открыть
                    </button>
                  )}
                  {isRevealed && (
                    <div style={{ color: 'var(--success)', fontSize: 20 }}>✓</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress bars */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 240 }}>
              <div style={{ 
                fontSize: 12, 
                color: 'var(--text-dim)', 
                fontFamily: 'Rajdhani',
                fontWeight: 600,
                textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                Запасы еды
              </div>
              <div className="progress-bar" style={{ height: 8 }}>
                <div className="progress-fill" style={{
                  width: `${Math.min(foodYears / 5 * 100, 100)}%`,
                  background: foodYears >= 2 
                    ? 'linear-gradient(90deg, var(--success), var(--primary))' 
                    : 'linear-gradient(90deg, var(--danger), var(--warning))',
                }} />
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <div style={{ 
                fontSize: 12, 
                color: 'var(--text-dim)', 
                fontFamily: 'Rajdhani',
                fontWeight: 600,
                textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                Запасы воды
              </div>
              <div className="progress-bar" style={{ height: 8 }}>
                <div className="progress-fill" style={{
                  width: `${Math.min(waterMonths / 24 * 100, 100)}%`,
                  background: waterMonths >= 12 
                    ? 'linear-gradient(90deg, var(--primary), var(--accent))' 
                    : 'linear-gradient(90deg, var(--danger), var(--warning))',
                }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
