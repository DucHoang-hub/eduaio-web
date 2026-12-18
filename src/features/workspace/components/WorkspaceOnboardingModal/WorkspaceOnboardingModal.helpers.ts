import {
  BookOutlined,
  CompassOutlined,
  HomeOutlined,
  ReadOutlined,
} from '@ant-design/icons';
import { createElement, type ReactNode } from 'react';

import { WORKSPACE_PURPOSE } from '../../constants/workspace.constants';
import type { WorkspacePurpose } from '../../types/workspace.types';

export const getPurposeIcon = (purpose: WorkspacePurpose): ReactNode => {
  switch (purpose) {
    case WORKSPACE_PURPOSE.TEACHER:
      return createElement(ReadOutlined);
    case WORKSPACE_PURPOSE.STUDENT:
      return createElement(BookOutlined);
    case WORKSPACE_PURPOSE.PARENT:
      return createElement(HomeOutlined);
    default:
      return createElement(CompassOutlined);
  }
};
