import { useState, useRef } from 'react';
import { Socket } from 'socket.io-client';
import DisasterSection from './DisasterSection';
import BunkerSection from './BunkerSection';
import CharacteristicsSection from './CharacteristicsSection';
import TableSection from './TableSection';
import AbilitiesSection from './AbilitiesSection';
import HostPanel from './HostPanel';
import VotingOverlay from './VotingOverlay';

interface Props {
  room: any;
  playerId: string;
  roomId: string;
  socket: Socket;
  showNotif: (msg: string, type?: string) => void;
}

export default function GameScreen({ room, playerId, roomId, socket, showNotif }: Props) {
  const [showVoting, setShowVoting] = useState(false);
  const charRef = useRef<HTMLDivElement>(null);
  const bunkerRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const abilitiesRef = useRef<HTMLDivElement>(null);

  if (!room) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: 'Oswald', fontSize: 24, color: 'var(--text-dim)', letterSpacing: '0.1em' }}>Загрузка...</div>
    </div>
  );

  const me = room.players?.find((p: any) => p.id === playerId);
  const isHost = me?.isHost;
  const activePlayers = room.players?.filter((p: any) => !p.isKicked) || [];
  const myCard = me?.card;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* 1. Disaster Hero Section */}
      <DisasterSection disaster={room.disaster} round={room.round} />

      {/* Transition */}
      <div className="section-transition" />

      {/* 2. Bunker Section */}
      <div ref={bunkerRef}>
        <BunkerSection
          bunker={room.bunker}
          revealedInfo={room.revealedBunkerInfo || []}
          isHost={isHost}
          roomId={roomId}
          socket={socket}
          showNotif={showNotif}
        />
      </div>

      {/* Transition */}
      <div className="section-transition" />

      {/* 3. My Characteristics Section */}
      <div ref={charRef}>
        <CharacteristicsSection
          myCard={myCard}
          me={me}
          isHost={isHost}
          roomId={roomId}
          playerId={playerId}
          players={room.players || []}
          socket={socket}
          showNotif={showNotif}
        />
      </div>

      {/* Transition */}
      <div className="section-transition" />

      {/* 4. Abilities Section */}
      <div ref={abilitiesRef}>
        <AbilitiesSection
          myCard={myCard}
          me={me}
          players={activePlayers}
          playerId={playerId}
          roomId={roomId}
          socket={socket}
          showNotif={showNotif}
        />
      </div>

      {/* Transition */}
      <div className="section-transition" />

      {/* 5. Players Table */}
      <div ref={tableRef}>
        <TableSection
          players={room.players || []}
          playerId={playerId}
          isHost={isHost}
          roomId={roomId}
          socket={socket}
          showNotif={showNotif}
          history={room.history || []}
          votingTarget={room.votingTarget}
          votes={room.votes || {}}
        />
      </div>

      {/* Padding bottom */}
      <div style={{ height: 120 }} />

      {/* Host Panel */}
      {isHost && (
        <HostPanel
          room={room}
          roomId={roomId}
          playerId={playerId}
          socket={socket}
          showNotif={showNotif}
          onStartVoting={() => setShowVoting(true)}
          scrollToSection={(ref) => ref.current?.scrollIntoView({ behavior: 'smooth' })}
          charRef={charRef}
          bunkerRef={bunkerRef}
          tableRef={tableRef}
        />
      )}

      {/* Voting Overlay */}
      {(showVoting || room.phase === 'voting') && (
        <VotingOverlay
          room={room}
          playerId={playerId}
          isHost={isHost}
          roomId={roomId}
          socket={socket}
          showNotif={showNotif}
          onClose={() => setShowVoting(false)}
        />
      )}
    </div>
  );
}
