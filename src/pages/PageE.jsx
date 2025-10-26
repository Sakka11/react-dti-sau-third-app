import React, { useState } from "react";

export default function PageE() {
  const [money, setMoney] = useState('');
  const [person, setPerson] = useState('');
  const [moneyShare, setMoneyShare] = useState('0.00');

  const handlePersonChange = (e) => {
    setPerson(e.target.value);
  };

  const handleCalMoneyShareClick = () => {
    if (money === '' || person === '') {
      alert("ตรวจสอบการป้อนเงิน และป้อนคน !!!");
      return;
    }

    if (person === '0') {
      alert("ตรวจสอบการป้อนคนต้องไม่เป็น 0 !!!");
      return;
    }

    // คำนวณ
    let result = parseFloat(money) / parseInt(person);
    setMoneyShare(result.toLocaleString('th-TH', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }));
  };

  const handleClearStateClick = () => {
    setMoney('');
    setPerson('');
    setMoneyShare('0.00');
  };

  return (
    <div className="w-8/12 mx-auto border rounded border-gray-500 p-5 mt-20 shadow-xl flex-col">
      <h1 className="mx-auto text-2xl font-bold mb-5 text-blue-600">
        Money Share
      </h1>

      <label>ป้อนเงิน</label>
      <input
        type="number"
        value={money}
        onChange={(e) => setMoney(e.currentTarget.value)}
        className="border rounded p-2"
      />

      <label className="mt-5">ป้อนคน</label>
      <input
        type="number"
        value={person}
        onChange={handlePersonChange}
        className="border rounded p-2"
      />

      <button
        onClick={handleCalMoneyShareClick}
        className="p-2 bg-green-500 mt-5 rounded text-white"
      >
        คำนวณ
      </button>

      <button
        onClick={handleClearStateClick}
        className="p-2 bg-red-500 mt-2 rounded text-white"
      >
        ยกเลิก
      </button>

      <h1 className="mx-auto text-5xl font-bold mt-5 text-red-600">
        {moneyShare}
      </h1>
    </div>
  );
}
