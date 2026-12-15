import { createContext, useContext } from 'react';

/** "NN / TOTAL" for the running header, provided by ChapterFrame. */
export const ChapterCount = createContext('');
export const useChapterCount = () => useContext(ChapterCount);
