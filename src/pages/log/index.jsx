import React from 'react';
import { ScrollText, Clock, List, History } from 'lucide-react';

const cardClass =
  'rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100/80 dark:border-gray-700';
const cardTitleClass = 'text-base font-semibold text-[#323C59] dark:text-white mb-3';
const textClass = 'text-sm text-[#8A92A6] dark:text-gray-400';

// Soxta log va forensik ma'lumotlar
const HUJUM_VAQTI = {
  sana: '19.02.2025',
  vaqt: '14:32:08',
  davomiylik: '~2 soat',
};

const IOC_ROYXATI = [
  { tur: 'Hash (SHA-256)', qiymat: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', xavf: 'Yuqori' },
  { tur: 'IP manba', qiymat: '185.220.101.42', xavf: 'Yuqori' },
  { tur: 'IP manba', qiymat: '91.192.84.11', xavf: "O'rta" },
  { tur: 'URL', qiymat: 'http://tracker.example.com/collect', xavf: "O'rta" },
  { tur: 'Fayl yo‘li', qiymat: 'C:\\Users\\Public\\malware.exe', xavf: 'Yuqori' },
  { tur: 'Domen', qiymat: 'suspicious-c2.xyz', xavf: 'Yuqori' },
];

const TIZIM_OZGARISHLARI = [
  { vaqt: '19.02.2025 14:32:01', tur: 'Fayl', tafsilot: 'Yaratildi: C:\\Users\\Public\\config.ini' },
  { vaqt: '19.02.2025 14:32:05', tur: 'Registr', tafsilot: "O'zgartirildi: HKLM\\...\\Run" },
  { vaqt: '19.02.2025 14:33:12', tur: 'Jarayon', tafsilot: 'Ishga tushdi: namuna.exe (PID 4520)' },
  { vaqt: '19.02.2025 14:35:44', tur: 'Tarmoq', tafsilot: 'Ulanish: 185.220.101.42:443' },
  { vaqt: '19.02.2025 14:38:22', tur: 'Fayl', tafsilot: "O'chirildi: C:\\Windows\\Temp\\*.tmp" },
  { vaqt: '19.02.2025 14:40:08', tur: 'Registr', tafsilot: "Qo'shildi: HKCU\\...\\Settings" },
];

const LOGLAR = [
  { vaqt: '19.02.2025 14:32:00', daraja: 'ERROR', manba: 'tahlil', xabar: 'Shubhali fayl aniqlandi: namuna.exe' },
  { vaqt: '19.02.2025 14:32:01', daraja: 'WARN', manba: 'fayl_tizimi', xabar: 'Noma\'lum manba tomonidan yangi fayl yaratildi' },
  { vaqt: '19.02.2025 14:33:10', daraja: 'INFO', manba: 'sandbox', xabar: 'Jarayon ishga tushdi: namuna.exe' },
  { vaqt: '19.02.2025 14:35:40', daraja: 'WARN', manba: 'tarmoq', xabar: 'Shubhali IP ga ulanish: 185.220.101.42' },
  { vaqt: '19.02.2025 14:38:20', daraja: 'WARN', manba: 'fayl_tizimi', xabar: 'Mass fayl o\'chirish amaliyoti kuzatildi' },
  { vaqt: '19.02.2025 14:40:00', daraja: 'INFO', manba: 'registr', xabar: 'Registr kaliti o\'zgartirildi' },
  { vaqt: '19.02.2025 14:42:15', daraja: 'ERROR', manba: 'AI', xabar: 'Zararkunanda ehtimoli: 78% — Ransomware belgilari' },
  { vaqt: '19.02.2025 14:45:00', daraja: 'INFO', manba: 'tahlil', xabar: 'Dinamik tahlil yakunlandi' },
];

const Log = () => {
  return (
    <main className="flex-1 overflow-auto p-6 bg-[#F4F7FE] dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-[#323C59] dark:text-white mb-2">
        Log va Forensik
      </h1>
      <p className={`${textClass} mb-6`}>
        Hujum vaqti, IOC, tizim o‘zgarishlari va log yozuvlari.
      </p>

      {/* Hujum vaqti */}
      <div className={cardClass + ' mb-6'}>
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-5 h-5 text-[#5e72e4]" />
          <h2 className={cardTitleClass + ' mb-0'}>Hujum vaqti</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <p className={textClass}>Sana</p>
            <p className="font-semibold text-[#323C59] dark:text-white">{HUJUM_VAQTI.sana}</p>
          </div>
          <div>
            <p className={textClass}>Vaqt</p>
            <p className="font-semibold text-[#323C59] dark:text-white font-mono">{HUJUM_VAQTI.vaqt}</p>
          </div>
          <div>
            <p className={textClass}>Taxminiy davomiylik</p>
            <p className="font-semibold text-[#323C59] dark:text-white">{HUJUM_VAQTI.davomiylik}</p>
          </div>
        </div>
      </div>

      {/* IOC ro'yxati */}
      <div className={cardClass + ' mb-6'}>
        <div className="flex items-center gap-2 mb-3">
          <List className="w-5 h-5 text-[#5e72e4]" />
          <h2 className={cardTitleClass + ' mb-0'}>IOC ro‘yxati</h2>
        </div>
        <p className={textClass + ' mb-4'}>Indicators of Compromise — hash, IP, URL, fayl yo‘li, domen.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Turi</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Qiymat</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Xavf</th>
              </tr>
            </thead>
            <tbody>
              {IOC_ROYXATI.map((row, i) => (
                <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                  <td className="py-2 px-3 text-[#323C59] dark:text-white">{row.tur}</td>
                  <td className="py-2 px-3 font-mono text-xs text-[#5e72e4] dark:text-[#7c8ef0] break-all max-w-[280px]">{row.qiymat}</td>
                  <td className="py-2 px-3">
                    <span className={row.xavf === 'Yuqori' ? 'text-red-600 dark:text-red-400 font-medium' : 'text-amber-600 dark:text-amber-400'}>
                      {row.xavf}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tizim o'zgarishlari tarixi */}
      <div className={cardClass + ' mb-6'}>
        <div className="flex items-center gap-2 mb-3">
          <History className="w-5 h-5 text-[#5e72e4]" />
          <h2 className={cardTitleClass + ' mb-0'}>Tizim o‘zgarishlari tarixi</h2>
        </div>
        <p className={textClass + ' mb-4'}>Fayl, registr, jarayon va tarmoq hodisalari vaqt tartibida.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Vaqt</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Turi</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Tafsilot</th>
              </tr>
            </thead>
            <tbody>
              {TIZIM_OZGARISHLARI.map((row, i) => (
                <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                  <td className="py-2 px-3 font-mono text-[#8A92A6] dark:text-gray-400 text-xs">{row.vaqt}</td>
                  <td className="py-2 px-3 text-[#323C59] dark:text-white">{row.tur}</td>
                  <td className="py-2 px-3 text-[#323C59] dark:text-white font-mono text-xs break-all">{row.tafsilot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* So'nggi log yozuvlari */}
      <div className={cardClass}>
        <div className="flex items-center gap-2 mb-3">
          <ScrollText className="w-5 h-5 text-[#5e72e4]" />
          <h2 className={cardTitleClass + ' mb-0'}>So‘nggi log yozuvlari</h2>
        </div>
        <p className={textClass + ' mb-4'}>Tahlil, sandbox, tarmoq va AI manbalaridan loglar.</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Vaqt</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Daraja</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Manba</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Xabar</th>
              </tr>
            </thead>
            <tbody>
              {LOGLAR.map((row, i) => (
                <tr key={i} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30">
                  <td className="py-2 px-3 font-mono text-[#8A92A6] dark:text-gray-400 text-xs">{row.vaqt}</td>
                  <td className="py-2 px-3">
                    <span
                      className={
                        row.daraja === 'ERROR' ? 'text-red-600 dark:text-red-400 font-medium' :
                        row.daraja === 'WARN' ? 'text-amber-600 dark:text-amber-400 font-medium' :
                        'text-green-600 dark:text-green-400'
                      }
                    >
                      {row.daraja}
                    </span>
                  </td>
                  <td className="py-2 px-3 text-[#323C59] dark:text-white">{row.manba}</td>
                  <td className="py-2 px-3 text-[#323C59] dark:text-white">{row.xabar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default Log;
