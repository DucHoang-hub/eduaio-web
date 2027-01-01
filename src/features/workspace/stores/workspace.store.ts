import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  WORKSPACE_MODE,
  WORKSPACE_STORAGE_KEY,
} from '../constants/workspace.constants';
import type {
  Board,
  WorkspaceMode,
  WorkspacePreferences,
  WorkspacePurpose,
} from '../types/workspace.types';

type CompleteOnboardingPayload = {
  purpose: WorkspacePurpose;
  mode: WorkspaceMode;
};

type WorkspaceState = {
  mode: WorkspaceMode;
  purpose: WorkspacePurpose | null;
  hasCompletedOnboarding: boolean;
  preferencesLoaded: boolean;
  onboardingModalOpen: boolean;
  activeBoardId: string | null;
  boards: Board[];

  setMode: (mode: WorkspaceMode) => void;
  toggleMode: () => void;
  setActiveBoardId: (boardId: string | null) => void;
  setBoards: (boards: Board[]) => void;
  setPreferences: (prefs: Partial<WorkspacePreferences>) => void;
  addBoardLocal: (board: Board) => void;
  updateBoardLocal: (board: Board) => void;
  removeBoardLocal: (boardId: string) => void;
  completeOnboarding: (payload: CompleteOnboardingPayload) => void;
  skipOnboarding: () => void;
  openOnboardingModal: () => void;
  closeOnboardingModal: () => void;
  resetWorkspace: () => void;
};

const getFallbackBoardId = (
  boards: Board[],
  currentId: string | null
): string | null => {
  if (currentId && boards.some(board => board.id === currentId)) {
    return currentId;
  }
  return boards[0]?.id ?? null;
};

export const useWorkspaceStore = create<WorkspaceState>()(
  persist(
    set => ({
      mode: WORKSPACE_MODE.EDU,
      purpose: null,
      hasCompletedOnboarding: false,
      preferencesLoaded: false,
      onboardingModalOpen: false,
      activeBoardId: null,
      boards: [],

      setMode: mode => set({ mode }),

      toggleMode: () =>
        set(state => ({
          mode:
            state.mode === WORKSPACE_MODE.CLEAN
              ? WORKSPACE_MODE.EDU
              : WORKSPACE_MODE.CLEAN,
        })),

      setActiveBoardId: activeBoardId => set({ activeBoardId }),

      setBoards: boards =>
        set(state => ({
          boards,
          activeBoardId: getFallbackBoardId(boards, state.activeBoardId),
        })),

      setPreferences: prefs =>
        set(state => ({
          mode: prefs.mode ?? state.mode,
          purpose: prefs.purpose !== undefined ? prefs.purpose : state.purpose,
          hasCompletedOnboarding:
            prefs.hasCompletedOnboarding !== undefined
              ? prefs.hasCompletedOnboarding
              : state.hasCompletedOnboarding,
          activeBoardId:
            prefs.activeBoardId !== undefined
              ? prefs.activeBoardId
              : state.activeBoardId,
          preferencesLoaded: true,
        })),

      addBoardLocal: board =>
        set(state => ({
          boards: [board, ...state.boards.filter(item => item.id !== board.id)],
          activeBoardId: board.id,
        })),

      updateBoardLocal: board =>
        set(state => ({
          boards: state.boards.map(item =>
            item.id === board.id ? { ...item, ...board } : item
          ),
        })),

      removeBoardLocal: boardId =>
        set(state => {
          const nextBoards = state.boards.filter(board => board.id !== boardId);
          return {
            boards: nextBoards,
            activeBoardId: getFallbackBoardId(
              nextBoards,
              state.activeBoardId === boardId ? null : state.activeBoardId
            ),
          };
        }),

      completeOnboarding: ({ purpose, mode }) =>
        set({
          purpose,
          mode,
          hasCompletedOnboarding: true,
          preferencesLoaded: true,
          onboardingModalOpen: false,
        }),

      skipOnboarding: () =>
        set({
          hasCompletedOnboarding: true,
          preferencesLoaded: true,
          onboardingModalOpen: false,
        }),

      openOnboardingModal: () => set({ onboardingModalOpen: true }),

      closeOnboardingModal: () => set({ onboardingModalOpen: false }),

      resetWorkspace: () =>
        set({
          mode: WORKSPACE_MODE.EDU,
          purpose: null,
          hasCompletedOnboarding: false,
          preferencesLoaded: false,
          onboardingModalOpen: false,
          activeBoardId: null,
          boards: [],
        }),
    }),
    {
      name: WORKSPACE_STORAGE_KEY,
      partialize: state => ({
        mode: state.mode,
        purpose: state.purpose,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        activeBoardId: state.activeBoardId,
      }),
      storage: createJSONStorage(() => localStorage),
    }
  )
);
