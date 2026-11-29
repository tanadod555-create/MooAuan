import React from 'react';
import { Wallet, Dumbbell } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getUserAvatar } from '../utils/mascotLevels';

export const PortalHubView: React.FC = () => {
  const {
    setActiveWorld,
    activeProfileKey,
    setActiveProfileKey,
    isSpecialPair,
    transactions,
    foodLogs,
  } = useApp();

  const isMaxnum = activeProfileKey === 'primary';

  const todayStr = new Date().toISOString().split('T')[0];
  const todayTransactions = transactions.filter((t) => t.date === todayStr);
  const todayExpenses = todayTransactions
    .filter((t) => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + t.amount, 0);

  const todayFood = foodLogs.filter((f) => f.date === todayStr);
  const todayKcal = todayFood.reduce((sum, f) => sum + f.kcal, 0);

  return (
    <div className="min-h-[80vh] px-4 py-8 max-w-3xl mx-auto flex flex-col justify-center items-center animate-fadeIn">
      {/* Persona Switcher */}
      {isSpecialPair && (
        <div className="inline-flex items-center p-1 bg-[#efe9df] rounded-xl border border-[#1f1b16]/10 mb-6">
          <button
            type="button"
            onClick={() => setActiveProfileKey('primary')}
            className={`h-8 px-3.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer ${
              isMaxnum
                ? 'bg-[#fdfbf7] text-[#1f1b16] shadow-[0_1px_2px_rgba(31,27,22,0.06)] border border-[#1f1b16]/10'
                : 'text-[#5e554a] hover:text-[#1f1b16]'
            }`}
          >
            <img
              src={getUserAvatar('primary')}
              alt="Maxnum"
              className="w-4 h-4 rounded-full object-cover"
            />
            <span>แม็กนั่ม</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveProfileKey('partner')}
            className={`h-8 px-3.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer ${
              !isMaxnum
                ? 'bg-[#fdfbf7] text-[#1f1b16] shadow-[0_1px_2px_rgba(31,27,22,0.06)] border border-[#1f1b16]/10'
                : 'text-[#5e554a] hover:text-[#1f1b16]'
            }`}
          >
            <img
              src={getUserAvatar('partner')}
              alt="Manow"
              className="w-4 h-4 rounded-full object-cover"
            />
            <span>มะนาว</span>
          </button>
        </div>
      )}

      {/* Calm Header */}
      <div className="text-center mb-8 space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#1f1b16]">
          เลือกโหมดการใช้งานวันนี้
        </h1>
        <p className="text-sm font-normal text-[#5e554a]">
          สลับระหว่างฟิตเนสและการเงินได้ตลอดเวลาจากแถบด้านบน
        </p>
      </div>

      {/* Two Main Modes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
        {/* Mode 1: MooAuan Fit */}
        <button
          type="button"
          onClick={() => setActiveWorld('fit')}
          className="group rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer transition-colors bg-[#fdfbf7] border border-[#1f1b16]/10 hover:border-[#1f1b16]/25 shadow-[0_1px_2px_rgba(31,27,22,0.05)] active:scale-[0.98]"
        >
          <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#1f1b16]/10 bg-[#efe9df] p-1 mb-4">
            <img
              src={getUserAvatar(activeProfileKey)}
              alt="หมูอ้วนฟิต"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          <div className="flex items-center gap-1.5 mb-1">
            <Dumbbell size={16} strokeWidth={1.5} className={isMaxnum ? 'text-[#0284c7]' : 'text-[#db2777]'} />
            <h2 className="text-lg font-semibold text-[#1f1b16]">
              หมูอ้วนฟิต
            </h2>
          </div>
          <p className="text-xs font-normal text-[#5e554a] mb-4">
            เวทเทรนนิ่ง คาร์ดิโอ และนับแคลอรี
          </p>

          <div className="px-3 py-1 rounded-lg bg-[#efe9df] border border-[#1f1b16]/8 text-xs font-medium tabular-nums text-[#1f1b16]">
            วันนี้ {Math.round(todayKcal).toLocaleString()} kcal
          </div>
        </button>

        {/* Mode 2: Setthi MooAuan */}
        <button
          type="button"
          onClick={() => setActiveWorld('setthi')}
          className="group rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer transition-colors bg-[#fdfbf7] border border-[#1f1b16]/10 hover:border-[#1f1b16]/25 shadow-[0_1px_2px_rgba(31,27,22,0.05)] active:scale-[0.98]"
        >
          <div className="w-20 h-20 rounded-xl border border-[#1f1b16]/10 bg-[#fef3c7]/60 flex items-center justify-center mb-4">
            <Wallet size={32} strokeWidth={1.5} className="text-[#b45309]" />
          </div>

          <div className="flex items-center gap-1.5 mb-1">
            <Wallet size={16} strokeWidth={1.5} className="text-[#d97706]" />
            <h2 className="text-lg font-semibold text-[#1f1b16]">
              หมูอ้วนเศรษฐี
            </h2>
          </div>
          <p className="text-xs font-normal text-[#5e554a] mb-4">
            บันทึกรายรับ รายจ่าย และสแกนสลิป
          </p>

          <div className="px-3 py-1 rounded-lg bg-[#efe9df] border border-[#1f1b16]/8 text-xs font-medium tabular-nums text-[#1f1b16]">
            ใช้ไป ฿{todayExpenses.toLocaleString('th-TH', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} วันนี้
          </div>
        </button>
      </div>
    </div>
  );
};
