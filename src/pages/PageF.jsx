import React, { useState } from 'react';
import { User, Cake, MapPin, GitBranch, XCircle, Send } from 'lucide-react';

// รายการจังหวัดและเพศในภาษาไทย
const provinces = ["กรุงเทพฯ", "เชียงใหม่", "เชียงราย", "ภูเก็ต", "นครพนม"];
const genders = ["ชาย", "หญิง", "LGBTQ+"];

// ค่าเริ่มต้นสำหรับข้อมูลที่แสดง
const initialDisplayData = {
  name: '-',
  age: '-',
  gender: '-',
  province: '-',
};

// ค่าเริ่มต้นสำหรับฟอร์ม
const initialFormState = {
  name: '',
  age: '',
  gender: '',
  province: provinces[0] || '', // ตั้งค่าเริ่มต้นเป็นจังหวัดแรก
};

/**
 * PageF Component: ฟอร์มรับข้อมูลผู้ใช้และแสดงผล
 */
function App() {
  const [formData, setFormData] = useState(initialFormState);
  const [displayData, setDisplayData] = useState(initialDisplayData);
  const [error, setError] = useState('');

  // จัดการการเปลี่ยนแปลงของอินพุต (ชื่อ, อายุ, จังหวัด)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // ล้างข้อผิดพลาดเมื่อเริ่มป้อนข้อมูล
    setError('');
  };

  // จัดการการเปลี่ยนแปลงของ Radio Button (เพศ)
  const handleGenderChange = (value) => {
    setFormData(prev => ({ ...prev, gender: value }));
    setError('');
  };

  // ตรวจสอบความถูกต้องของข้อมูล
  const validateForm = () => {
    if (!formData.name.trim()) {
      return "กรุณาป้อนชื่อ-สกุล";
    }
    if (!formData.age || isNaN(parseInt(formData.age)) || parseInt(formData.age) <= 0) {
      return "กรุณาป้อนอายุที่ถูกต้อง";
    }
    if (!formData.gender) {
      return "กรุณาเลือกเพศ";
    }
    return ''; // ไม่มีข้อผิดพลาด
  };

  // จัดการเมื่อกดปุ่ม "แสดงข้อมูล"
  const handleShowData = () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    // อัปเดตข้อมูลที่แสดง
    setDisplayData({
      name: formData.name,
      age: formData.age,
      gender: formData.gender,
      province: formData.province,
    });
    setError(''); // ล้างข้อผิดพลาด
  };

  // จัดการเมื่อกดปุ่ม "ล้างข้อมูล"
  const handleClearData = () => {
    setFormData(initialFormState);
    setDisplayData(initialDisplayData);
    setError('');
  };

  // Component สำหรับ Field Input ทั่วไป
  const InputField = ({ label, name, type = 'text', icon: Icon }) => (
    <div className="mb-4">
      {/* แก้ไข: ลบ 'block' ออก เพราะ 'flex' ก็กำหนด display เป็น block-level อยู่แล้ว */}
      <label htmlFor={name} className="text-sm font-medium text-gray-700 mb-1 flex items-center">
        <Icon className="w-4 h-4 mr-2 text-indigo-500" />
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={formData[name]}
        onChange={handleInputChange}
        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
        placeholder={`ป้อน${label}`}
        min={type === 'number' ? 1 : undefined}
      />
    </div>
  );

  // Component สำหรับ Radio Group (เพศ)
  const GenderSelection = () => (
    <div className="mb-4">
      {/* แก้ไข: ลบ 'block' ออก เพราะ 'flex' ก็กำหนด display เป็น block-level อยู่แล้ว */}
      <label className="text-sm font-medium text-gray-700 mb-1 flex items-center">
        <GitBranch className="w-4 h-4 mr-2 text-indigo-500" />
        เพศ
      </label>
      <div className="flex flex-wrap gap-4 mt-2">
        {genders.map((g) => (
          <label key={g} className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="gender"
              value={g}
              checked={formData.gender === g}
              onChange={() => handleGenderChange(g)}
              className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
            />
            <span className="ml-2 text-sm text-gray-700">{g}</span>
          </label>
        ))}
      </div>
    </div>
  );

  // Component สำหรับ Select Dropdown (จังหวัด)
  const ProvinceSelection = () => (
    <div className="mb-6">
      {/* แก้ไข: ลบ 'block' ออก เพราะ 'flex' ก็กำหนด display เป็น block-level อยู่แล้ว */}
      <label htmlFor="province" className="text-sm font-medium text-gray-700 mb-1 flex items-center">
        <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
        จังหวัด
      </label>
      <select
        id="province"
        name="province"
        value={formData.province}
        onChange={handleInputChange}
        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md shadow-sm transition duration-150 ease-in-out"
      >
        {provinces.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 flex items-center justify-center font-inter">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* ส่วนที่ 1: ฟอร์มรับข้อมูล (Input) */}
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl border-t-4 border-indigo-600">
          <h2 className="text-3xl font-bold text-indigo-700 mb-6 border-b pb-2">
            บันทึกข้อมูลส่วนตัว
          </h2>
          
          {error && (
            <div className="flex items-center p-3 mb-4 text-sm text-red-800 bg-red-100 rounded-lg" role="alert">
              <XCircle className="w-5 h-5 mr-2" />
              <div>{error}</div>
            </div>
          )}

          <form onSubmit={(e) => e.preventDefault()}>
            <InputField label="ชื่อ-สกุล" name="name" icon={User} />
            <InputField label="อายุ" name="age" type="number" icon={Cake} />
            <GenderSelection />
            <ProvinceSelection />

            {/* ปุ่มดำเนินการ */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button
                type="button"
                onClick={handleShowData}
                className="flex-1 flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send className="w-5 h-5 mr-2" />
                แสดงข้อมูล
              </button>
              <button
                type="button"
                onClick={handleClearData}
                className="flex-1 flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-lg shadow-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <XCircle className="w-5 h-5 mr-2" />
                ล้างข้อมูล
              </button>
            </div>
          </form>
        </div>

        {/* ส่วนที่ 2: การแสดงผลข้อมูล (Output) */}
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl border-t-4 border-emerald-600 h-full">
          <h2 className="text-3xl font-bold text-emerald-700 mb-6 border-b pb-2">
            ข้อมูลที่บันทึก
          </h2>
          <div className="space-y-4">
            {/* Field แสดงผลแต่ละรายการ */}
            {Object.entries({
              'ชื่อ-สกุล': displayData.name,
              'อายุ': displayData.age,
              'เพศ': displayData.gender,
              'จังหวัด': displayData.province,
            }).map(([label, value]) => (
              <div key={label} className="flex flex-col sm:flex-row sm:items-center py-2 border-b last:border-b-0">
                <span className="font-semibold text-gray-600 w-32 shrink-0">{label}:</span>
                <span className={`mt-1 sm:mt-0 text-lg ${value === '-' ? 'text-gray-400 italic' : 'text-gray-800 font-medium'}`}>
                  {value}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-emerald-50 rounded-lg text-emerald-800 border border-emerald-200">
            <p className="text-sm font-medium">
              *ข้อมูลจะอัปเดตหลังจากกดปุ่ม "แสดงข้อมูล" เท่านั้น
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
