import React from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Flame, Dumbbell, Wallet } from 'lucide-react';
import { getUserAvatar, calculatePigEvolution } from '../../utils/mascotLevels';

interface HeaderProps {
  onOpenSettings: () => void;
  onOpenProfileModal?: () => void;
  onOpenAiTrainer?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenProfileModal,
}) => {
  const {
    activeProfileKey,
    currentProfile,
    currentAccount,
    isSpecialPair,
    workoutHistory,
    activeWorkout,
    loginWithCredentials,
    activeWorld,
    setActiveWorld,
  } = useApp();

  const isMaxnum = activeProfileKey === 'primary';
  const evolution = calculatePigEvolution(workoutHistory || [], activeWorkout !== null);

  return (
    <header className="sticky top-0 z-40 bg-[#fdfbf7]/95 backdrop-blur-md border-b border-[#1f1b16]/10 px-4 sm:px-6 h-14 flex items-center w-full">
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between gap-3">
        {/* Left: Avatar & Product Name */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="relative flex items-center justify-center p-0.5 rounded-xl border border-[#1f1b16]/10 bg-[#efe9df] transition-colors hover:border-[#1f1b16]/25 active:scale-[0.98] cursor-pointer shrink-0"
            title="จัดการโปรไฟล์หรือสลับบัญชี"
          >
            <div className="w-8 h-8 rounded-[10px] overflow-hidden bg-[#fdfbf7]">
              <img
                src={getUserAvatar(activeProfileKey)}
                alt={currentProfile.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className={`absolute -bottom-1 -right-1 text-[10px] font-medium tabular-nums px-1 rounded text-white ring-2 ring-[#fdfbf7] ${
                isMaxnum ? 'bg-[#0284c7]' : 'bg-[#db2777]'
              }`}
            >
              L{evolution.level}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveWorld('portal')}
            className="text-left cursor-pointer min-w-0 hover:opacity-80 transition-opacity"
            title="กลับไปหน้าหลัก"
          >
            <div className="flex items-center gap-2">
              <h1 className="font-semibold text-base text-[#1f1b16] leading-tight truncate">
                หมูอ้วน
              </h1>
              {evolution.streakWeeks > 0 && (
                <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#efe9df] border border-[#1f1b16]/10 text-[#5e554a] text-[11px] font-medium tabular-nums">
                  <Flame size={12} strokeWidth={1.5} className="text-[#d97706]" />
                  {evolution.streakWeeks} สัปดาห์
                </span>
              )}
            </div>
            <p className="text-xs font-normal text-[#5e554a] truncate">
              {currentAccount ? currentAccount.name : currentProfile.name}
            </p>
          </button>
        </div>

        {/* Right: Quiet Segmented World Switcher + Persona Switch */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-1 bg-[#efe9df] rounded-xl border border-[#1f1b16]/10">
            <button
              type="button"
              onClick={() => setActiveWorld('fit')}
              className={`h-7 px-2.5 sm:px-3 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer select-none ${
                activeWorld === 'fit'
                  ? isMaxnum
                    ? 'bg-[#0284c7] text-white'
                    : 'bg-[#db2777] text-white'
                  : 'text-[#5e554a] hover:text-[#1f1b16]'
              }`}
              title="สลับไป หมูอ้วนฟิต"
            >
              <Dumbbell size={14} strokeWidth={1.5} />
              <span>ฟิต</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorld('setthi')}
              className={`h-7 px-2.5 sm:px-3 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer select-none ${
                activeWorld === 'setthi'
                  ? 'bg-[#d97706] text-white'
                  : 'text-[#5e554a] hover:text-[#1f1b16]'
              }`}
              title="สลับไป หมูอ้วนเศรษฐี"
            >
              <Wallet size={14} strokeWidth={1.5} />
              <span>เศรษฐี</span>
            </button>
          </div>

          {isSpecialPair && (
            <button
              type="button"
              onClick={() => {
                const targetKey = isMaxnum ? 'partner' : 'primary';
                const targetUser = targetKey === 'partner' ? 'manow' : 'maxnum';
                loginWithCredentials(targetUser, targetUser);
              }}
              className="h-9 px-2.5 text-xs font-medium rounded-xl flex items-center gap-1.5 cursor-pointer bg-[#efe9df] text-[#1f1b16] border border-[#1f1b16]/10 hover:bg-[#e6dfd3] transition-colors"
              title={`สลับเป็น ${isMaxnum ? 'มะนาว' : 'แม็กนั่ม'}`}
            >
              <Users size={15} strokeWidth={1.5} className="text-[#5e554a]" />
              <span className="hidden sm:inline">{isMaxnum ? 'มะนาว' : 'แม็กนั่ม'}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
