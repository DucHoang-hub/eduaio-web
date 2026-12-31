import './WorkspaceBoardSwitcher.css';

import { AppstoreOutlined, PlusOutlined } from '@ant-design/icons';
import { Popover, Select, Tooltip } from 'antd';
import { type FC } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppMessage from '@/components/AppMessage/AppMessage';
import { cn } from '@/utils';

import { WORKSPACE_MODE } from '../../constants/workspace.constants';
import { getWorkspaceApiErrorMessage } from '../../helpers/workspace.helpers';
import {
  useGetBoards,
  useUpdateWorkspacePreferences,
} from '../../services/workspace.services';
import { useWorkspaceStore } from '../../stores/workspace.store';
import { getBoardSelectOptions } from './WorkspaceBoardSwitcher.helpers';

export type WorkspaceBoardSwitcherProps = {
  collapsed: boolean;
  onOpenCreateBoard: () => void;
};

const WorkspaceBoardSwitcher: FC<WorkspaceBoardSwitcherProps> = ({
  collapsed,
  onOpenCreateBoard,
}) => {
  const { mode, activeBoardId, boards, setActiveBoardId } = useWorkspaceStore();

  useGetBoards();
  const { mutate: updatePreferences } = useUpdateWorkspacePreferences();

  const boardOptions = getBoardSelectOptions(boards);
  const currentBoard = boards.find(board => board.id === activeBoardId);

  const handleBoardChange = (boardId: string) => {
    const previousBoardId = activeBoardId;
    setActiveBoardId(boardId);
    updatePreferences(
      {
        mode,
        activeBoardId: boardId,
      },
      {
        onError: error => {
          setActiveBoardId(previousBoardId);
          AppMessage.error(
            getWorkspaceApiErrorMessage(
              error,
              'Không thể lưu không gian Board đang chọn!'
            )
          );
        },
      }
    );
  };

  const switcherPanel = (
    <div
      className={cn(
        'workspace-board-switcher space-y-2.5',
        mode === WORKSPACE_MODE.CLEAN && 'workspace-board-switcher--clean'
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
          Không gian Board
        </span>
      </div>

      <Select
        size="middle"
        className="w-full"
        value={activeBoardId ?? undefined}
        options={boardOptions}
        placeholder="Chọn không gian làm việc"
        onChange={handleBoardChange}
        notFoundContent="Chưa có board nào"
      />

      <AppButton
        type="dashed"
        size="small"
        block
        icon={<PlusOutlined />}
        onClick={onOpenCreateBoard}
      >
        Tạo Board mới
      </AppButton>
    </div>
  );

  if (collapsed) {
    return (
      <div className="flex justify-center px-2 py-2">
        <Popover
          placement="rightTop"
          trigger="click"
          content={<div className="w-60">{switcherPanel}</div>}
        >
          <Tooltip
            placement="right"
            title={
              currentBoard
                ? `Board: ${currentBoard.boardName}`
                : 'Chọn không gian Board'
            }
          >
            <AppButton
              type="default"
              shape="circle"
              icon={<AppstoreOutlined />}
              aria-label="Chuyển đổi không gian Board"
            />
          </Tooltip>
        </Popover>
      </div>
    );
  }

  return <div className="px-3 pb-3">{switcherPanel}</div>;
};

export default WorkspaceBoardSwitcher;
