import React from 'react';
import {Composition} from 'remotion';
import {BisMalam} from './BisMalam';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BisMalam"
      component={BisMalam}
      durationInFrames={450}
      fps={30}
      width={1280}
      height={720}
    />
  );
};
