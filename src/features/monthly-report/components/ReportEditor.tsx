import { ReloadOutlined, SaveOutlined, SendOutlined } from '@ant-design/icons';
import { Input, InputNumber, Select } from 'antd';
import { type FC, useMemo } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppTag from '@/components/AppTag/AppTag';

import {
  ALGEBRA_SUGGESTIONS,
  DEFAULT_SESSION_FEE,
  GEOMETRY_SUGGESTIONS,
  HOMEWORK_STATUS_META,
  REPORT_STATUS_META,
  VIETQR_BANKS,
} from '../constants/mr.const';
import {
  countAttendedSessions,
  formatSessionItemText,
  groupSessionsByHomework,
} from '../helpers/mr.helpers';
import type {
  AttendanceStatus,
  HomeworkStatus,
  MonthlyReport,
  SessionRecord,
} from '../types/mr.types';
import { buildTransferNote, sanitizeAsciiUpper } from '../utils/qr.utils';
import SessionCal from './SessionCal';
import TagPicker from './TagPicker';

type ReportEditorProps = {
  report: MonthlyReport;
  saving?: boolean;
  sending?: boolean;
  savingSession?: boolean;
  onChange: (nextReport: MonthlyReport) => void;
  onSaveDraft: () => void;
  onSend: () => void;
  onUpsertSession?: (
    date: string,
    att: AttendanceStatus,
    hw: HomeworkStatus,
    note?: string
  ) => Promise<void> | void;
  onDeleteSession?: (session: SessionRecord) => Promise<void> | void;
};

const BANK_SELECT_OPTIONS = VIETQR_BANKS.map(bank => ({
  value: bank.bin,
  label: `${bank.shortName} (${bank.code})`,
  shortName: bank.shortName,
  searchText: `${bank.shortName} ${bank.code} ${bank.name}`.toLowerCase(),
}));

const HW_GROUP_ORDER: HomeworkStatus[] = ['COMPLETE', 'INCOMPLETE', 'NOT_DONE'];

const ReportEditor: FC<ReportEditorProps> = ({
  report,
  saving = false,
  sending = false,
  savingSession = false,
  onChange,
  onSaveDraft,
  onSend,
  onUpsertSession,
  onDeleteSession,
}) => {
  const statusMeta = REPORT_STATUS_META[report.status];
  const isPaid = report.status === 'PAID';
  const isTutor = report.classType === 'TUTOR';
  const sessionFee = report.sessionFee ?? DEFAULT_SESSION_FEE;
  const sessions = useMemo(
    () => report.homeworkSessions ?? [],
    [report.homeworkSessions]
  );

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

  const handleBankChange = (bankBin: string) => {
    const bank = VIETQR_BANKS.find(item => item.bin === bankBin);
    onChange({
      ...report,
      bankAccount: {
        ...report.bankAccount,
        bankBin,
        bankShortName: bank?.shortName ?? report.bankAccount.bankShortName,
      },
    });
  };

  const handleResetTransferNote = () => {
    updateField(
      'transferNote',
      buildTransferNote(report.month, report.studentName)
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
            suggestions={ALGEBRA_SUGGESTIONS}
            selectedTagIds={report.algebraTags}
            value={report.algebraComment}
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
            suggestions={GEOMETRY_SUGGESTIONS}
            selectedTagIds={report.geometryTags}
            value={report.geometryComment}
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
                Tự động đồng bộ từ lịch học bên dưới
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
            interactive
            saving={savingSession}
            onUpsertSession={onUpsertSession}
            onDeleteSession={onDeleteSession}
          />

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

          <div className="report-editor-form__grid-2">
            <div className="report-editor-form__field">
              <label className="report-editor-form__label">
                Ngân hàng nhận tiền
              </label>
              <Select
                showSearch
                optionFilterProp="searchText"
                value={report.bankAccount.bankBin || undefined}
                options={BANK_SELECT_OPTIONS}
                onChange={handleBankChange}
                placeholder="Chọn ngân hàng"
              />
            </div>

            <div className="report-editor-form__field">
              <label className="report-editor-form__label">Số tài khoản</label>
              <Input
                value={report.bankAccount.accountNumber}
                onChange={event =>
                  onChange({
                    ...report,
                    bankAccount: {
                      ...report.bankAccount,
                      accountNumber: event.target.value
                        .replace(/\s+/g, '')
                        .slice(0, 20),
                    },
                  })
                }
                placeholder="Nhập số tài khoản"
              />
            </div>
          </div>

          <div className="report-editor-form__field">
            <label className="report-editor-form__label">
              Tên chủ tài khoản (không dấu)
            </label>
            <Input
              value={report.bankAccount.accountName}
              onChange={event =>
                onChange({
                  ...report,
                  bankAccount: {
                    ...report.bankAccount,
                    accountName: sanitizeAsciiUpper(event.target.value).slice(
                      0,
                      60
                    ),
                  },
                })
              }
              placeholder="Ví dụ: TRAN MINH DUC"
            />
          </div>

          <div className="report-editor-form__field">
            <div className="report-editor-form__label-row">
              <label className="report-editor-form__label">
                Nội dung chuyển khoản tự động
              </label>
              <AppButton
                type="link"
                size="small"
                icon={<ReloadOutlined />}
                onClick={handleResetTransferNote}
              >
                Tạo mẫu tự động
              </AppButton>
            </div>
            <Input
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
            {isPaid ? 'Cập nhật phiếu' : 'Gửi cho phụ huynh'}
          </AppButton>
        </div>
      </div>
    </AppCard>
  );
};

export default ReportEditor;
