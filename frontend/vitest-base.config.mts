import { defineConfig } from 'vitest/config';

// Node 25 and later expose their own global localStorage, which shadows jsdom's and is
// unusable without --localstorage-file. Turn it off in the test workers so the specs get
// jsdom's storage, as they do on Node 24.
const nodeMajor = Number(process.versions.node.split('.')[0]);

export default defineConfig({
  test: {
    execArgv: nodeMajor >= 25 ? ['--no-experimental-webstorage'] : [],
  },
});
