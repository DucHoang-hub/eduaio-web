import { CheckOutlined } from '@ant-design/icons';
import { type FC } from 'react';

import { STUDENT_COLOR_PALETTE } from '../constants/teacher.constants';

export type StudentColorPickerProps = {
  value?: string | null;
  onChange?: (color: string | null) => void;
};

const StudentColorPicker: FC<StudentColorPickerProps> = ({
  value,
  onChange,
}) => {
  const normalizedValue = value?.toLowerCase() ?? '';

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      {STUDENT_COLOR_PALETTE.map(color => {
        const isSelected = normalizedValue === color.toLowerCase();

        return (
          <button
            key={color}
            type="button"
            title={isSelected ? `Bỏ chọn màu ${color}` : `Chọn màu ${color}`}
            aria-label={`Chọn màu ${color}`}
            aria-pressed={isSelected}
            onClick={() => onChange?.(isSelected ? null : color)}
            style={{ backgroundColor: color }}
            className={`teacher-color-swatch flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 text-white transition-transform hover:scale-110 ${
              isSelected
                ? 'border-slate-900 ring-2 ring-slate-300 ring-offset-1'
                : 'border-white shadow-sm'
            }`}
          >
            {isSelected ? <CheckOutlined className="text-xs" /> : null}
          </button>
        );
      })}
      {value ? (
        <button
          type="button"
          onClick={() => onChange?.(null)}
          className="ml-1 cursor-pointer text-xs text-slate-500 underline hover:text-slate-700"
        >
          Tự động
        </button>
      ) : (
        <span className="ml-1 text-xs text-slate-400">
          Để trống để tự gán màu
        </span>
      )}
    </div>
  );
};

export default StudentColorPicker;
