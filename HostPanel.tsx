interface Props {
  disaster: any;
  round: number;
}

export default function DisasterSection({ disaster, round }: Props) {
  if (!disaster) return null;

  return (
    <div style={{ 
      position: 'relative', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${disaster.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.25) saturate(0.7)',
      }} />
      
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, rgba(10,14,20,0.5), var(--bg) 85%)',
      }} />

      {/* Content */}
      <div style={{ 
        position: 'relative', 
        zIndex: 10, 
        width: '100%', 
        maxWidth: 1000, 
        margin: '0 auto',
        padding: '80px 24px 120px',
      }}>
        {/* Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <span className="tag tag-danger">РАУНД {round}</span>
          <span className="tag tag-warning">КАТАСТРОФА</span>
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'Rajdhani',
          fontSize: 'clamp(40px, 7vw, 84px)',
          fontWeight: 700,
          letterSpacing: '0.03em',
          color: 'var(--text-bright)',
          lineHeight: 1.1,
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          {disaster.title}
        </h1>

        {/* Description */}
        <p style={{
          fontSize: 'clamp(16px, 2.5vw, 20px)',
          color: 'var(--text)',
          lineHeight: 1.7,
          maxWidth: 760,
          marginBottom: 32,
          textShadow: '0 2px 8px rgba(0,0,0,0.6)',
        }}>
          {disaster.description}
        </p>

        {/* Lore panel */}
        <div className="card" style={{
          maxWidth: 760,
          padding: 24,
          borderLeft: '4px solid var(--primary)',
        }}>
          <div style={{ 
            fontSize: 12, 
            color: 'var(--primary)', 
            fontFamily: 'Rajdhani',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 12,
          }}>
            ⚠ ХРОНИКА СОБЫТИЙ
          </div>
          <p style={{ 
            fontSize: 14, 
            color: 'var(--text)', 
            lineHeight: 1.8,
          }}>
            {disaster.lore}
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 16, marginTop: 32, flexWrap: 'wrap' }}>
          {[
            { label: 'Статус', value: 'КРИТИЧЕСКИЙ', color: 'var(--danger)' },
            { label: 'Выжившие', value: '< 1%', color: 'var(--warning)' },
            { label: 'Поверхность', value: 'НЕПРИГОДНА', color: 'var(--danger)' },
          ].map(stat => (
            <div key={stat.label} className="card" style={{ padding: '12px 20px' }}>
              <div style={{ 
                fontSize: 11, 
                color: 'var(--text-dim)', 
                fontFamily: 'Rajdhani',
                fontWeight: 600,
                textTransform: 'uppercase',
                marginBottom: 4,
              }}>
                {stat.label}
              </div>
              <div style={{ 
                fontSize: 18, 
                fontFamily: 'Rajdhani', 
                fontWeight: 700, 
                color: stat.color,
              }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          opacity: 0.6,
          animation: 'pulse 2s infinite',
        }}>
          <div style={{ 
            width: 2, 
            height: 50, 
            background: 'linear-gradient(to bottom, var(--primary), transparent)',
          }} />
          <span style={{ 
            fontSize: 11, 
            color: 'var(--text-dim)', 
            fontFamily: 'Rajdhani',
            fontWeight: 600,
            letterSpacing: '0.1em',
          }}>
            ЛИСТАЙТЕ ВНИЗ
          </span>
        </div>
      </div>
    </div>
  );
}
