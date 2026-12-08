import {Config} from '@remotion/cli/config';
import path from 'path';
// Mac: use the GPU (Metal). Other systems keep Remotion's default.
if (process.platform === 'darwin') Config.setChromiumOpenGlRenderer('angle');
// @story = src/videos/<VIDEO> (render.mjs sets VIDEO).
Config.overrideWebpackConfig((c) => {
  const v = process.env.VIDEO || '03_starter_10s';
  return {...c, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(process.cwd(), 'src/videos', v)}}};
});
