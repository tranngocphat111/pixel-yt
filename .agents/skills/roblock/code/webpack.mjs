// @story alias: src/videos/<VIDEO> (VIDEO env var). Used by the cloud stills tool.
import path from 'path';
export default (c) => {
  const v = process.env.VIDEO; if (!v) throw new Error('set VIDEO=<folder in src/videos>');
  return {...c, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(process.cwd(), 'src/videos', v)}}};
};
