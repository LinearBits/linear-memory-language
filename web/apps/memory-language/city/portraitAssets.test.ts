import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { PORTRAIT_STANDEE_FILES } from '@linearbits/rooms-3d/big-o-city/cast/portraitStandee';

const portraitDir = join(
  dirname(fileURLToPath(import.meta.url)),
  '../../../../../linear-bits-oss/web/public/assets/city-cast',
);

describe('big-o-city portrait standee assets', () => {
  it('ships every portrait referenced by @linearbits/rooms-3d in public/assets/city-cast', () => {
    for (const file of Object.values(PORTRAIT_STANDEE_FILES)) {
      expect(existsSync(join(portraitDir, file)), file).toBe(true);
    }
  });
});
