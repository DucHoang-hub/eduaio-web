import { CopyOutlined } from '@ant-design/icons';
import { Alert, Button, Input, InputNumber, Modal, Segmented } from 'antd';
import { type FC, useState } from 'react';

import { PAYMENT_METHOD_META } from '../constants/mr.const';
import { createMarkPaidSchema } from '../schemas/mr.schemas';
import type {
  MarkMonthlyReportPaidRequest,
  MonthlyReport,
  PaymentMethod,
} from '../types/mr.types';
import { formatMonthLabel, formatVnd } from '../utils/qr.utils';

export type PayModalProps = {
  open: boolean;
  report: MonthlyReport | null;
  title?: string;
  confirmText?: string;
  saving?: boolean;
  onCancel: () => void;
  onConfirm: (payload: MarkMonthlyReportPaidRequest) => Promise<void> | void;
};

const PayModal: FC<PayModalProps> = ({
  open,
  report,
  title = 'Đối chiếu & Xác nhận đã đóng học phí',
  confirmText = 'Xác nhận đã đóng',
  saving = false,
  onCancel,
  onConfirm,
}) => {
  const expectedAmount = report?.tuitionAmount ?? 0;

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('TRANSFER');
  const [paidAmount, setPaidAmount] = useState<number>(expectedAmount);
  const [transactionRef, setTransactionRef] = useState<string>('');
  const [paymentNote, setPaymentNote] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const amountMismatch =
    expectedAmount > 0 && paidAmount > 0 && paidAmount !== expectedAmount;

  const handlePasteTransferNote = () => {
    if (!report?.transferNote) return;
    setTransactionRef(report.transferNote);
    setErrorMsg('');
  };

  const handleSubmit = async () => {
    if (!report || saving) return;

    try {
      const schema = createMarkPaidSchema(expectedAmount);
      await schema.validate(
        {
          paymentMethod,
          paidAmount,
          transactionRef,
          paymentNote,
        },
        { abortEarly: true }
      );
      setErrorMsg('');

      await onConfirm({
        id: report.id,
        paidAmount: Math.round(paidAmount),
        paymentMethod,
        transactionRef: transactionRef.trim() || undefined,
        paymentNote: paymentNote.trim() || undefined,
        paidAt: new Date().toISOString(),
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Vui lòng kiểm tra lại thông tin đối soát thanh toán';
      setErrorMsg(message);
    }
  };

  return (
    <Modal
      open={open && Boolean(report)}
      title={title}
      okText={confirmText}
      cancelText="Hủy"
      confirmLoading={saving}
      onCancel={saving ? undefined : onCancel}
      onOk={handleSubmit}
      destroyOnHidden
      width={520}
    >
      {report && (
        <div className="pay-modal">
          <div className="pay-modal__summary">
            <div className="pay-modal__summary-head">
              <strong>{report.studentName}</strong>
              <span className="pay-modal__summary-meta">
                {report.className} • Tháng {formatMonthLabel(report.month)}
              </span>
            </div>

            <div className="pay-modal__summary-grid">
              <div>
                <span className="pay-modal__summary-label">
                  Học phí dự kiến:
                </span>
                <strong className="pay-modal__summary-amount">
                  {formatVnd(expectedAmount)}
                </strong>
              </div>
              <div>
                <span className="pay-modal__summary-label">Số buổi:</span>
                <strong>{report.sessionsCount} buổi</strong>
              </div>
              <div>
                <span className="pay-modal__summary-label">
                  Ngân hàng / STK:
                </span>
                <span>
                  {report.bankAccount.bankShortName || '—'} •{' '}
                  {report.bankAccount.accountNumber || '—'}
                </span>
              </div>
              <div>
                <span className="pay-modal__summary-label">Nội dung CK:</span>
                <span className="pay-modal__summary-ref">
                  {report.transferNote || '—'}
                </span>
              </div>
            </div>
          </div>

          <div className="pay-modal__field">
            <label className="pay-modal__label">Phương thức thanh toán</label>
            <Segmented<PaymentMethod>
              block
              value={paymentMethod}
              onChange={value => {
                setPaymentMethod(value);
                setErrorMsg('');
              }}
              options={[
                {
                  value: 'TRANSFER',
                  label: PAYMENT_METHOD_META.TRANSFER.label,
                },
                {
                  value: 'CASH',
                  label: PAYMENT_METHOD_META.CASH.label,
                },
              ]}
            />
          </div>

          <div className="pay-modal__field">
            <label className="pay-modal__label">Số tiền thực nhận (VNĐ)</label>
            <InputNumber
              className="w-full"
              min={0}
              step={10000}
              value={paidAmount}
              onChange={value => {
                setPaidAmount(Math.max(0, Math.round(value ?? 0)));
                setErrorMsg('');
              }}
              formatter={value =>
                `${value ?? ''}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
              }
              parser={value => Number((value ?? '').replace(/\./g, ''))}
            />
          </div>

          {amountMismatch && (
            <Alert
              type="warning"
              showIcon
              title={`Số tiền thực nhận (${formatVnd(paidAmount)}) khác học phí dự kiến (${formatVnd(expectedAmount)}). Vui lòng nhập ghi chú lý do chênh lệch.`}
            />
          )}

          <div className="pay-modal__field">
            <div className="pay-modal__label-row">
              <label className="pay-modal__label">
                Mã giao dịch {paymentMethod === 'TRANSFER' ? '*' : '(tuỳ chọn)'}
              </label>
              {report.transferNote && (
                <Button
                  type="link"
                  size="small"
                  icon={<CopyOutlined />}
                  onClick={handlePasteTransferNote}
                >
                  Dán nội dung CK
                </Button>
              )}
            </div>
            <Input
              value={transactionRef}
              onChange={event => {
                setTransactionRef(event.target.value.slice(0, 100));
                setErrorMsg('');
              }}
              placeholder="VD: FT27002123456 hoặc xác nhận mã CK"
              maxLength={100}
            />
          </div>

          <div className="pay-modal__field">
            <label className="pay-modal__label">
              Ghi chú thanh toán {amountMismatch ? '*' : '(tuỳ chọn)'}
            </label>
            <Input.TextArea
              value={paymentNote}
              onChange={event => {
                setPaymentNote(event.target.value);
                setErrorMsg('');
              }}
              placeholder={
                amountMismatch
                  ? 'Bắt buộc nhập lý do chênh lệch số tiền...'
                  : 'Ghi chú đối soát (không bắt buộc)...'
              }
              autoSize={{ minRows: 2, maxRows: 4 }}
              maxLength={500}
            />
          </div>

          {errorMsg && <Alert type="error" showIcon title={errorMsg} />}
        </div>
      )}
    </Modal>
  );
};

export default PayModal;
