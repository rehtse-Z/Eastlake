/**
 * Mockups that do not exist in the Figma file yet.
 *
 * To add one: put the image in public/assets/mockups/ and set `file` to its
 * filename. Until then the chapter shows a clearly labelled placeholder.
 * (A registry instead of probing for the file keeps the console free of 404s.)
 */
export const MOCKUPS = {
  banner: { file: '', suggested: 'banner-mockup.jpg' },
  mobile: { file: '', suggested: 'mobile-mockup.jpg' },
} satisfies Record<string, { file: string; suggested: string }>;

export type MockupKey = keyof typeof MOCKUPS;
