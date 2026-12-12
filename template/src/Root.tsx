import React from 'react';
import { Composition, staticFile } from 'remotion';
import { Main, DayData } from './Main';

// inputProps : { data: 'day/cours-h.json' }
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="EduFlash"
      component={Main as any}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={300}
      defaultProps={{ data: 'day/cours-h.json' } as any}
      calculateMetadata={async ({ props }: any) => {
        const res = await fetch(staticFile(props.data));
        const day: DayData = await res.json();
        return {
          durationInFrames: day.frames,
          width: day.width,
          height: day.height,
          fps: day.fps,
          props: { ...props, day },
        };
      }}
    />
  );
};
