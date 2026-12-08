import { Config } from '@remotion/cli/config';
// Yerelde (Claude ortamı) özel tarayıcı yolu; GitHub Actions'ta REMOTION_BROWSER tanımsız, Remotion kendi tarayıcısını indirir.
if (process.env.REMOTION_BROWSER) Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
Config.setChromiumOpenGlRenderer('swangle');
