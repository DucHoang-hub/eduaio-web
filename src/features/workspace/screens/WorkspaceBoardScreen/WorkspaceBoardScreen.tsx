import './WorkspaceBoardScreen.css';

import {
  AppstoreOutlined,
  CalendarOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { Alert, Empty, Spin } from 'antd';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';

import CreateBoardModal from '../../components/CreateBoardModal/CreateBoardModal';
import { WORKSPACE_MODE } from '../../constants/workspace.constants';
import { WorkspacePaths } from '../../constants/workspace.paths';
import { getWorkspaceApiErrorMessage } from '../../helpers/workspace.helpers';
import { useGetBoards } from '../../services/workspace.services';
import { useWorkspaceStore } from '../../stores/workspace.store';
import { KANBAN_PREVIEW_COLUMNS } from './WorkspaceBoardScreen.constants';

const WorkspaceBoardScreen = () => {
  const navigate = useNavigate();
  const [createBoardOpen, setCreateBoardOpen] = useState(false);

  const { mode, activeBoardId, boards } = useWorkspaceStore();
  const { isLoading, isError, error, refetch } = useGetBoards();

  const currentBoard =
    boards.find(board => board.id === activeBoardId) ?? boards[0];

  return (
    <AppPage
      titlePage={
        <div className="flex flex-wrap items-center gap-2.5">
          <span>{currentBoard?.boardName ?? 'Bảng công việc'}</span>
          <AppTag
            color={mode === WORKSPACE_MODE.CLEAN ? 'cyan' : 'geekblue'}
            icon={<AppstoreOutlined />}
          >
            {mode === WORKSPACE_MODE.CLEAN ? 'Chế độ Clean' : 'Chế độ Edu'}
          </AppTag>
        </div>
      }
      hiddenBackPage
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          <AppButton
            icon={<CalendarOutlined />}
            onClick={() => navigate(WorkspacePaths.CALENDAR)}
          >
            Xem lịch trình
          </AppButton>
          <AppButton
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setCreateBoardOpen(true)}
          >
            Tạo Board
          </AppButton>
        </div>
      }
    >
      <div className="mt-5 space-y-5">
        {isError && (
          <Alert
            type="error"
            showIcon
            message="Không thể tải danh sách Board"
            description={getWorkspaceApiErrorMessage(
              error,
              'Vui lòng kiểm tra kết nối máy chủ và thử lại.'
            )}
            action={
              <AppButton size="small" onClick={() => refetch()}>
                Thử lại
              </AppButton>
            }
          />
        )}

        {isLoading && boards.length === 0 ? (
          <AppCard>
            <div className="flex h-48 items-center justify-center">
              <Spin size="large" />
            </div>
          </AppCard>
        ) : !currentBoard ? (
          <AppCard>
            <Empty description="Bạn chưa có không gian Board nào. Hãy tạo Board đầu tiên để bắt đầu!">
              <AppButton
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setCreateBoardOpen(true)}
              >
                Tạo Board đầu tiên
              </AppButton>
            </Empty>
          </AppCard>
        ) : (
          <>
            <AppCard>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-sm font-semibold text-slate-800">
                    {currentBoard.description ||
                      'Không gian Kanban tối giản giúp bạn tập trung vào các đầu việc trọng tâm.'}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Khung Kanban cơ bản đang đồng bộ theo không gian{' '}
                    <span className="font-medium text-slate-700">
                      {currentBoard.boardName}
                    </span>
                    . Multi-View đầy đủ (Kanban + Swimlanes / Calendar / List)
                    sẽ được tích hợp trực tiếp vào đây ở Phase 2.
                  </div>
                </div>
              </div>
            </AppCard>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {KANBAN_PREVIEW_COLUMNS.map(column => (
                <div key={column.key} className="workspace-kanban-column">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-700">
                      {column.title}
                    </span>
                    <AppTag size="small" color={column.tagColor}>
                      1
                    </AppTag>
                  </div>

                  <div className="workspace-kanban-placeholder">
                    <div className="text-sm font-semibold text-slate-800">
                      {column.sampleTitle}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      {column.sampleDescription}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                      <span>{currentBoard.boardName}</span>
                      <span>{column.key}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <CreateBoardModal
        open={createBoardOpen}
        onCancel={() => setCreateBoardOpen(false)}
      />
    </AppPage>
  );
};

export default WorkspaceBoardScreen;
