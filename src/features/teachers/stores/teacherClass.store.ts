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

const DEFAULT_CLASSES: TeacherClassItem[] = [
  {
    id: 'class-1',
    className: 'Toán Giải tích - 12A1',
    classCode: 'MATH12-A1',
    semester: 'Học kỳ 2',
    academicYear: '2023-2024',
    gradeLevel: 'Khối 12',
    room: 'Phòng 402',
    teacherName: 'Thầy Đức',
    targetStudents: 45,
    currentStudents: 32,
    enableAiTutor: true,
    aiFeatures: ['answer_questions', 'grade_homework'],
    scheduleTime: 'Thứ 2, 4, 6 · 08:00 - 09:30',
    bgGradient: 'from-blue-900 to-blue-700',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'class-2',
    className: 'Hình học Không gian - 11B2',
    classCode: 'GEOM11-B2',
    semester: 'Học kỳ 2',
    academicYear: '2023-2024',
    gradeLevel: 'Khối 11',
    room: 'Phòng Lab A',
    teacherName: 'Thầy Đức',
    targetStudents: 40,
    currentStudents: 28,
    enableAiTutor: false,
    aiFeatures: [],
    scheduleTime: 'Thứ 3, 5 · 10:15 - 11:45',
    bgGradient: 'from-indigo-900 to-indigo-700',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'class-3',
    className: 'Toán Đại số Nâng cao - 10A2',
    classCode: 'ALG10-A2',
    semester: 'Học kỳ 2',
    academicYear: '2023-2024',
    gradeLevel: 'Khối 10',
    room: 'Phòng 305',
    teacherName: 'Thầy Đức',
    targetStudents: 42,
    currentStudents: 36,
    enableAiTutor: true,
    aiFeatures: ['quiz_generator'],
    scheduleTime: 'Thứ 7 · 13:30 - 16:00',
    bgGradient: 'from-slate-900 to-slate-800',
    createdAt: new Date().toISOString(),
  },
];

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
      selectedClassId: 'class-1',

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
