import React from 'react';
import { AbsoluteFill, Composition } from 'remotion';

const TestVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#7C3AED', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ color: '#fff', fontSize: 90, fontWeight: 'bold', fontFamily: 'sans-serif' }}>
        PIPELINE TEST
      </div>
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => {
  return (
    <Composition
      id="Video"
      component={TestVideo}
      durationInFrames={90}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

export default Root;
