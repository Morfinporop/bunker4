import { useState, useEffect, useCallback, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import MenuScreen from './components/MenuScreen';
import LobbyScreen from './components/LobbyScreen';
import GameScreen from './components/GameScreen';

export type AppScreen = 'menu' | 'lobby' | 'game';

export interface AppState {
  screen: AppScreen;
  roomId: string | null;
  playerId: string | null;
  playerName: string;
  room: any;
}

let socket: Socket | null = null;

function getSocket(): Socket {
  if (!socket) {
    const url = window.location.origin;
    socket = io(url, { transports: ['websocket', 'polling'] });
  }
  return socket;
}

export default function App() {
  const [state, setState] = useState<AppState>({
    screen: 'menu',
    roomId: null,
    playerId: null,
    playerName: '',
    room: null,
  });
  const [connected, setConnected] = useState(false);
  const [notification, setNotification] = useState<{msg: string; type: string} | null>(null);
  const socketRef = useRef<Socket | null>(null);

  const showNotif = useCallback((msg: string, type = 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  }, []);

  useEffect(() => {
    const s = getSocket();
    socketRef.current = s;

    s.on('connect', () => { setConnected(true); });
    s.on('disconnect', () => { setConnected(false); });
    s.on('room_update', (room: any) => {
      setState(prev => ({ ...prev, room }));
      // If game started, move to game screen
      if (room.gameStarted && state.screen === 'lobby') {
        setState(prev => ({ ...prev, screen: 'game' }));
      }
    });
    s.on('event_undone', (ev: any) => {
      showNotif(`Откат: ${ev.description}`, 'gold');
    });

    // Check URL for room join
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get('room');
    if (roomParam) {
      setState(prev => ({ ...prev, roomId: roomParam, screen: 'menu' }));
    }

    return () => {
      s.off('connect');
      s.off('disconnect');
      s.off('room_update');
      s.off('event_undone');
    };
  }, []);

  // Keep game screen in sync when game starts
  useEffect(() => {
    if (state.room?.gameStarted && state.screen === 'lobby') {
      setState(prev => ({ ...prev, screen: 'game' }));
    }
  }, [state.room?.gameStarted, state.screen]);

  const handleCreateRoom = useCallback((name: string) => {
    const s = getSocket();
    s.emit('create_room', { hostName: name }, (res: any) => {
      if (res.success) {
        setState(prev => ({
          ...prev,
          screen: 'lobby',
          roomId: res.roomId,
          playerId: res.playerId,
          playerName: name,
        }));
        // Update URL
        const url = new URL(window.location.href);
        url.searchParams.set('room', res.roomId);
        window.history.pushState({}, '', url.toString());
        showNotif('Комната создана! Поделитесь ссылкой.', 'success');
      } else {
        showNotif(res.error || 'Ошибка создания комнаты', 'error');
      }
    });
  }, [showNotif]);

  const handleJoinRoom = useCallback((name: string, roomId: string) => {
    const s = getSocket();
    s.emit('join_room', { roomId, playerName: name }, (res: any) => {
      if (res.success) {
        setState(prev => ({
          ...prev,
          screen: res.room?.gameStarted ? 'game' : 'lobby',
          roomId: res.roomId,
          playerId: res.playerId,
          playerName: name,
        }));
        const url = new URL(window.location.href);
        url.searchParams.set('room', res.roomId);
        window.history.pushState({}, '', url.toString());
        showNotif('Вы вошли в комнату!', 'success');
      } else {
        showNotif(res.error || 'Ошибка входа в комнату', 'error');
      }
    });
  }, [showNotif]);

  const handleStartGame = useCallback(() => {
    if (!state.roomId) return;
    const s = getSocket();
    s.emit('start_game', { roomId: state.roomId }, (res: any) => {
      if (res?.success) {
        setState(prev => ({ ...prev, screen: 'game' }));
      } else {
        showNotif(res?.error || 'Ошибка запуска игры', 'error');
      }
    });
  }, [state.roomId, showNotif]);

  const socket_ = socketRef.current || getSocket();

  return (
    <div className="scanlines noise" style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {notification && (
        <div style={{ position: 'fixed', top: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 9999, minWidth: 280 }}>
          <div className={`alert alert-${notification.type}`}>{notification.msg}</div>
        </div>
      )}

      {/* Connection indicator */}
      <div style={{ position: 'fixed', top: 12, right: 16, zIndex: 9999, display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: connected ? 'var(--green2)' : 'var(--red2)', boxShadow: connected ? '0 0 8px var(--green)' : '0 0 8px var(--red)' }} />
        <span style={{ fontSize: 11, color: 'var(--text-dim)', fontFamily: 'Oswald' }}>{connected ? 'ОНЛАЙН' : 'ОФФЛАЙН'}</span>
      </div>

      {state.screen === 'menu' && (
        <MenuScreen
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          initialRoomId={new URLSearchParams(window.location.search).get('room') || ''}
          showNotif={showNotif}
        />
      )}
      {state.screen === 'lobby' && state.roomId && (
        <LobbyScreen
          room={state.room}
          playerId={state.playerId!}
          roomId={state.roomId}
          onStartGame={handleStartGame}
          socket={socket_}
          showNotif={showNotif}
        />
      )}
      {state.screen === 'game' && state.roomId && (
        <GameScreen
          room={state.room}
          playerId={state.playerId!}
          roomId={state.roomId}
          socket={socket_}
          showNotif={showNotif}
        />
      )}
    </div>
  );
}
