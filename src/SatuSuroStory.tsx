import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {StoryMood, story} from './story';

const palettes: Record<StoryMood, {sky: string; ground: string; accent: string; glow: string}> = {
  dawn: {sky: '#2a2d3a', ground: '#090b12', accent: '#e6d39c', glow: '#c9b879'},
  quiet: {sky: '#171e31', ground: '#090b12', accent: '#aeb8c2', glow: '#7e8d99'},
  warning: {sky: '#241927', ground: '#09070b', accent: '#c8a5b2', glow: '#9f6577'},
  fear: {sky: '#17151e', ground: '#07070a', accent: '#d2c7bf', glow: '#8c7d78'},
  night: {sky: '#080a14', ground: '#03040a', accent: '#aeb1bb', glow: '#5f6576'},
  red: {sky: '#321318', ground: '#090507', accent: '#e0a0a0', glow: '#9d3038'},
};

export const SatuSuroStory: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  let sceneIndex = 0;
  let sceneStart = 0;
  let localFrame = frame;
  for (let index = 0; index < story.length; index += 1) {
    if (frame >= sceneStart && frame < sceneStart + story[index].durationInFrames) {
      sceneIndex = index;
      localFrame = frame - sceneStart;
      break;
    }
    sceneStart += story[index].durationInFrames;
  }

  const scene = story[sceneIndex];
  const palette = palettes[scene.mood];
  const sceneProgress = localFrame / scene.durationInFrames;
  const fadeIn = interpolate(localFrame, [0, 42], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(localFrame, [scene.durationInFrames - 54, scene.durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const titleSpring = spring({frame: localFrame - 20, fps, from: 0, to: 1, durationInFrames: 40});
  const narrationSpring = spring({frame: localFrame - 48, fps, from: 0, to: 1, durationInFrames: 42});
  const figureX = interpolate(sceneProgress, [0, 1], [-80, 80]);

  return (
    <AbsoluteFill
      style={{
        opacity,
        overflow: 'hidden',
        fontFamily: 'Georgia, Times New Roman, serif',
        color: '#eee8dc',
        background: `linear-gradient(180deg, ${palette.sky} 0%, ${palette.sky} 58%, ${palette.ground} 58%)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 138,
          height: 138,
          borderRadius: '50%',
          right: 110,
          top: 58,
          background: palette.accent,
          opacity: scene.mood === 'dawn' ? 0.42 : 0.14,
          boxShadow: `0 0 70px ${palette.glow}`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 255,
          background: palette.ground,
          clipPath: 'polygon(0 48%,100% 20%,100% 100%,0 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: `${48 + figureX / 10}%`,
          bottom: 155,
          width: 74,
          height: 210,
          borderRadius: '36px 36px 8px 8px',
          background: '#020309',
          transform: `translateX(-50%) scale(${0.9 + sceneProgress * 0.1})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 17,
            top: -58,
            width: 58,
            height: 58,
            borderRadius: '50%',
            background: '#020309',
          }}
        />
      </div>

      {scene.mood === 'red' && (
        <div
          style={{
            position: 'absolute',
            left: '18%',
            bottom: 165,
            width: 120,
            height: 190,
            background: '#020309',
            clipPath: 'polygon(35% 0,65% 0,78% 25%,100% 100%,0 100%,22% 25%)',
            opacity: 0.82,
          }}
        />
      )}

      {sceneIndex > 2 && (
        <>
          {[0, 1, 2, 3].map((shadow) => (
            <div
              key={shadow}
              style={{
                position: 'absolute',
                left: 260 + shadow * 190 + Math.sin(sceneProgress * Math.PI + shadow) * 12,
                bottom: 150,
                width: 45,
                height: 150,
                borderRadius: '24px 24px 5px 5px',
                background: '#020309',
                opacity: 0.24 + sceneIndex * 0.035,
              }}
            >
              <div style={{position: 'absolute', left: 8, top: -38, width: 32, height: 32, borderRadius: '50%', background: '#020309'}} />
            </div>
          ))}
        </>
      )}

      <div
        style={{
          position: 'absolute',
          left: 74,
          top: 62,
          width: 610,
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [24, 0])}px)`,
          textShadow: '0 6px 20px rgba(0,0,0,.45)',
        }}
      >
        <div style={{fontSize: 18, letterSpacing: 5, color: palette.accent, textTransform: 'uppercase', marginBottom: 12}}>
          Bab {String(sceneIndex + 1).padStart(2, '0')} / {String(story.length).padStart(2, '0')}
        </div>
        <h1 style={{fontSize: 64, lineHeight: 1, margin: 0, letterSpacing: -2}}>{scene.title}</h1>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 42,
          width: '78%',
          transform: `translateX(-50%) translateY(${interpolate(narrationSpring, [0, 1], [18, 0])}px)`,
          textAlign: 'center',
          fontSize: 27,
          lineHeight: 1.35,
          opacity: narrationSpring,
          textShadow: '0 3px 14px rgba(0,0,0,.9)',
        }}
      >
        {scene.narration}
      </div>

      <AbsoluteFill style={{boxShadow: 'inset 0 0 170px 42px rgba(0,0,0,.66)', pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
