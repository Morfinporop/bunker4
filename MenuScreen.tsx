import { useState, RefObject } from 'react';
import { Socket } from 'socket.io-client';

interface Props {
  room: any;
  roomId: string;
  playerId: string;
  socket: Socket;
  showNotif: (msg: string, type?: string) => void;
  onStartVoting: () => void;
  scrollToSection: (ref: RefObject<HTMLDivElement | null>) => void;
  charRef: RefObject<HTMLDivElement | null>;
  bunkerRef: RefObject<HTMLDivElement | null>;
  tableRef: RefObject<HTMLDivElement | null>;
}

export default function HostPanel({ room, roomId, socket, showNotif, onStartVoting, scrollToSection, charRef, bunkerRef, tableRef }: Props) {
  const [open, setOpen] = useState(false);

  const handleUndo = () => {
    socket.emit('undo_last_event', { roomId }, (res: any) => {
      if (res?.success) showNotif(`Откат: ${res.removed?.description}`, 'gold');
      else showNotif(res?.error || 'Нечего откатывать', 'error');
    });
  };

  const handleNextRound = () => {
    socket.emit('next_round', { roomId }, (res: any) => {
      if (res?.success) showNotif('Следующий раунд начат!', 'success');
      else showNotif('Ошибка', 'error');
    });
  };

  const handleStartVoting = () => {
    socket.emit('start_voting', { roomId }, (res: any) => {
      if (res?.success) { onStartVoting(); showNotif('Голосование начато!', 'success'); }
      else showNotif(res?.error || 'Ошибка', 'error');
    });
  };

  const activePlayers = room?.players?.filter((p: any) => !p.isKicked) || [];
  const currentPhase = room?.phase || 'playing';

  return (
    <div className="host-panel">
      {/* Toggle button */}
      <button className="host-panel-toggle" onClick={() => setOpen(!open)}>
        {open ? '✕' : '⚙'}
      </button>

      {/* Panel content */}
      {open && (
        <div className="glass-red animate-in" style={{ marginTop: 12, padding: 20, border: '1px solid rgba(192,57,43,0.4)' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid rgba(192,57,43,0.2)' }}>
            <span style={{ fontSize: 14, fontFamily: 'Oswald', letterSpacing: '0.1em', color: 'var(--red2)', textTransform: 'uppercase' }}>
              ★ Панель Ведущего
            </span>
            <span className="tag tag-red" style={{ marginLeft: 'auto', fontSize: 9 }}>
              Раунд {room?.round}
            </span>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
            <div style={{ padding: '8px 12px', borderRadius: 6, background: 'rgba(8,12,20,0.6)', border: '1px solid var(--border)', textAlign: 'center' }}>
              <div style={{ fontSize: 20, fontFamily: 'Oswald', fontWeight: 700, color: 'var(--green2)' }}>{activePlayers.length}</div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Активных</div>
            </div>
            <div style={{ padding: '8px 12px', borderRadius: 6, background: 'rgba(8,12,20,0.6)', border: '1px solid var(--border)', textAlign: 'center' }}>
              <div style={{ fontSize: 20, fontFamily: 'Oswald', fontWeight: 700, color: 'var(--red2)' }}>
                {room?.players?.filter((p: any) => p.isKicked).length || 0}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Выбыли</div>
            </div>
          </div>

          {/* Navigation */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'Oswald', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>Навигация</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button className="btn btn-ghost btn-sm w-full" style={{ justifyContent: 'flex-start' }} onClick={() => scrollToSection(bunkerRef)}>
                ▸ Бункер
              </button>
              <button className="btn btn-ghost btn-sm w-full" style={{ justifyContent: 'flex-start' }} onClick={() => scrollToSection(charRef)}>
                ▸ Характеристики
              </button>
              <button className="btn btn-ghost btn-sm w-full" style={{ justifyContent: 'flex-start' }} onClick={() => scrollToSection(tableRef)}>
                ▸ Таблица игроков
              </button>
            </div>
          </div>

          <div className="sep" />

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'Oswald', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Управление игрой</div>

            <button
              className="btn btn-danger btn-sm w-full"
              onClick={handleStartVoting}
              disabled={currentPhase === 'voting'}
              style={{ justifyContent: 'flex-start' }}
            >
              ◉ Начать голосование
            </button>

            <button
              className="btn btn-primary btn-sm w-full"
              onClick={handleNextRound}
              style={{ justifyContent: 'flex-start' }}
            >
              ⟫ Следующий раунд
            </button>

            <div className="sep" />

            <button
              className="btn btn-ghost btn-sm w-full"
              onClick={handleUndo}
              style={{ justifyContent: 'flex-start', borderColor: 'rgba(212,160,23,0.3)', color: 'var(--gold2)' }}
            >
              ↩ Откат последнего события
            </button>
          </div>

          {/* Phase indicator */}
          <div style={{ marginTop: 16, padding: '8px 12px', borderRadius: 6, background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border)', textAlign: 'center' }}>
            <span style={{ fontSize: 11, color: 'var(--text-dim)', fontFamily: 'Oswald', letterSpacing: '0.08em' }}>Фаза: </span>
            <span style={{ fontSize: 11, fontFamily: 'Oswald', color: currentPhase === 'voting' ? 'var(--red2)' : 'var(--green2)' }}>
              {currentPhase === 'playing' ? 'ИГРА' : currentPhase === 'voting' ? 'ГОЛОСОВАНИЕ' : currentPhase.toUpperCase()}
            </span>
          </div>

          {/* Quick kick */}
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'Oswald', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>Быстрый кик</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {activePlayers.filter((p: any) => !p.isHost).map((p: any) => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ flex: 1, fontSize: 13, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
                  <button
                    className="btn btn-sm"
                    style={{ background: 'rgba(192,57,43,0.15)', color: 'var(--red2)', border: '1px solid rgba(192,57,43,0.3)', padding: '4px 10px', fontSize: 11 }}
                    onClick={() => socket.emit('kick_player', { roomId, playerId: p.id }, (res: any) => {
                      if (res?.success) showNotif(`${p.name} исключён`, 'success');
                    })}
                  >
                    кик
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
