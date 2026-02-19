import React, { useState, useEffect } from 'react';
import Chart from 'react-apexcharts';
import {
  Activity,
  Lock,
  Play,
  CheckCircle2,
  Loader2,
  ShieldAlert,
  Clock,
  FileCode,
} from 'lucide-react';

const cardClass =
  'rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100/80 dark:border-gray-700';
const cardTitleClass = 'text-base font-semibold text-[#323C59] dark:text-white mb-3';
const textClass = 'text-sm text-[#8A92A6] dark:text-gray-400';

const BOSQICHLAR = [
  'Fayl yuklanmoqda...',
  'Sandbox muhiti ishga tushmoqda...',
  'Fayl ishga tushirilmoqda...',
  'Fayl tizimi kuzatilmoqda...',
  "Registr kuzatilmoqda...",
  'Tarmoq ulanishlari kuzatilmoqda...',
  'Jarayonlar kuzatilmoqda...',
  'Shifrlash xatti-harakatlari tekshirilmoqda...',
  'Tahlil yakunlanmoqda...',
];

const NATIJALAR = {
  umumiy: {
    davomiylik: '2 min 34 s',
    xavfDarajasi: 'O‘rta',
    faylNomi: 'namuna.exe',
    aniqlanganHarakatlar: 47,
  },
  faylTizimi: [
    { vaqt: '00:00:01', yol: 'C:\\Users\\Public\\Documents\\', amal: 'CREATE', tafsilot: 'config.ini' },
    { vaqt: '00:00:03', yol: 'C:\\Windows\\Temp\\', amal: 'WRITE', tafsilot: 'tmp_*.tmp' },
    { vaqt: '00:00:05', yol: 'C:\\Users\\...\\AppData\\Local\\', amal: 'READ', tafsilot: '*.dat' },
    { vaqt: '00:00:12', yol: 'C:\\ProgramData\\', amal: 'CREATE', tafsilot: 'run_key.log' },
    { vaqt: '00:00:18', yol: 'C:\\Users\\...\\Desktop\\', amal: 'WRITE', tafsilot: 'README.txt' },
    { vaqt: '00:00:22', yol: 'C:\\Windows\\System32\\', amal: 'READ', tafsilot: 'kernel32.dll' },
    { vaqt: '00:00:28', yol: 'C:\\Users\\...\\Documents\\', amal: 'DELETE', tafsilot: 'backup.old' },
  ],
  registr: [
    { vaqt: '00:00:02', kalit: 'HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', qiymat: 'Namuna', amal: 'Qo‘shildi' },
    { vaqt: '00:00:08', kalit: 'HKCU\\Software\\...\\Settings', qiymat: 'InstallPath', amal: 'O‘zgartirildi' },
    { vaqt: '00:00:15', kalit: 'HKLM\\System\\CurrentControlSet\\Services', qiymat: '—', amal: 'O‘qildi' },
  ],
  tarmoq: [
    { vaqt: '00:00:06', ip: '185.220.101.42', port: 443, protokol: 'TCP', holat: 'Ulangan' },
    { vaqt: '00:00:14', ip: '91.192.84.11', port: 80, protokol: 'TCP', holat: 'Ulangan' },
    { vaqt: '00:00:25', ip: '8.8.8.8', port: 53, protokol: 'UDP', holat: 'DNS so‘rov' },
  ],
  jarayonlar: [
    { vaqt: '00:00:00', nomi: 'namuna.exe', pid: 4520, otasi: 'explorer.exe', holat: 'Ishga tushdi' },
    { vaqt: '00:00:04', nomi: 'cmd.exe', pid: 6124, otasi: 'namuna.exe', holat: 'Ishga tushdi' },
    { vaqt: '00:00:11', nomi: 'powershell.exe', pid: 3892, otasi: 'namuna.exe', holat: 'Ishga tushdi' },
    { vaqt: '00:00:20', nomi: 'namuna.exe', pid: 4520, otasi: '—', holat: 'To‘xtatildi' },
  ],
  shifrlash: {
    aniqlangan: false,
    izoh: 'Shifrlashga xos mass fayl o‘zgartirishlari kuzatilmadi.',
  },
};

// Faoliyat vaqti bo‘yicha chart uchun ma’lumot
const faoliyatVaqti = [
  { vaqt: '00:00', fayl: 2, registr: 0, tarmoq: 0, jarayon: 1 },
  { vaqt: '00:30', fayl: 3, registr: 1, tarmoq: 0, jarayon: 0 },
  { vaqt: '01:00', fayl: 1, registr: 0, tarmoq: 1, jarayon: 1 },
  { vaqt: '01:30', fayl: 2, registr: 1, tarmoq: 0, jarayon: 0 },
  { vaqt: '02:00', fayl: 4, registr: 0, tarmoq: 1, jarayon: 0 },
  { vaqt: '02:30', fayl: 2, registr: 1, tarmoq: 1, jarayon: 1 },
];

const activityChartOptions = {
  chart: { type: 'area', stacked: true, toolbar: { show: false }, zoom: { enabled: false } },
  stroke: { curve: 'smooth', width: 2 },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.5, opacityTo: 0.1 } },
  colors: ['#5e72e4', '#10b981', '#f59e0b', '#ef4444'],
  xaxis: {
    categories: faoliyatVaqti.map((d) => d.vaqt),
    labels: { style: { colors: '#8A92A6' } },
  },
  yaxis: { labels: { style: { colors: '#8A92A6' } } },
  grid: { borderColor: '#e5e7eb', strokeDashArray: 4 },
  legend: { position: 'top', labels: { colors: '#8A92A6' } },
  dataLabels: { enabled: false },
  tooltip: { theme: 'dark' },
};

const activityChartSeries = [
  { name: 'Fayl tizimi', data: faoliyatVaqti.map((d) => d.fayl) },
  { name: 'Registr', data: faoliyatVaqti.map((d) => d.registr) },
  { name: 'Tarmoq', data: faoliyatVaqti.map((d) => d.tarmoq) },
  { name: 'Jarayon', data: faoliyatVaqti.map((d) => d.jarayon) },
];

const Dynamic = () => {
  const [holat, setHolat] = useState('boshlash'); // boshlash | davom | tugadi
  const [bosqich, setBosqich] = useState(0);

  const tahlilniBoshlash = () => {
    setHolat('davom');
    setBosqich(0);
  };

  useEffect(() => {
    if (holat !== 'davom') return;
    if (bosqich >= BOSQICHLAR.length) {
      setHolat('tugadi');
      return;
    }
    const t = setTimeout(() => setBosqich((b) => b + 1), 800);
    return () => clearTimeout(t);
  }, [holat, bosqich]);

  return (
    <main className="flex-1 overflow-auto p-6 bg-[#F4F7FE] dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-[#323C59] dark:text-white mb-2">
        Dinamik tahlil
      </h1>
      <p className={`${textClass} mb-6`}>
        Faylni sandbox da ishga tushirib, fayl tizimi, registr, tarmoq va jarayonlarni real vaqtda kuzatish.
      </p>

      {/* Tahlilni boshlash / Progress */}
      <div className={cardClass + ' mb-6'}>
        {holat === 'boshlash' && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#5e72e4]/10 dark:bg-[#5e72e4]/20 flex items-center justify-center">
                <Activity className="w-6 h-6 text-[#5e72e4]" />
              </div>
              <div>
                <h2 className="font-semibold text-[#323C59] dark:text-white">Dinamik tahlil</h2>
                <p className={textClass}>Sandbox da fayl ishga tushiriladi va barcha harakatlar yozib olinadi.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={tahlilniBoshlash}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5e72e4] text-white font-medium text-sm hover:opacity-90 transition-opacity shrink-0"
            >
              <Play className="w-4 h-4" />
              Tahlilni boshlash
            </button>
          </div>
        )}

        {holat === 'davom' && (
          <div className="py-2">
            <h2 className="font-semibold text-[#323C59] dark:text-white mb-4">Tahlil davom etmoqda</h2>
            <div className="space-y-2 mb-4">
              {BOSQICHLAR.map((s, i) => (
                <div
                  key={s}
                  className={`flex items-center gap-3 py-2 px-3 rounded-lg transition-colors ${
                    i < bosqich ? 'bg-green-50 dark:bg-green-900/20' : i === bosqich ? 'bg-[#5e72e4]/10 dark:bg-[#5e72e4]/20' : 'bg-gray-50 dark:bg-gray-700/30'
                  }`}
                >
                  {i < bosqich ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0" />
                  ) : i === bosqich ? (
                    <Loader2 className="w-5 h-5 text-[#5e72e4] animate-spin shrink-0" />
                  ) : (
                    <span className="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600 shrink-0" />
                  )}
                  <span
                    className={
                      i <= bosqich ? 'text-[#323C59] dark:text-white font-medium' : 'text-[#8A92A6] dark:text-gray-500'
                    }
                  >
                    {s}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
              <div
                className="h-full bg-[#5e72e4] transition-all duration-500 ease-out"
                style={{ width: `${(bosqich / BOSQICHLAR.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {holat === 'tugadi' && (
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <CheckCircle2 className="w-6 h-6" />
              <span className="font-semibold">Tahlil muvaffaqiyatli yakunlandi</span>
            </div>
            <button
              type="button"
              onClick={() => { setHolat('boshlash'); setBosqich(0); }}
              className="text-sm text-[#5e72e4] hover:underline"
            >
              Qayta boshlash
            </button>
          </div>
        )}
      </div>

      {holat === 'tugadi' && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className={cardClass}>
              <div className="flex items-center gap-2 mb-1">
                <FileCode className="w-4 h-4 text-[#5e72e4]" />
                <span className={textClass}>Fayl</span>
              </div>
              <p className="font-semibold text-[#323C59] dark:text-white truncate">{NATIJALAR.umumiy.faylNomi}</p>
            </div>
            <div className={cardClass}>
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-[#5e72e4]" />
                <span className={textClass}>Davomiylik</span>
              </div>
              <p className="font-semibold text-[#323C59] dark:text-white">{NATIJALAR.umumiy.davomiylik}</p>
            </div>
            <div className={cardClass}>
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-[#5e72e4]" />
                <span className={textClass}>Harakatlar</span>
              </div>
              <p className="font-semibold text-[#323C59] dark:text-white">{NATIJALAR.umumiy.aniqlanganHarakatlar} ta</p>
            </div>
            <div className={cardClass}>
              <div className="flex items-center gap-2 mb-1">
                <ShieldAlert className="w-4 h-4 text-amber-500" />
                <span className={textClass}>Xavf darajasi</span>
              </div>
              <p className="font-semibold text-amber-600 dark:text-amber-400">{NATIJALAR.umumiy.xavfDarajasi}</p>
            </div>
          </div>

          {/* Faoliyat vaqti bo‘yicha chart */}
          <div className={cardClass + ' mb-6'}>
            <h2 className={cardTitleClass}>Faoliyat vaqti bo‘yicha</h2>
            <p className={textClass + ' mb-4'}>Sandbox davrida qaysi turdagi hodisalar qachon yuz bergani.</p>
            <Chart
              options={activityChartOptions}
              series={activityChartSeries}
              type="area"
              height={280}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Fayl tizimi faoliyati */}
            <div className={cardClass}>
              <h2 className={cardTitleClass}>Fayl tizimi faoliyati</h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Vaqt</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Amal</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Yo‘l / Fayl</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NATIJALAR.faylTizimi.map((r, i) => (
                      <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                        <td className="py-2 px-3 font-mono text-[#8A92A6] dark:text-gray-400">{r.vaqt}</td>
                        <td className="py-2 px-3">
                          <span
                            className={
                              r.amal === 'CREATE' ? 'text-green-600 dark:text-green-400' :
                              r.amal === 'DELETE' ? 'text-red-600 dark:text-red-400' :
                              r.amal === 'WRITE' ? 'text-amber-600 dark:text-amber-400' : 'text-[#5e72e4]'
                            }
                          >
                            {r.amal}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-[#323C59] dark:text-white font-mono text-xs truncate max-w-[200px]" title={r.yol + r.tafsilot}>
                          {r.yol}{r.tafsilot}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Registr o‘zgarishlari */}
            <div className={cardClass}>
              <h2 className={cardTitleClass}>Registr o‘zgarishlari</h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Vaqt</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Amal</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Kalit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NATIJALAR.registr.map((r, i) => (
                      <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                        <td className="py-2 px-3 font-mono text-[#8A92A6] dark:text-gray-400">{r.vaqt}</td>
                        <td className="py-2 px-3 text-amber-600 dark:text-amber-400">{r.amal}</td>
                        <td className="py-2 px-3 text-[#323C59] dark:text-white font-mono text-xs truncate max-w-[220px]" title={r.kalit}>{r.kalit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Tarmoq ulanishlari */}
            <div className={cardClass}>
              <h2 className={cardTitleClass}>Tarmoq ulanishlari</h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Vaqt</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">IP:Port</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Protokol</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Holat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NATIJALAR.tarmoq.map((r, i) => (
                      <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                        <td className="py-2 px-3 font-mono text-[#8A92A6] dark:text-gray-400">{r.vaqt}</td>
                        <td className="py-2 px-3 font-mono text-[#5e72e4] dark:text-[#7c8ef0]">{r.ip}:{r.port}</td>
                        <td className="py-2 px-3 text-[#323C59] dark:text-white">{r.protokol}</td>
                        <td className="py-2 px-3 text-green-600 dark:text-green-400">{r.holat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Jarayonlar */}
            <div className={cardClass}>
              <h2 className={cardTitleClass}>Jarayonlar</h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Vaqt</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Jarayon</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">PID</th>
                      <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Holat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NATIJALAR.jarayonlar.map((r, i) => (
                      <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                        <td className="py-2 px-3 font-mono text-[#8A92A6] dark:text-gray-400">{r.vaqt}</td>
                        <td className="py-2 px-3 text-[#323C59] dark:text-white font-medium">{r.nomi}</td>
                        <td className="py-2 px-3 font-mono text-[#8A92A6] dark:text-gray-400">{r.pid}</td>
                        <td className="py-2 px-3 text-green-600 dark:text-green-400">{r.holat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Shifrlash xatti-harakati */}
          <div className={cardClass}>
            <h2 className={cardTitleClass}>Shifrlash xatti-harakati</h2>
            <div className={`flex items-center gap-3 p-4 rounded-xl ${NATIJALAR.shifrlash.aniqlangan ? 'bg-red-50 dark:bg-red-900/20' : 'bg-green-50 dark:bg-green-900/20'}`}>
              {NATIJALAR.shifrlash.aniqlangan ? (
                <ShieldAlert className="w-8 h-8 text-red-600 dark:text-red-400 shrink-0" />
              ) : (
                <Lock className="w-8 h-8 text-green-600 dark:text-green-400 shrink-0" />
              )}
              <p className={NATIJALAR.shifrlash.aniqlangan ? 'text-red-700 dark:text-red-300' : 'text-green-700 dark:text-green-300'}>
                {NATIJALAR.shifrlash.izoh}
              </p>
            </div>
          </div>
        </>
      )}
    </main>
  );
};

export default Dynamic;
