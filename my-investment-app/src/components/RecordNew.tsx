import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useInvestmentRecords from '../hooks/useInvestmentRecords';

const RecordNew: React.FC = () => {
  const { addRecord } = useInvestmentRecords();
  const navigate = useNavigate();

  const [stockName, setStockName] = useState('');
  const [type, setType] = useState<'BUY' | 'SELL'>('BUY');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [reason, setReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!stockName || quantity <= 0 || price <= 0 || !reason) {
      alert('銘柄名、数量、価格、理由のすべての必須項目を入力し、数量と価格が正の値であることを確認してください。');
      return;
    }

    addRecord({
      stockName,
      type,
      date,
      quantity,
      price,
      reason,
    });

    // Reset form fields
    setStockName('');
    setType('BUY');
    setDate(new Date().toISOString().split('T')[0]);
    setQuantity(0);
    setPrice(0);
    setReason('');

    navigate('/records'); // Redirect to records list after adding
  };

  return (
    <div>
      <h2>新規投資記録</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="stockName">銘柄名:</label>
          <input
            type="text"
            id="stockName"
            value={stockName}
            onChange={(e) => setStockName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="type">種別:</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value as 'BUY' | 'SELL')}>
            <option value="BUY">購入</option>
            <option value="SELL">売却</option>
          </select>
        </div>
        <div>
          <label htmlFor="date">日付:</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="quantity">数量:</label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            min="1"
            required
          />
        </div>
        <div>
          <label htmlFor="price">価格:</label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            step="0.01"
            min="0.01"
            required
          />
        </div>
        <div>
          <label htmlFor="reason">理由:</label>
          <textarea
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit">記録を追加</button>
      </form>
    </div>
  );
};

export default RecordNew;
