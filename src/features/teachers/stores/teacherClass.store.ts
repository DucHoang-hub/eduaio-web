import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface TeacherClassItem {
  id: string;
  classType?: 'SCHOOL' | 'TUTOR';
  className: string;
  classCode: string;
  semester?: string;
  academicYear?: string;
  gradeLevel?: string;
  schoolLevel?: string;
  room?: string;
  organizationType?: string;
  teachingLocation?: string;
  teachingLocationType?: string;
  locationAddress?: string;
  description?: string;
  teacherName?: string;
  targetStudents: number;
  currentStudents: number;
  enableAiTutor: boolean;
  aiFeatures?: string[];
  scheduleTime?: string;
  bgGradient?: string;
  createdAt?: string;
}

const DEFAULT_CLASSES: TeacherClassItem[] = [];

interface TeacherClassState {
  classes: TeacherClassItem[];
  selectedClassId: string | null;
  addClass: (
    classItem: Omit<TeacherClassItem, 'id' | 'createdAt'> & { id?: string }
  ) => TeacherClassItem;
  updateClass: (id: string, updatedData: Partial<TeacherClassItem>) => void;
  selectClass: (id: string | null) => void;
  deleteClass: (id: string) => void;
  resetClasses: () => void;
  clearClasses: () => void;
}

export const useTeacherClassStore = create<TeacherClassState>()(
  persist(
    set => ({
      classes: DEFAULT_CLASSES,
      selectedClassId: null,

      addClass: newClassData => {
        const newClass: TeacherClassItem = {
          ...newClassData,
          id: newClassData.id || `class-${Date.now()}`,
          currentStudents: newClassData.currentStudents ?? 0,
          targetStudents: newClassData.targetStudents || 45,
          createdAt: new Date().toISOString(),
          bgGradient: newClassData.bgGradient || 'from-blue-900 to-blue-700',
        };

        set(state => ({
          classes: [newClass, ...state.classes],
          selectedClassId: newClass.id,
        }));

        return newClass;
      },

      updateClass: (id, updatedData) => {
        set(state => ({
          classes: state.classes.map(item =>
            item.id === id ? { ...item, ...updatedData } : item
          ),
        }));
      },

      selectClass: id => {
        set({ selectedClassId: id });
      },

      deleteClass: id => {
        set(state => {
          const newClasses = state.classes.filter(item => item.id !== id);
          return {
            classes: newClasses,
            selectedClassId:
              state.selectedClassId === id
                ? newClasses[0]?.id || null
                : state.selectedClassId,
          };
        });
      },

      resetClasses: () => {
        set({
          classes: DEFAULT_CLASSES,
          selectedClassId: DEFAULT_CLASSES[0]?.id || null,
        });
      },

      clearClasses: () => {
        set({
          classes: [],
          selectedClassId: null,
        });
      },
    }),
    {
      name: 'teacher_classes_storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
