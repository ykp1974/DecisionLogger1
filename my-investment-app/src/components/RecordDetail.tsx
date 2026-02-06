import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useInvestmentRecords from '../hooks/useInvestmentRecords';
import { InvestmentRecord } from '../types';

const RecordDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { records } = useInvestmentRecords();

  const [currentRecord, setCurrentRecord] = useState<InvestmentRecord | undefined>(undefined);
  const [comparisonRecordId, setComparisonRecordId] = useState<string>('');
  const [profitOrLoss, setProfitOrLoss] = useState<number | null>(null);

  useEffect(() => {
    const foundRecord = records.find(r => r.id === id);
    if (!foundRecord) {
      // If record not found, redirect to records list
      navigate('/records');
      return;
    }
    setCurrentRecord(foundRecord);
    setComparisonRecordId(''); // Reset comparison on record change
    setProfitOrLoss(null);    // Reset profit/loss on record change
  }, [id, records, navigate]);

  const handleComparisonRecordChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setComparisonRecordId(e.target.value);
    setProfitOrLoss(null); // Reset profit/loss when selection changes
  };

  const calculateProfitLoss = () => {
    if (!currentRecord || !comparisonRecordId) {
      setProfitOrLoss(null);
      return;
    }

    const compRecord = records.find(r => r.id === comparisonRecordId);

    if (!compRecord || compRecord.stockName !== currentRecord.stockName) {
      alert("同じ銘柄で有効な比較対象記録を選択してください。");
      setProfitOrLoss(null);
      return;
    }

    let calculatedPL: number = 0;

    if (currentRecord.type === 'BUY' && compRecord.type === 'SELL') {
      // Assuming current is BUY, comparison is SELL
      const totalBuyCost = currentRecord.quantity * currentRecord.price;
      const totalSellProceeds = compRecord.quantity * compRecord.price;
      const effectiveQuantity = Math.min(currentRecord.quantity, compRecord.quantity);
      calculatedPL = (compRecord.price - currentRecord.price) * effectiveQuantity;
    } else if (currentRecord.type === 'SELL' && compRecord.type === 'BUY') {
      // Assuming current is SELL, comparison is BUY
      const totalSellProceeds = currentRecord.quantity * currentRecord.price;
      const totalBuyCost = compRecord.quantity * compRecord.price;
      const effectiveQuantity = Math.min(currentRecord.quantity, compRecord.quantity);
      calculatedPL = (currentRecord.price - compRecord.price) * effectiveQuantity;
    } else {
      alert("2つの買い注文または2つの売り注文では損益を計算できません。");
      setProfitOrLoss(null);
      return;
    }

    setProfitOrLoss(calculatedPL);
  };

  if (!currentRecord) {
    return <div>記録の詳細を読み込み中...</div>;
  }

  const availableComparisonRecords = records.filter(r =>
    r.id !== currentRecord.id &&
    r.stockName === currentRecord.stockName &&
    r.type !== currentRecord.type
  );

  return (
    <div>
      <h2>記録詳細</h2>
      <h3>{currentRecord.stockName} - ({currentRecord.type})</h3>
      <p><strong>日付:</strong> {currentRecord.date}</p>
      <p><strong>数量:</strong> {currentRecord.quantity}</p>
      <p><strong>価格:</strong> {currentRecord.price}</p>
      <p><strong>理由:</strong> {currentRecord.reason}</p>

      <h3>損益比較</h3>
      {availableComparisonRecords.length > 0 ? (
        <div>
          <label htmlFor="comparisonRecord">比較する記録を選択:</label>
          <select
            id="comparisonRecord"
            value={comparisonRecordId}
            onChange={handleComparisonRecordChange}
          >
            <option value="">-- 選択してください --</option>
            {availableComparisonRecords.map(r => (
              <option key={r.id} value={r.id}>
                {(r.type === 'BUY' ? '購入' : '売却')} {r.date} @ {r.price} ({r.quantity}株)
              </option>
            ))}
          </select>
          <button onClick={calculateProfitLoss} disabled={!comparisonRecordId}>
            損益計算
          </button>

          {profitOrLoss !== null && (
            <p>
              <strong>損益:</strong>{' '}
              <span style={{ color: profitOrLoss >= 0 ? 'green' : 'red' }}>
                {profitOrLoss.toFixed(2)}
              </span>
            </p>
          )}
        </div>
      ) : (
        <p>{currentRecord.stockName}に比較可能な記録はありません。</p>
      )}

      <button onClick={() => navigate('/records')}>記録一覧に戻る</button>
    </div>
  );
};

export default RecordDetail;
