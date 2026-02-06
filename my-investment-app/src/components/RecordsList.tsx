import React from 'react';
import { Link } from 'react-router-dom';
import useInvestmentRecords from '../hooks/useInvestmentRecords';

const RecordsList: React.FC = () => {
  const { records, deleteRecord } = useInvestmentRecords();

  const handleDelete = (id: string) => {
    if (window.confirm('この記録を削除してもよろしいですか？')) {
      deleteRecord(id);
    }
  };

  return (
    <div>
      <h2>投資記録一覧</h2>
      <Link to="/records/new">新規記録を追加</Link>

      {records.length === 0 ? (
        <p>まだ記録がありません。新しい記録を追加してください！</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>銘柄名</th>
              <th>種別</th>
              <th>日付</th>
              <th>数量</th>
              <th>価格</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id}>
                <td>{record.stockName}</td>
                <td>{record.type}</td>
                <td>{record.date}</td>
                <td>{record.quantity}</td>
                <td>{record.price}</td>
                <td>
                  <Link to={`/records/${record.id}`}>詳細を見る</Link>
                  {' | '}
                  <button onClick={() => handleDelete(record.id)}>削除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RecordsList;
