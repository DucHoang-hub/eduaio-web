import './SuggestionTagPicker.css';

import { CheckOutlined } from '@ant-design/icons';
import { Input, Tag } from 'antd';
import { type FC } from 'react';

import type { ReviewSuggestionItem } from '../../types/monthlyReport.types';

type SuggestionTagPickerProps = {
  title: string;
  placeholder: string;
  suggestions: ReviewSuggestionItem[];
  selectedTagIds: string[];
  value: string;
  onChange: (nextValue: string, nextTagIds: string[]) => void;
  disabled?: boolean;
};

const SuggestionTagPicker: FC<SuggestionTagPickerProps> = ({
  title,
  placeholder,
  suggestions,
  selectedTagIds,
  value,
  onChange,
  disabled = false,
}) => {
  const handleToggleTag = (item: ReviewSuggestionItem, checked: boolean) => {
    const nextTagIds = checked
      ? Array.from(new Set([...selectedTagIds, item.id]))
      : selectedTagIds.filter(id => id !== item.id);

    let nextValue = value.trim();

    if (checked) {
      if (!nextValue.includes(item.content)) {
        nextValue = nextValue ? `${nextValue} ${item.content}` : item.content;
      }
    } else if (nextValue.includes(item.content)) {
      nextValue = nextValue
        .replace(item.content, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    }

    onChange(nextValue, nextTagIds);
  };

  return (
    <div className="suggestion-tag-picker">
      <div className="suggestion-tag-picker__header">
        <span className="suggestion-tag-picker__title">{title}</span>
        <span className="suggestion-tag-picker__hint">
          Chọn nhanh gợi ý để ghép câu
        </span>
      </div>

      <div className="suggestion-tag-picker__tags">
        {suggestions.map(item => {
          const checked = selectedTagIds.includes(item.id);
          return (
            <Tag.CheckableTag
              key={item.id}
              checked={checked}
              className="suggestion-tag-picker__chip"
              onChange={nextChecked => {
                if (disabled) return;
                handleToggleTag(item, nextChecked);
              }}
            >
              {checked && <CheckOutlined className="mr-1" />}
              {item.label}
            </Tag.CheckableTag>
          );
        })}
      </div>

      <Input.TextArea
        value={value}
        onChange={event => onChange(event.target.value, selectedTagIds)}
        placeholder={placeholder}
        autoSize={{ minRows: 2, maxRows: 5 }}
        maxLength={600}
        disabled={disabled}
      />
    </div>
  );
};

export default SuggestionTagPicker;
