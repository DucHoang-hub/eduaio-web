import './WorkspaceCalendarScreen.css';

import { AppstoreOutlined, ProjectOutlined } from '@ant-design/icons';
import { Calendar } from 'antd';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppPage from '@/components/AppPage/AppPage';
import AppTag from '@/components/AppTag/AppTag';

import { WORKSPACE_MODE } from '../../constants/workspace.constants';
import { WorkspacePaths } from '../../constants/workspace.paths';
import { useWorkspaceStore } from '../../stores/workspace.store';

const WorkspaceCalendarScreen = () => {
  const navigate = useNavigate();
  const { mode, activeBoardId, boards } = useWorkspaceStore();

  const currentBoard =
    boards.find(board => board.id === activeBoardId) ?? boards[0];

  return (
    <AppPage
      titlePage={
        <div className="flex flex-wrap items-center gap-2.5">
          <span>Lịch trình làm việc</span>
          <AppTag color="blue" icon={<AppstoreOutlined />}>
            {currentBoard?.boardName ?? 'Mặc định'}
          </AppTag>
          <AppTag color={mode === WORKSPACE_MODE.CLEAN ? 'cyan' : 'geekblue'}>
            {mode === WORKSPACE_MODE.CLEAN ? 'Chế độ Clean' : 'Chế độ Edu'}
          </AppTag>
        </div>
      }
      hiddenBackPage
      actions={
        <AppButton
          type="primary"
          icon={<ProjectOutlined />}
          onClick={() => navigate(WorkspacePaths.BOARD)}
        >
          Mở bảng Kanban
        </AppButton>
      }
    >
      <div className="mt-5">
        <AppCard className="workspace-calendar-card">
          <Calendar fullscreen />
        </AppCard>
      </div>
    </AppPage>
  );
};

export default WorkspaceCalendarScreen;
