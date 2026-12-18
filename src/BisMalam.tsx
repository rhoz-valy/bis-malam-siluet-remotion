import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const Stars = () => {
  const stars = [
    [80, 70], [170, 110], [290, 45], [390, 125], [510, 72],
    [650, 105], [760, 58], [880, 132], [1010, 64], [1130, 104],
  ];
  return (
    <>
      {stars.map(([left, top], index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            left,
            top,
            width: 3,
            height: 3,
            borderRadius: '50%',
            background: '#fff8d8',
            opacity: 0.55 + (index % 3) * 0.16,
          }}
        />
      ))}
    </>
  );
};

export const BisMalam: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const busMove = interpolate(frame, [0, 105], [-850, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const moonIn = interpolate(frame, [18, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleIn = spring({frame: frame - 220, fps, from: 0, to: 1, durationInFrames: 42});
  const titleLift = interpolate(titleIn, [0, 1], [28, 0]);
  const captionIn = spring({frame: frame - 340, fps, from: 0, to: 1, durationInFrames: 45});
  const passengerShift = interpolate(frame, [210, 300], [0, -8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headlight = 0.32 + Math.sin(frame / 12) * 0.08;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #10172a 0%, #151e35 58%, #090d18 58%)',
        overflow: 'hidden',
        fontFamily: 'Georgia, Times New Roman, serif',
        color: '#f6f0dd',
      }}
    >
      <Stars />

      <div
        style={{
          position: 'absolute',
          right: 155,
          top: 70,
          width: 126,
          height: 126,
          borderRadius: '50%',
          background: '#f2e7b8',
          opacity: moonIn,
          boxShadow: '0 0 38px rgba(242,231,184,.28)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: '-5%',
          bottom: '-8%',
          width: '110%',
          height: '52%',
          background: 'linear-gradient(145deg,#171b26 0 48%,#0d1018 48%)',
          clipPath: 'polygon(0 48%,100% 30%,100% 100%,0 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 150,
          width: 570,
          height: 260,
          transform: `translateX(calc(-50% + ${busMove}px))`,
          filter: 'drop-shadow(0 18px 12px rgba(0,0,0,.45))',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -3,
            top: 120,
            width: 180,
            height: 100,
            opacity: headlight,
            background: 'linear-gradient(90deg,rgba(248,218,133,.75),transparent)',
            clipPath: 'polygon(0 35%,100% 0,100% 100%,0 68%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 35,
            width: 530,
            height: 174,
            borderRadius: '38px 58px 18px 18px',
            background: '#03040a',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 28,
            top: 53,
            width: 78,
            height: 78,
            borderRadius: '8px 28px 8px 8px',
            background: '#9eacaa',
            opacity: 0.18,
          }}
        />
        <div style={{position: 'absolute', left: 62, top: 60, width: 350, height: 68, display: 'flex', gap: 16}}>
          {[0, 1, 2, 3].map((windowIndex) => (
            <div
              key={windowIndex}
              style={{
                flex: 1,
                borderRadius: '6px 6px 2px 2px',
                background: '#9aa7a5',
                opacity: 0.16,
              }}
            />
          ))}
        </div>

        {[150, 305].map((left, index) => (
          <div
            key={left}
            style={{
              position: 'absolute',
              left,
              bottom: 76,
              width: 34,
              height: 54,
              borderRadius: '16px 16px 6px 6px',
              background: '#020309',
              opacity: index === 0 ? 0.95 : 0.75,
              transform: `translateY(${passengerShift}px) rotate(${index === 0 ? -3 : 2}deg)`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 5,
                top: -20,
                width: 25,
                height: 25,
                borderRadius: '50%',
                background: '#020309',
              }}
            />
          </div>
        ))}

        {[105, 410].map((left) => (
          <div
            key={left}
            style={{
              position: 'absolute',
              left,
              bottom: 12,
              width: 86,
              height: 86,
              border: '20px solid #05060a',
              borderRadius: '50%',
              background: '#252936',
            }}
          >
            <div style={{position: 'absolute', inset: 13, border: '3px solid #777c83', borderRadius: '50%'}} />
          </div>
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 90,
          top: 80,
          maxWidth: 390,
          opacity: titleIn,
          transform: `translateY(${titleLift}px)`,
        }}
      >
        <h1 style={{margin: 0, fontSize: 92, lineHeight: 0.88, letterSpacing: -4}}>
          Bis<br />Malam
        </h1>
        <p style={{margin: '18px 0 0', fontSize: 22, letterSpacing: 4, textTransform: 'uppercase', color: '#b9b3a1'}}>
          Antara dua kota
        </p>
      </div>

      <p
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 48,
          width: '82%',
          transform: `translateX(-50%) translateY(${interpolate(captionIn, [0, 1], [18, 0])}px)`,
          margin: 0,
          textAlign: 'center',
          fontSize: 28,
          letterSpacing: 1,
          color: '#e8e1ce',
          opacity: captionIn,
        }}
      >
        Di tengah malam, dua orang asing memilih satu tujuan yang sama.
      </p>

      <AbsoluteFill
        style={{boxShadow: 'inset 0 0 180px 35px rgba(0,0,0,.72)', pointerEvents: 'none'}}
      />
    </AbsoluteFill>
  );
};
