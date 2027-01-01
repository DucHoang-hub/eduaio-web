import './BankQrConfigModal.css';

import { Checkbox, Input, Modal, Select } from 'antd';
import { type FC, useState } from 'react';

import { VIETQR_BANKS } from '../../constants/monthlyReport.constants';
import { bankAccountSchema } from '../../schemas/monthlyReport.schemas';
import type { BankAccountInfo } from '../../types/monthlyReport.types';
import { sanitizeAsciiUpper } from '../../utils/vietQr.utils';

type BankQrConfigModalProps = {
  open: boolean;
  initialAccount: BankAccountInfo;
  saving?: boolean;
  onCancel: () => void;
  onSave: (
    account: BankAccountInfo,
    applyToDrafts: boolean
  ) => Promise<void> | void;
};

const BANK_OPTIONS = VIETQR_BANKS.map(bank => ({
  value: bank.bin,
  label: `${bank.shortName} (${bank.code})`,
  searchText: `${bank.shortName} ${bank.code} ${bank.name}`.toLowerCase(),
}));

const BankQrConfigModal: FC<BankQrConfigModalProps> = ({
  open,
  initialAccount,
  saving = false,
  onCancel,
  onSave,
}) => {
  const [account, setAccount] = useState<BankAccountInfo>(initialAccount);
  const [applyToDrafts, setApplyToDrafts] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleBankChange = (bankBin: string) => {
    const bank = VIETQR_BANKS.find(item => item.bin === bankBin);
    setAccount(prev => ({
      ...prev,
      bankBin,
      bankShortName: bank?.shortName ?? prev.bankShortName,
    }));
    setErrorMsg('');
  };

  const handleSubmit = async () => {
    if (saving) return;
    try {
      await bankAccountSchema.validate(account, { abortEarly: true });
      setErrorMsg('');
      await onSave(account, applyToDrafts);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Vui lòng kiểm tra lại thông tin tài khoản';
      setErrorMsg(message);
    }
  };

  return (
    <Modal
      open={open}
      title="Cài đặt tài khoản nhận học phí (VietQR)"
      okText="Lưu cài đặt"
      cancelText="Hủy"
      confirmLoading={saving}
      onCancel={saving ? undefined : onCancel}
      onOk={handleSubmit}
      destroyOnHidden
    >
      <div className="bank-qr-config-modal__form">
        <div className="bank-qr-config-modal__field">
          <label className="bank-qr-config-modal__label">Ngân hàng</label>
          <Select
            showSearch
            optionFilterProp="searchText"
            value={account.bankBin || undefined}
            options={BANK_OPTIONS}
            onChange={handleBankChange}
            placeholder="Chọn ngân hàng nhận tiền"
          />
        </div>

        <div className="bank-qr-config-modal__field">
          <label className="bank-qr-config-modal__label">Số tài khoản</label>
          <Input
            value={account.accountNumber}
            onChange={event => {
              setAccount(prev => ({
                ...prev,
                accountNumber: event.target.value
                  .replace(/\s+/g, '')
                  .slice(0, 20),
              }));
              setErrorMsg('');
            }}
            placeholder="Nhập số tài khoản ngân hàng"
          />
        </div>

        <div className="bank-qr-config-modal__field">
          <label className="bank-qr-config-modal__label">
            Tên chủ tài khoản (viết hoa không dấu)
          </label>
          <Input
            value={account.accountName}
            onChange={event => {
              setAccount(prev => ({
                ...prev,
                accountName: sanitizeAsciiUpper(event.target.value).slice(
                  0,
                  60
                ),
              }));
              setErrorMsg('');
            }}
            placeholder="Ví dụ: NGUYEN VAN A"
          />
        </div>

        <Checkbox
          checked={applyToDrafts}
          onChange={event => setApplyToDrafts(event.target.checked)}
        >
          Áp dụng cho tất cả bản nháp hiện có
        </Checkbox>

        {errorMsg && (
          <div className="text-xs font-medium text-red-600">{errorMsg}</div>
        )}
      </div>
    </Modal>
  );
};

export default BankQrConfigModal;
