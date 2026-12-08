import {Config} from '@remotion/cli/config';
import path from 'path';
// Use hardware GPU (Metal on Mac, ANGLE/D3D11 on Windows RTX 3050) for 5-10x faster WebGL rendering.
if (process.platform === 'darwin' || process.platform === 'win32') {
  Config.setChromiumOpenGlRenderer('angle');
}
// @story = src/videos/<VIDEO> (render.mjs sets VIDEO).
Config.overrideWebpackConfig((c) => {
  const v = process.env.VIDEO || '03_starter_10s';
  return {...c, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(process.cwd(), 'src/videos', v)}}};
});
