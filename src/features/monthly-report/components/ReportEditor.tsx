import {
  BankOutlined,
  LockOutlined,
  ReloadOutlined,
  SaveOutlined,
  SendOutlined,
} from '@ant-design/icons';
import { Alert, Input, InputNumber } from 'antd';
import { type FC, useMemo, useState } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppTag from '@/components/AppTag/AppTag';

import {
  ALGEBRA_SUGGESTION_POOL,
  DEFAULT_SESSION_FEE,
  GEOMETRY_SUGGESTION_POOL,
  HOMEWORK_STATUS_META,
  REPORT_STATUS_META,
} from '../constants/mr.const';
import {
  countAttendedSessions,
  formatSessionItemText,
  getMonthlySuggestions,
  groupSessionsByHomework,
} from '../helpers/mr.helpers';
import type { HomeworkStatus, MonthlyReport } from '../types/mr.types';
import { buildTransferNote } from '../utils/qr.utils';
import SessionCal from './SessionCal';
import TagPicker from './TagPicker';

type ReportEditorProps = {
  report: MonthlyReport;
  saving?: boolean;
  sending?: boolean;
  onChange: (nextReport: MonthlyReport) => void;
  onSaveDraft: () => void;
  onSend: () => void;
  onOpenSchedule?: () => void;
  onOpenBankConfig?: () => void;
};

const HW_GROUP_ORDER: HomeworkStatus[] = ['COMPLETE', 'INCOMPLETE', 'NOT_DONE'];

const ReportEditor: FC<ReportEditorProps> = ({
  report,
  saving = false,
  sending = false,
  onChange,
  onSaveDraft,
  onSend,
  onOpenSchedule,
  onOpenBankConfig,
}) => {
  const [shuffleByKey, setShuffleByKey] = useState<Record<string, number>>({});

  const statusMeta = REPORT_STATUS_META[report.status];
  const isPaid = report.status === 'PAID';
  const isPendingVerify = report.status === 'PENDING_VERIFY';
  const isFinancialLocked = isPendingVerify || isPaid;
  const isTutor = report.classType === 'TUTOR';
  const sessionFee = report.sessionFee ?? DEFAULT_SESSION_FEE;
  const sessions = useMemo(
    () => report.homeworkSessions ?? [],
    [report.homeworkSessions]
  );

  const algebraShuffleKey = `${report.month}::algebra`;
  const geometryShuffleKey = `${report.month}::geometry`;
  const algebraNonce = shuffleByKey[algebraShuffleKey] ?? 0;
  const geometryNonce = shuffleByKey[geometryShuffleKey] ?? 0;

  const algebraSuggestions = useMemo(
    () =>
      getMonthlySuggestions(
        ALGEBRA_SUGGESTION_POOL,
        report.month,
        'algebra',
        algebraNonce,
        5,
        report.algebraTags
      ),
    [report.month, algebraNonce, report.algebraTags]
  );

  const geometrySuggestions = useMemo(
    () =>
      getMonthlySuggestions(
        GEOMETRY_SUGGESTION_POOL,
        report.month,
        'geometry',
        geometryNonce,
        5,
        report.geometryTags
      ),
    [report.month, geometryNonce, report.geometryTags]
  );

  const handleShuffleSuggestions = (key: string) => {
    setShuffleByKey(prev => ({
      ...prev,
      [key]: (prev[key] ?? 0) + 1,
    }));
  };

  const groupedHomework = useMemo(
    () => groupSessionsByHomework(sessions),
    [sessions]
  );

  const syncedSessionsCount = useMemo(
    () => countAttendedSessions(sessions),
    [sessions]
  );

  const updateField = <K extends keyof MonthlyReport>(
    key: K,
    value: MonthlyReport[K]
  ) => {
    onChange({
      ...report,
      [key]: value,
    });
  };

  const handleSessionFeeChange = (value: number | null) => {
    if (isFinancialLocked) return;
    const nextFee = Math.max(0, Math.round(value ?? 0));
    const count =
      sessions.length > 0 ? syncedSessionsCount : report.sessionsCount;
    onChange({
      ...report,
      sessionFee: nextFee,
      sessionsCount: count,
      tuitionAmount: count * nextFee,
    });
  };

  const handleResetTransferNote = () => {
    if (isFinancialLocked) return;
    updateField(
      'transferNote',
      buildTransferNote(report.month, report.studentName, report.paymentCode)
    );
  };

  return (
    <AppCard>
      <div className="report-editor-form">
        <div className="report-editor-form__header">
          <span className="text-base font-semibold text-slate-900">
            Soạn báo cáo học sinh
          </span>
          <AppTag color={statusMeta.tagColor} shape="round">
            {statusMeta.label}
          </AppTag>
        </div>

        <div className="report-editor-form__info-card">
          <div className="report-editor-form__student-line">
            <span>
              Học sinh: <strong>{report.studentName}</strong>
            </span>
            {!isTutor && report.studentCode && (
              <AppTag size="small">Mã HS: {report.studentCode}</AppTag>
            )}
            <AppTag size="small" color="geekblue">
              {report.className}
            </AppTag>
          </div>

          <div className="report-editor-form__grid-2">
            <div className="report-editor-form__field">
              <label className="report-editor-form__label">Tên phụ huynh</label>
              <Input
                value={report.parentName}
                onChange={event =>
                  updateField('parentName', event.target.value)
                }
                placeholder="Nhập họ tên phụ huynh"
              />
            </div>

            <div className="report-editor-form__field">
              <label className="report-editor-form__label">
                Số điện thoại phụ huynh
              </label>
              <Input
                value={report.parentPhone}
                onChange={event =>
                  updateField('parentPhone', event.target.value)
                }
                placeholder="Ví dụ: 0912 345 678"
              />
            </div>
          </div>

          <div className="report-editor-form__field">
            <label className="report-editor-form__label">
              Giáo viên phụ trách
            </label>
            <Input
              value={report.teacherName}
              onChange={event => updateField('teacherName', event.target.value)}
              placeholder="Nhập tên giáo viên"
            />
          </div>
        </div>

        <div className="report-editor-form__section">
          <h3 className="report-editor-form__section-title">
            Nhận xét tình hình học tập
          </h3>

          <TagPicker
            title="1) Phần Đại số"
            placeholder="Nhập nhận xét phần Đại số của học sinh..."
            suggestions={algebraSuggestions}
            selectedTagIds={report.algebraTags}
            value={report.algebraComment}
            onShuffle={() => handleShuffleSuggestions(algebraShuffleKey)}
            onChange={(nextValue, nextTagIds) =>
              onChange({
                ...report,
                algebraComment: nextValue,
                algebraTags: nextTagIds,
              })
            }
          />

          <TagPicker
            title="2) Phần Hình học"
            placeholder="Nhập nhận xét phần Hình học của học sinh..."
            suggestions={geometrySuggestions}
            selectedTagIds={report.geometryTags}
            value={report.geometryComment}
            onShuffle={() => handleShuffleSuggestions(geometryShuffleKey)}
            onChange={(nextValue, nextTagIds) =>
              onChange({
                ...report,
                geometryComment: nextValue,
                geometryTags: nextTagIds,
              })
            }
          />

          <div className="report-editor-form__field">
            <div className="report-editor-form__label-row">
              <span className="report-editor-form__label font-semibold text-slate-900">
                3) Bài tập về nhà theo từng buổi
              </span>
              <span className="text-xs text-slate-500">
                Tự động đồng bộ từ Công việc &amp; Lịch → Lịch trình
              </span>
            </div>

            <div className="report-editor-form__hw-groups">
              {HW_GROUP_ORDER.map(status => {
                const meta = HOMEWORK_STATUS_META[status];
                const items = groupedHomework[status];
                return (
                  <div
                    key={status}
                    className="report-editor-form__hw-group"
                    style={{
                      backgroundColor: meta.badgeBg,
                      borderColor: meta.badgeBorder,
                    }}
                  >
                    <span
                      className="report-editor-form__hw-group-title"
                      style={{ color: meta.badgeText }}
                    >
                      {meta.groupLabel} ({items.length} buổi):
                    </span>
                    <span className="report-editor-form__hw-group-dates">
                      {items.length > 0
                        ? items.map(formatSessionItemText).join(', ')
                        : '—'}
                    </span>
                  </div>
                );
              })}
            </div>

            <Input.TextArea
              value={report.homeworkNote}
              onChange={event =>
                updateField('homeworkNote', event.target.value)
              }
              placeholder="Ghi chú thêm về BTVN (không bắt buộc)..."
              autoSize={{ minRows: 2, maxRows: 3 }}
              maxLength={300}
            />
          </div>
        </div>

        <div className="report-editor-form__section">
          <h3 className="report-editor-form__section-title">
            Thông tin học phí &amp; QR chuyển khoản (VietQR)
          </h3>

          <SessionCal
            month={report.month}
            sessions={sessions}
            locked
            onOpenSchedule={onOpenSchedule}
          />

          {isFinancialLocked && (
            <Alert
              type={isPaid ? 'success' : 'warning'}
              showIcon
              icon={<LockOutlined />}
              title={
                isPaid
                  ? 'Phiếu đã thanh toán — Thông tin học phí và nội dung chuyển khoản đã được khóa.'
                  : 'Phụ huynh đang báo đã chuyển khoản — Thông tin học phí tạm khóa cho đến khi hoàn tất đối soát.'
              }
            />
          )}

          <div className="report-editor-form__grid-3">
            <div className="report-editor-form__field">
              <label className="report-editor-form__label">
                Số buổi học (từ lịch)
              </label>
              <div className="report-editor-form__readonly-stat">
                <strong>{report.sessionsCount} buổi</strong>
                <span>Đã đồng bộ</span>
              </div>
            </div>

            <div className="report-editor-form__field">
              <label className="report-editor-form__label">
                Đơn giá / buổi (VNĐ)
              </label>
              <InputNumber
                className="w-full"
                min={0}
                step={10000}
                disabled={isFinancialLocked}
                value={sessionFee}
                onChange={handleSessionFeeChange}
                formatter={value =>
                  `${value ?? ''}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
                }
                parser={value => Number((value ?? '').replace(/\./g, ''))}
              />
            </div>

            <div className="report-editor-form__field">
              <label className="report-editor-form__label">
                Học phí tháng (VNĐ)
              </label>
              <InputNumber
                className="w-full"
                min={0}
                step={50000}
                disabled={isFinancialLocked}
                value={report.tuitionAmount}
                onChange={value =>
                  updateField('tuitionAmount', Math.max(0, value ?? 0))
                }
                formatter={value =>
                  `${value ?? ''}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
                }
                parser={value => Number((value ?? '').replace(/\./g, ''))}
              />
            </div>
          </div>

          <div className="report-editor-form__bank-readonly">
            <div className="report-editor-form__bank-readonly-info">
              <div className="report-editor-form__bank-readonly-head">
                <LockOutlined />
                <span>Tài khoản nhận học phí đã xác thực</span>
              </div>
              <div className="report-editor-form__bank-readonly-grid">
                <div>
                  <span className="report-editor-form__bank-readonly-label">
                    Ngân hàng:
                  </span>
                  <strong>
                    {report.bankAccount.bankShortName || 'Chưa cấu hình'}
                  </strong>
                </div>
                <div>
                  <span className="report-editor-form__bank-readonly-label">
                    STK:
                  </span>
                  <strong>{report.bankAccount.accountNumber || '—'}</strong>
                </div>
                <div className="report-editor-form__bank-readonly-full">
                  <span className="report-editor-form__bank-readonly-label">
                    Chủ TK:
                  </span>
                  <strong>{report.bankAccount.accountName || '—'}</strong>
                </div>
              </div>
            </div>

            {onOpenBankConfig && (
              <AppButton
                size="small"
                icon={<BankOutlined />}
                onClick={onOpenBankConfig}
              >
                Đổi tài khoản nhận tiền
              </AppButton>
            )}
          </div>

          <div className="report-editor-form__field">
            <div className="report-editor-form__label-row">
              <div className="flex flex-wrap items-center gap-2">
                <label className="report-editor-form__label">
                  Nội dung chuyển khoản tự động
                </label>
                {report.paymentCode && (
                  <AppTag size="small" color="geekblue">
                    Mã đối soát: {report.paymentCode}
                  </AppTag>
                )}
              </div>
              <AppButton
                type="link"
                size="small"
                disabled={isFinancialLocked}
                icon={<ReloadOutlined />}
                onClick={handleResetTransferNote}
              >
                Tạo mẫu tự động
              </AppButton>
            </div>
            <Input
              disabled={isFinancialLocked}
              value={report.transferNote}
              onChange={event =>
                updateField('transferNote', event.target.value.slice(0, 50))
              }
              maxLength={50}
              showCount
              placeholder="Ví dụ: HOCPHI T12 NGUYEN VAN AN"
            />
          </div>
        </div>

        <div className="report-editor-form__actions">
          <AppButton
            icon={<SaveOutlined />}
            loading={saving}
            onClick={onSaveDraft}
          >
            {report.status === 'DRAFT' ? 'Lưu nháp' : 'Lưu cập nhật'}
          </AppButton>

          <AppButton
            type="primary"
            icon={<SendOutlined />}
            loading={sending}
            onClick={onSend}
          >
            {isPaid || isPendingVerify ? 'Cập nhật phiếu' : 'Gửi cho phụ huynh'}
          </AppButton>
        </div>
      </div>
    </AppCard>
  );
};

export default ReportEditor;
