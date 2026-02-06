import { useState, useEffect } from 'react';
import { InvestmentRecord } from '../types';

const LOCAL_STORAGE_KEY = 'investmentRecords';

const useInvestmentRecords = () => {
  const [records, setRecords] = useState<InvestmentRecord[]>(() => {
    try {
      const storedRecords = localStorage.getItem(LOCAL_STORAGE_KEY);
      return storedRecords ? JSON.parse(storedRecords) : [];
    } catch (error) {
      console.error("Failed to parse stored records from LocalStorage", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      console.error("Failed to save records to LocalStorage", error);
    }
  }, [records]);

  const addRecord = (newRecord: Omit<InvestmentRecord, 'id'>) => {
    const recordWithId: InvestmentRecord = {
      ...newRecord,
      id: crypto.randomUUID(), // Generate a unique ID
    };
    setRecords((prevRecords) => [...prevRecords, recordWithId]);
  };

  const updateRecord = (updatedRecord: InvestmentRecord) => {
    setRecords((prevRecords) =>
      prevRecords.map((record) =>
        record.id === updatedRecord.id ? updatedRecord : record
      )
    );
  };

  const deleteRecord = (id: string) => {
    setRecords((prevRecords) => prevRecords.filter((record) => record.id !== id));
  };

  return { records, addRecord, updateRecord, deleteRecord };
};

export default useInvestmentRecords;
