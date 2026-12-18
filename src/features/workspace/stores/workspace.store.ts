import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  DEFAULT_WORKSPACE_BOARDS,
  WORKSPACE_MODE,
  WORKSPACE_STORAGE_KEY,
} from '../constants/workspace.constants';
import type {
  Board,
  WorkspaceMode,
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
  onboardingModalOpen: boolean;
  activeBoardId: string | null;
  boards: Board[];

  setMode: (mode: WorkspaceMode) => void;
  toggleMode: () => void;
  setActiveBoardId: (boardId: string | null) => void;
  setBoards: (boards: Board[]) => void;
  addBoardLocal: (board: Board) => void;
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
      onboardingModalOpen: false,
      activeBoardId: DEFAULT_WORKSPACE_BOARDS[0]?.id ?? null,
      boards: DEFAULT_WORKSPACE_BOARDS,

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

      addBoardLocal: board =>
        set(state => ({
          boards: [board, ...state.boards.filter(item => item.id !== board.id)],
          activeBoardId: board.id,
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
          onboardingModalOpen: false,
        }),

      skipOnboarding: () =>
        set({
          hasCompletedOnboarding: true,
          onboardingModalOpen: false,
        }),

      openOnboardingModal: () => set({ onboardingModalOpen: true }),

      closeOnboardingModal: () => set({ onboardingModalOpen: false }),

      resetWorkspace: () =>
        set({
          mode: WORKSPACE_MODE.EDU,
          purpose: null,
          hasCompletedOnboarding: false,
          onboardingModalOpen: false,
          activeBoardId: DEFAULT_WORKSPACE_BOARDS[0]?.id ?? null,
          boards: DEFAULT_WORKSPACE_BOARDS,
        }),
    }),
    {
      name: WORKSPACE_STORAGE_KEY,
      partialize: state => ({
        mode: state.mode,
        purpose: state.purpose,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        activeBoardId: state.activeBoardId,
        boards: state.boards,
      }),
      storage: createJSONStorage(() => localStorage),
    }
  )
);
