import type { SelectProps } from 'antd';

import type { Board } from '../../types/workspace.types';

export const getBoardSelectOptions = (
  boards: Board[]
): SelectProps['options'] => {
  return boards.map(board => ({
    label: board.boardName,
    value: board.id,
  }));
};
