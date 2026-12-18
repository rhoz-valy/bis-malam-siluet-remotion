import React from 'react';
import {Composition} from 'remotion';
import {BisMalam} from './BisMalam';
import {SatuSuroStory} from './SatuSuroStory';
import {storyDurationInFrames, fps} from './story';

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition
      id="BisMalam"
      component={BisMalam}
      durationInFrames={450}
      fps={30}
      width={1280}
      height={720}
    />
    <Composition
      id="SatuSuro"
      component={SatuSuroStory}
      durationInFrames={storyDurationInFrames}
      fps={fps}
      width={1280}
      height={720}
    />
    <Composition
      id="SatuSuroPreview"
      component={SatuSuroStory}
      durationInFrames={450}
      fps={30}
      width={1280}
      height={720}
    />
    </>
  );
};
