import './ReportEditorForm.css';

import { ReloadOutlined, SaveOutlined, SendOutlined } from '@ant-design/icons';
import { Input, InputNumber, Segmented, Select } from 'antd';
import { type FC } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppCard from '@/components/AppCard/AppCard';
import AppTag from '@/components/AppTag/AppTag';

import {
  ALGEBRA_SUGGESTIONS,
  DEFAULT_SESSION_FEE,
  GEOMETRY_SUGGESTIONS,
  HOMEWORK_STATUS_META,
  HOMEWORK_STATUS_OPTIONS,
  REPORT_STATUS_META,
  VIETQR_BANKS,
} from '../../constants/monthlyReport.constants';
import type {
  HomeworkStatus,
  MonthlyReport,
} from '../../types/monthlyReport.types';
import {
  buildTransferNote,
  sanitizeAsciiUpper,
} from '../../utils/vietQr.utils';
import SuggestionTagPicker from '../SuggestionTagPicker/SuggestionTagPicker';

type ReportEditorFormProps = {
  report: MonthlyReport;
  saving?: boolean;
  sending?: boolean;
  onChange: (nextReport: MonthlyReport) => void;
  onSaveDraft: () => void;
  onSend: () => void;
};

const BANK_SELECT_OPTIONS = VIETQR_BANKS.map(bank => ({
  value: bank.bin,
  label: `${bank.shortName} (${bank.code})`,
  shortName: bank.shortName,
  searchText: `${bank.shortName} ${bank.code} ${bank.name}`.toLowerCase(),
}));

const ReportEditorForm: FC<ReportEditorFormProps> = ({
  report,
  saving = false,
  sending = false,
  onChange,
  onSaveDraft,
  onSend,
}) => {
  const statusMeta = REPORT_STATUS_META[report.status];
  const isPaid = report.status === 'PAID';

  const updateField = <K extends keyof MonthlyReport>(
    key: K,
    value: MonthlyReport[K]
  ) => {
    onChange({
      ...report,
      [key]: value,
    });
  };

  const handleHomeworkStatusChange = (nextStatus: HomeworkStatus) => {
    const currentNote = report.homeworkNote.trim();
    const isDefaultNote = HOMEWORK_STATUS_OPTIONS.some(
      opt => opt.defaultNote === currentNote
    );

    const nextNote =
      !currentNote || isDefaultNote
        ? HOMEWORK_STATUS_META[nextStatus].defaultNote
        : report.homeworkNote;

    onChange({
      ...report,
      homeworkStatus: nextStatus,
      homeworkNote: nextNote,
    });
  };

  const handleSessionsChange = (value: number | null) => {
    const nextSessions = Math.max(0, Math.round(value ?? 0));
    const wasAutoCalculated =
      report.tuitionAmount === report.sessionsCount * DEFAULT_SESSION_FEE;

    onChange({
      ...report,
      sessionsCount: nextSessions,
      tuitionAmount: wasAutoCalculated
        ? nextSessions * DEFAULT_SESSION_FEE
        : report.tuitionAmount,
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
            <AppTag size="small">Mã HS: {report.studentCode}</AppTag>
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

          <SuggestionTagPicker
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

          <SuggestionTagPicker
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
            <span className="report-editor-form__label font-semibold text-slate-900">
              3) Bài tập về nhà
            </span>

            <Segmented<HomeworkStatus>
              block
              value={report.homeworkStatus}
              onChange={handleHomeworkStatusChange}
              options={HOMEWORK_STATUS_OPTIONS.map(option => ({
                value: option.value,
                label: (
                  <span className="report-editor-form__hw-label">
                    <span
                      className="report-editor-form__hw-dot"
                      style={{ backgroundColor: option.badgeText }}
                    />
                    {option.label}
                  </span>
                ),
              }))}
            />

            <Input.TextArea
              value={report.homeworkNote}
              onChange={event =>
                updateField('homeworkNote', event.target.value)
              }
              placeholder="Ghi chú thêm về bài tập về nhà (không bắt buộc)..."
              autoSize={{ minRows: 2, maxRows: 3 }}
              maxLength={300}
            />
          </div>
        </div>

        <div className="report-editor-form__section">
          <h3 className="report-editor-form__section-title">
            Thông tin học phí &amp; QR chuyển khoản (VietQR)
          </h3>

          <div className="report-editor-form__grid-2">
            <div className="report-editor-form__field">
              <label className="report-editor-form__label">Số buổi học</label>
              <InputNumber
                className="w-full"
                min={0}
                max={60}
                value={report.sessionsCount}
                onChange={handleSessionsChange}
                suffix="buổi"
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

export default ReportEditorForm;
