import AppHeaderTable from '@/components/AppTable/AppHeaderTable';
import AppTable from '@/components/AppTable/AppTable';

const UpdateHistoryTab = () => {
  const columns = [
    {
      title: 'STT',
      dataIndex: 'key',
      key: 'key',
    },
    {
      title: 'Thời gian',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Người thực hiện',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Nội dung thay đổi',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Giá trị cũ',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Giá trị mới',
      dataIndex: 'address',
      key: 'address',
    },
  ];

  const dataSource = [
    {
      key: '1',
      name: 'Mike',
      age: 32,
      address: '10 Downing Street',
    },
    {
      key: '2',
      name: 'John',
      age: 42,
      address: '10 Downing Street',
    },
  ];

  return (
    <div className="rounded-xl border border-gray-200 p-5">
      <AppTable
        header={
          <AppHeaderTable title="Lịch sử cập nhật" resultSearch="3 bản ghi" />
        }
        columns={columns}
        dataSource={dataSource}
        className="p-0 border-0 shadow-none"
      />
    </div>
  );
};

export default UpdateHistoryTab;
