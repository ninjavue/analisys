import React from 'react';
import { Target, AlertTriangle, CheckCircle, RefreshCw, Play, Info } from 'lucide-react';

const cardClass =
  'rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100/80 dark:border-gray-700';
const cardTitleClass = 'text-base font-semibold text-[#323C59] dark:text-white mb-3';
const textClass = 'text-sm text-[#8A92A6] dark:text-gray-400';

const metrics = [
  {
    icon: Target,
    label: 'Model aniqligi',
    qiymat: '94.2%',
    qanday: "Test to'plamidagi barcha namunalar uchun model bashorat qiladi; haqiqiy belgi (zarar / zararsiz) bilan solishtiriladi. Aniqlik = (To'g'ri aniqlanganlar) / (Jami namunalar) × 100. Ya'ni TP + TN ni TP + TN + FP + FN ga bo'lish — qancha foiz namuna to'g'ri tasniflanganini ko'rsatadi.",
  },
  {
    icon: AlertTriangle,
    label: 'Soxta musbat koeffitsienti',
    qiymat: '2.1%',
    qanday: "Zararsiz faylni model 'zarar' deb belgilaganda soxta musbat (False Positive) bo'ladi. Koeffitsient = Soxta musbatlar soni / Barcha zararsiz namunalar soni. Past qiymat kerak — aslida xavfsiz dasturlar bloklanmasin. Test to'plamidagi zararsiz namunalar orqali o'lchanadi.",
  },
  {
    icon: CheckCircle,
    label: 'Soxta manfiy koeffitsienti',
    qiymat: '3.8%',
    qanday: "Haqiqiy zararni model 'zararsiz' deb chiqarsa soxta manfiy (False Negative) bo'ladi. Koeffitsient = Soxta manfiy soni / Barcha zarar namunalar soni. Past qiymat muhim — malware qochib ketmasin. Test to'plamidagi zarar namunalar ustida tekshiriladi.",
  },
];

const Ai = () => {
  return (
    <main className="flex-1 overflow-auto p-6 bg-[#F4F7FE] dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-[#323C59] dark:text-white mb-2">
        Sun'iy intelekt monitoringi
      </h1>
      <p className={`${textClass} mb-6`}>
        Malware aniqlash modeli ko‘rsatkichlari va boshqaruv.
      </p>

      {/* KPIlar va qanday aniqlanadi */}
      <div className="space-y-4 mb-6">
        {metrics.map(({ icon: Icon, label, qiymat, qanday }) => (
          <div key={label} className={cardClass}>
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-5 h-5 text-[#5e72e4]" />
              <span className="font-medium text-[#323C59] dark:text-white">{label}</span>
            </div>
            <p className="text-2xl font-bold text-[#323C59] dark:text-white mb-3">{qiymat}</p>
            <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#5e72e4] dark:text-[#7c8ef0] uppercase tracking-wide mb-1">
                <Info className="w-3.5 h-3.5" /> Qanday aniqlanadi
              </p>
              <p className={textClass}>{qanday}</p>
            </div>
          </div>
        ))}
      </div>

      {/* O'quv ma'lumotlar to'plami + qanday ta'sir qiladi */}
      <div className={cardClass + ' mb-6'}>
        <h2 className={cardTitleClass}>O‘quv ma'lumotlar to‘plami</h2>
        <p className={textClass + ' mb-4'}>
          O‘quv namunalari soni, taqsimot va versiya haqida ma'lumot shu yerda ko‘rsatiladi.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
          <div className="p-3 rounded-xl bg-[#F4F7FE] dark:bg-gray-700/50">
            <p className={textClass + ' text-xs'}>Namunalar soni</p>
            <p className="font-bold text-[#323C59] dark:text-white">12 450</p>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FE] dark:bg-gray-700/50">
            <p className={textClass + ' text-xs'}>Zarar (malware)</p>
            <p className="font-bold text-[#323C59] dark:text-white">5 220</p>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FE] dark:bg-gray-700/50">
            <p className={textClass + ' text-xs'}>Zararsiz</p>
            <p className="font-bold text-[#323C59] dark:text-white">7 230</p>
          </div>
          <div className="p-3 rounded-xl bg-[#F4F7FE] dark:bg-gray-700/50">
            <p className={textClass + ' text-xs'}>Versiya</p>
            <p className="font-bold text-[#323C59] dark:text-white">v2.1</p>
          </div>
        </div>
        <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#5e72e4] dark:text-[#7c8ef0] uppercase tracking-wide mb-1">
            <Info className="w-3.5 h-3.5" /> Qanday ta'sir qiladi
          </p>
          <p className={textClass}>
            Model aniqligi, soxta musbat va soxta manfiy koeffitsientlar to‘g‘ridan-to‘g‘ri o‘quv va test to‘plamiga bog‘liq. Ko‘p va xilma-xil namunalar (zarar + zararsiz) bo‘lsa, model yaxshiroq umumlashtiradi. Test to‘plami haqiqiy belgilar (ground truth) bilan belgilanadi; model bashorati shu belgilar bilan solishtirilib TP, TN, FP, FN hisoblanadi va formulalar orqali ko‘rsatkichlar chiqariladi.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5e72e4] text-white font-medium text-sm hover:opacity-90 transition-opacity"
        >
          <RefreshCw className="w-4 h-4" />
          Modelni yangilash
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[#5e72e4] text-[#5e72e4] dark:text-[#5e72e4] font-medium text-sm hover:bg-[#5e72e4]/10 transition-colors"
        >
          <Play className="w-4 h-4" />
          Retraining trigger
        </button>
      </div>
    </main>
  );
};

export default Ai;
