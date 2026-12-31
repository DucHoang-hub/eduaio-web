import './WorkspaceOnboardingModal.css';

import { CheckCircleFilled, SlidersOutlined } from '@ant-design/icons';
import { Segmented } from 'antd';
import { type FC, useState } from 'react';
import { useNavigate } from 'react-router';

import AppButton from '@/components/AppButton/AppButton';
import AppMessage from '@/components/AppMessage/AppMessage';
import AppModal from '@/components/AppModal/AppModal';
import AppTag from '@/components/AppTag/AppTag';
import { useAuthStore } from '@/features/auth/stores/auth.store';
import { cn } from '@/utils';

import {
  WORKSPACE_MODE,
  WORKSPACE_ROLE_TEMPLATES,
} from '../../constants/workspace.constants';
import {
  getDefaultPurposeByRole,
  getRoleTemplateByPurpose,
  getWorkspaceApiErrorMessage,
} from '../../helpers/workspace.helpers';
import { useUpdateWorkspacePreferences } from '../../services/workspace.services';
import { useWorkspaceStore } from '../../stores/workspace.store';
import type {
  WorkspaceMode,
  WorkspacePurpose,
} from '../../types/workspace.types';
import { getPurposeIcon } from './WorkspaceOnboardingModal.helpers';

export type WorkspaceOnboardingModalProps = {
  open: boolean;
  onClose?: () => void;
};

type OnboardingModalInnerProps = {
  open: boolean;
  onClose?: () => void;
};

const OnboardingModalInner: FC<OnboardingModalInnerProps> = ({
  open,
  onClose,
}) => {
  const navigate = useNavigate();
  const role = useAuthStore(state => state.role);
  const {
    mode: storedMode,
    purpose: storedPurpose,
    hasCompletedOnboarding,
    activeBoardId,
    completeOnboarding,
    skipOnboarding,
  } = useWorkspaceStore();

  const { mutate: updatePreferences, isPending } =
    useUpdateWorkspacePreferences();

  const initialPurpose = storedPurpose ?? getDefaultPurposeByRole(role);
  const initialTemplate = getRoleTemplateByPurpose(initialPurpose);

  const [selectedPurpose, setSelectedPurpose] =
    useState<WorkspacePurpose>(initialPurpose);
  const [selectedMode, setSelectedMode] = useState<WorkspaceMode>(
    initialTemplate.defaultMode
  );

  const handleSelectRole = (nextPurpose: WorkspacePurpose) => {
    const template = getRoleTemplateByPurpose(nextPurpose);
    setSelectedPurpose(nextPurpose);
    setSelectedMode(template.defaultMode);
  };

  const handleSkip = () => {
    if (isPending) return;
    if (hasCompletedOnboarding) {
      onClose?.();
      return;
    }

    updatePreferences(
      {
        mode: storedMode,
        purpose: storedPurpose,
        activeBoardId,
        hasCompletedOnboarding: true,
      },
      {
        onSuccess: () => {
          skipOnboarding();
          onClose?.();
        },
        onError: error => {
          AppMessage.error(
            getWorkspaceApiErrorMessage(
              error,
              'Không thể lưu trạng thái thiết lập không gian làm việc!'
            )
          );
        },
      }
    );
  };

  const handleConfirm = () => {
    if (isPending) return;

    const template = getRoleTemplateByPurpose(selectedPurpose);

    updatePreferences(
      {
        mode: selectedMode,
        purpose: selectedPurpose,
        activeBoardId,
        hasCompletedOnboarding: true,
      },
      {
        onSuccess: () => {
          completeOnboarding({
            purpose: selectedPurpose,
            mode: selectedMode,
          });
          AppMessage.success(
            `Đã thiết lập không gian cho ${template.title} (${selectedMode === WORKSPACE_MODE.CLEAN ? 'Clean' : 'Edu'})`
          );
          onClose?.();
          navigate(template.defaultPath);
        },
        onError: error => {
          AppMessage.error(
            getWorkspaceApiErrorMessage(
              error,
              'Không thể lưu thiết lập không gian làm việc!'
            )
          );
        },
      }
    );
  };

  return (
    <AppModal
      open={open}
      width={780}
      centered
      maskClosable={hasCompletedOnboarding}
      closable={hasCompletedOnboarding}
      onCancel={handleSkip}
      title={
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-[#1A365D]">
            <SlidersOutlined />
          </span>
          <div>
            <div className="text-base font-bold text-slate-800">
              Mục đích sử dụng chính của bạn là gì?
            </div>
            <div className="text-xs font-normal text-slate-500">
              Chọn vai trò phù hợp để EduAio nạp sẵn bố cục làm việc tối ưu nhất
              cho bạn.
            </div>
          </div>
        </div>
      }
      footer={[
        <AppButton key="skip" disabled={isPending} onClick={handleSkip}>
          {hasCompletedOnboarding ? 'Đóng' : 'Để sau'}
        </AppButton>,
        <AppButton
          key="confirm"
          type="primary"
          loading={isPending}
          onClick={handleConfirm}
        >
          Bắt đầu sử dụng
        </AppButton>,
      ]}
    >
      <div className="space-y-4 pt-2">
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {WORKSPACE_ROLE_TEMPLATES.map(template => {
            const isSelected = selectedPurpose === template.purpose;
            return (
              <div
                key={template.purpose}
                role="button"
                tabIndex={0}
                onClick={() => handleSelectRole(template.purpose)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleSelectRole(template.purpose);
                  }
                }}
                className={cn(
                  'onboarding-role-card text-left',
                  isSelected && 'onboarding-role-card--active'
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-base text-[#1A365D]">
                      {getPurposeIcon(template.purpose)}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-slate-800">
                        {template.title}
                      </div>
                      <AppTag
                        size="small"
                        color={template.badgeColor}
                        className="mt-0.5"
                      >
                        {template.badgeText}
                      </AppTag>
                    </div>
                  </div>

                  {isSelected && (
                    <CheckCircleFilled className="text-lg text-[#1A365D]" />
                  )}
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {template.subtitle}
                </p>

                <ul className="mt-2.5 space-y-1 text-xs text-slate-500">
                  {template.highlights.map(item => (
                    <li key={item} className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A365D]/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="onboarding-preview-bar flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-700">
              Tùy chỉnh nhanh trước khi vào không gian
            </div>
            <div className="text-xs text-slate-500">
              Bạn luôn có thể chuyển đổi lại trên thanh công cụ bất kỳ lúc nào.
            </div>
          </div>

          <Segmented<WorkspaceMode>
            size="small"
            value={selectedMode}
            onChange={setSelectedMode}
            options={[
              { label: 'Chế độ Clean', value: WORKSPACE_MODE.CLEAN },
              { label: 'Chế độ Edu', value: WORKSPACE_MODE.EDU },
            ]}
          />
        </div>
      </div>
    </AppModal>
  );
};

const WorkspaceOnboardingModal: FC<WorkspaceOnboardingModalProps> = ({
  open,
  onClose,
}) => {
  if (!open) return null;
  return <OnboardingModalInner open={open} onClose={onClose} />;
};

export default WorkspaceOnboardingModal;
