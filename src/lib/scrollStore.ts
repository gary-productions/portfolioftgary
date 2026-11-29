import { create } from "zustand";
import type Lenis from "lenis";
import { chaptersConfig } from "@/content/chapters";

export interface ScrollState {
  globalProgress: number;
  currentChapterIndex: number;
  chapterLocalProgress: number;
  scrollVelocity: number;
  scrollDirection: 1 | -1 | 0;
  isIntroActive: boolean;
  isIndexOpen: boolean;
  activeProject: number | null;
  lenis: Lenis | null;

  // Actions
  setScrollMetrics: (progress: number, velocity: number, direction: 1 | -1 | 0) => void;
  setActiveProject: (index: number | null) => void;
  setLenis: (lenis: Lenis | null) => void;
  setIntroActive: (active: boolean) => void;
  setIndexOpen: (open: boolean) => void;
  toggleIndex: () => void;
  scrollToChapter: (index: number) => void;
  scrollToNext: () => void;
  scrollToPrev: () => void;
}

export const useScrollStore = create<ScrollState>((set, get) => ({
  globalProgress: 0,
  currentChapterIndex: 0,
  chapterLocalProgress: 0,
  scrollVelocity: 0,
  scrollDirection: 0,
  isIntroActive: false, // Initialized via client check
  isIndexOpen: false,
  activeProject: null,
  lenis: null,

  setScrollMetrics: (progress, velocity, direction) => {
    const clampedProgress = Math.max(0, Math.min(1, progress));
    const totalChapters = chaptersConfig.length;
    
    // Each chapter spans 1 / (totalChapters - 1) when scroll reaches the end
    // Or if chapters are evenly distributed in the document:
    const rawChapter = clampedProgress * (totalChapters - 1);
    const chapterIndex = Math.min(totalChapters - 1, Math.floor(rawChapter));
    const localProgress = rawChapter - chapterIndex;

    set({
      globalProgress: clampedProgress,
      currentChapterIndex: chapterIndex,
      chapterLocalProgress: localProgress,
      scrollVelocity: velocity,
      scrollDirection: direction,
    });
  },

  setLenis: (lenis) => set({ lenis }),

  setActiveProject: (activeProject) => set({ activeProject }),

  setIntroActive: (isIntroActive) => set({ isIntroActive }),

  setIndexOpen: (isIndexOpen) => set({ isIndexOpen }),

  toggleIndex: () => set((state) => ({ isIndexOpen: !state.isIndexOpen })),

  scrollToChapter: (targetIndex) => {
    const { lenis } = get();
    const clampedIndex = Math.max(0, Math.min(chaptersConfig.length - 1, targetIndex));
    const targetChapter = chaptersConfig[clampedIndex];
    if (!targetChapter) return;

    const el = document.getElementById(targetChapter.id);
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
      set({ isIndexOpen: false });
      if (window.history.pushState) {
        window.history.pushState(null, "", `#${targetChapter.id}`);
      }
    }
  },

  scrollToNext: () => {
    const { currentChapterIndex, scrollToChapter } = get();
    if (currentChapterIndex < chaptersConfig.length - 1) {
      scrollToChapter(currentChapterIndex + 1);
    }
  },

  scrollToPrev: () => {
    const { currentChapterIndex, scrollToChapter } = get();
    if (currentChapterIndex > 0) {
      scrollToChapter(currentChapterIndex - 1);
    }
  },
}));

// Non-React transient getter for 60fps useFrame readouts (Zero React overhead)
export const getScrollSnapshot = () => useScrollStore.getState();
