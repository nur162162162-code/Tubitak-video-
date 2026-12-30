import React from 'react';
import { Composition } from 'remotion';
import { CerrVideo } from './CerrVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CerrVideo"
      component={CerrVideo}
      durationInFrames={9 * 240} // Her sahne 240 kare (8 saniye - 30fps)
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
