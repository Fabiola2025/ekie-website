// Staging must never fall back to the production API.
const staging = process.env.NEXT_PUBLIC_EKIE_STAGE === 'staging';
const testOrigin = process.env.NEXT_PUBLIC_EKIE_TEST_ORIGIN;
if (staging && !/^https:\/\/(?:sandbox|staging|test)[a-z0-9-]*\.myekie\.com$/.test(testOrigin || '')) {
  throw new Error('Set an isolated Ékié staging API origin before testing.');
}
export const API_BASE = staging ? testOrigin! : 'https://api.myekie.com';
