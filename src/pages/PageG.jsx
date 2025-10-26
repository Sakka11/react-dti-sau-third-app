import React from "react";
import { Contact, Citrus } from "lucide-react";
import { GoCodeOfConduct, GoCopilot  } from "react-icons/go";
 
export default function PageG() {
  return (
    <div
      className="w-8/12 mx-auto border rounded
                    border-gray-500 p-5 mt-20
                    shadow-xl flex flex-col"
    >
      <label>
        <Contact className="text-red-300 inline mr-3" />
        ป้อนชื่อ-สกุล
      </label>
      <input type="text" className="border rounded p-2 mt-2" />
 
      <label className="mt-5">
        <Citrus className="text-blue-300 inline" /> อายุ
      </label>
      <input type="number" className="border rounded p-2 mt-2" />
 
      <label className="mt-5">
        <GoCodeOfConduct className="text-red-700 inline mr-3" />
        เลือกเพศ
      </label>
      <div>
        <input type="radio" value="ชาย" name="sex"/> ชาย
        <input type="radio" value="หญิง" name="sex" /> หญิง
        <input type="radio" value="LGBTQ+" name="sex"/> LGBTQ+
      </div>
 
      <label className="mt-5">
        <GoCopilot  className="text-green-700 inline mr-3" />
        เลือกจังหวัด
      </label>
      <select name="province" id="province" className="border rounded">
        <option value="">--- กรุณาเลือก ---</option>
        <option value="กรุงเทพมหานคร">กรุงเทพมหานคร</option>
        <option value="สมุทรปราการ">สมุทรปราการ</option>
        <option value="สมุทรสงคราม">สมุทรสงคราม</option>
        <option value="สมุทรสาคร">สมุทรสาคร</option>
      </select>
 
      <button className="bg-green-500 hover:bg-green-700 cursor-pointer
                         text-white font-bold py-2 px-4 rounded mt-5">
        แสดงข้อมูล
      </button>
 
      <h1 className="text-center text-red-600 mt-5 font-bold text-2xl">
        ???
      </h1>
    </div>
  );
}