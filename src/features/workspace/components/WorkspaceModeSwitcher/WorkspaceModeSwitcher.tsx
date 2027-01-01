import './WorkspaceModeSwitcher.css';

import { AppstoreOutlined, ReadOutlined } from '@ant-design/icons';
import { Segmented, Tooltip } from 'antd';
import { type FC } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { WORKSPACE_MODE } from '../../constants/workspace.constants';
import { WorkspacePaths } from '../../constants/workspace.paths';
import { useUpdateWorkspacePreferences } from '../../services/workspace.services';
import { useWorkspaceStore } from '../../stores/workspace.store';
import type { WorkspaceMode } from '../../types/workspace.types';

const WorkspaceModeSwitcher: FC = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { mode, setMode } = useWorkspaceStore();
  const { mutate: updatePreferences } = useUpdateWorkspacePreferences();

  const handleModeChange = (value: WorkspaceMode) => {
    if (value === mode) return;
    setMode(value);
    updatePreferences({ mode: value });

    if (value === WORKSPACE_MODE.CLEAN && pathname.startsWith('/teacher')) {
      navigate(WorkspacePaths.BOARD);
    }
  };

  return (
    <Segmented<WorkspaceMode>
      value={mode}
      onChange={handleModeChange}
      className="workspace-mode-switcher"
      options={[
        {
          value: WORKSPACE_MODE.CLEAN,
          label: (
            <Tooltip title="Giao diện tối giản: Kanban cơ bản & Lịch trình cá nhân">
              <span className="inline-flex items-center gap-1.5 px-1 text-xs font-medium">
                <AppstoreOutlined />
                <span>Clean</span>
              </span>
            </Tooltip>
          ),
        },
        {
          value: WORKSPACE_MODE.EDU,
          label: (
            <Tooltip title="Không gian Giáo dục: Lớp học, Học viên, Điểm số & Tài liệu">
              <span className="inline-flex items-center gap-1.5 px-1 text-xs font-medium">
                <ReadOutlined />
                <span>Edu</span>
              </span>
            </Tooltip>
          ),
        },
      ]}
    />
  );
};

export default WorkspaceModeSwitcher;
