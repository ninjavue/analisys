import React, { useState, useEffect } from 'react';
import Chart from 'react-apexcharts';
import {
  Lock,
  FileEdit,
  Copy,
  Trash2,
  Key,
  Gauge,
  BarChart3,
  Play,
  CheckCircle2,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  FileCode,
} from 'lucide-react';

const cardClass =
  'rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100/80 dark:border-gray-700';
const cardTitleClass = 'text-base font-semibold text-[#323C59] dark:text-white mb-3';
const textClass = 'text-sm text-[#8A92A6] dark:text-gray-400';

const BOSQICHLAR = [
  'Fayl tahlil qilinmoqda...',
  'Shifrlash belgilari qidirilmoqda...',
  'Fayl kengaytmalari tekshirilmoqda...',
  'Shadow copy va zaxira tekshirilmoqda...',
  'Kripto API chaqiruqlari skanerlash...',
  'Entropiya hisoblanmoqda...',
  'Shifrlash tezligi tahlil qilinmoqda...',
  'Natija tayyorlanmoqda...',
];

const NATIJALAR = {
  xulosa: {
    aniqlangan: false,
    xavfDarajasi: 'Past',
    faylNomi: 'namuna.exe',
    izoh: 'Ransomwarega xos aniq belgilar topilmadi. Ba\'zi shubhali xatti-harakatlar kuzatildi.',
  },
  indikatorlar: [
    { nomi: 'Ommaviy fayllarni shifrlash', topildi: false, tafsilot: '—' },
    { nomi: 'Fayl kengaytmasini o‘zgartirish', topildi: true, tafsilot: '.txt → .enc (3 ta fayl)' },
    { nomi: 'Shadow nusxasini o‘chirish', topildi: false, tafsilot: '—' },
    { nomi: 'Zaxira nusxasini o‘chirish', topildi: false, tafsilot: '—' },
    { nomi: 'Kripto API dan foydalanish', topildi: true, tafsilot: 'CryptEncrypt chaqiruvlari (2 marta)' },
  ],
  shifrlashTezligi: [
    { vaqt: '00:00', fayllarSoni: 0, tezlik: 0 },
    { vaqt: '00:15', fayllarSoni: 2, tezlik: 8 },
    { vaqt: '00:30', fayllarSoni: 5, tezlik: 12 },
    { vaqt: '00:45', fayllarSoni: 7, tezlik: 10 },
    { vaqt: '01:00', fayllarSoni: 8, tezlik: 4 },
    { vaqt: '01:15', fayllarSoni: 8, tezlik: 0 },
  ],
  entropiya: [
    { vaqt: '00:00', qiymat: 4.2 },
    { vaqt: '00:10', qiymat: 5.1 },
    { vaqt: '00:20', qiymat: 6.8 },
    { vaqt: '00:30', qiymat: 7.5 },
    { vaqt: '00:40', qiymat: 7.2 },
    { vaqt: '00:50', qiymat: 6.9 },
    { vaqt: '01:00', qiymat: 5.4 },
  ],
};

const tezlikChartOptions = {
  chart: { type: 'area', toolbar: { show: false }, zoom: { enabled: false } },
  stroke: { curve: 'smooth', width: 2 },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  colors: ['#5e72e4'],
  xaxis: {
    categories: NATIJALAR.shifrlashTezligi.map((d) => d.vaqt),
    labels: { style: { colors: '#8A92A6' } },
  },
  yaxis: {
    title: { text: 'Fayllar soni / Tezlik', style: { color: '#8A92A6' } },
    labels: { style: { colors: '#8A92A6' } },
  },
  grid: { borderColor: '#e5e7eb', strokeDashArray: 4 },
  dataLabels: { enabled: false },
  legend: { labels: { colors: '#8A92A6' } },
  tooltip: { theme: 'dark' },
};

const tezlikChartSeries = [
  { name: 'Shifrlangan fayllar', data: NATIJALAR.shifrlashTezligi.map((d) => d.fayllarSoni) },
  { name: 'Shifrlash tezligi (fayl/s)', data: NATIJALAR.shifrlashTezligi.map((d) => d.tezlik) },
];

const entropiyaChartOptions = {
  chart: { type: 'line', toolbar: { show: false }, zoom: { enabled: false } },
  stroke: { curve: 'smooth', width: 2 },
  colors: ['#ef4444'],
  xaxis: {
    categories: NATIJALAR.entropiya.map((d) => d.vaqt),
    labels: { style: { colors: '#8A92A6' } },
  },
  yaxis: {
    min: 0,
    max: 8,
    title: { text: 'Entropiya', style: { color: '#8A92A6' } },
    labels: { style: { colors: '#8A92A6' } },
  },
  grid: { borderColor: '#e5e7eb', strokeDashArray: 4 },
  dataLabels: { enabled: false },
  tooltip: { theme: 'dark' },
};

const entropiyaChartSeries = [{ name: 'Entropiya', data: NATIJALAR.entropiya.map((d) => d.qiymat) }];

const Ransomware = () => {
  const [holat, setHolat] = useState('boshlash');
  const [bosqich, setBosqich] = useState(0);

  const tekshirishniBoshlash = () => {
    setHolat('davom');
    setBosqich(0);
  };

  useEffect(() => {
    if (holat !== 'davom') return;
    if (bosqich >= BOSQICHLAR.length) {
      setHolat('tugadi');
      return;
    }
    const t = setTimeout(() => setBosqich((b) => b + 1), 700);
    return () => clearTimeout(t);
  }, [holat, bosqich]);

  const r = NATIJALAR.xulosa;

  return (
    <main className="flex-1 overflow-auto p-6 bg-[#F4F7FE] dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-[#323C59] dark:text-white mb-2">
        Ransomware
      </h1>
      <p className={`${textClass} mb-6`}>
        Faylda ransomware xatti-harakatlari va indikatorlari bo‘yicha tekshiruv.
      </p>

      <div className={cardClass + ' mb-6'}>
        {holat === 'boshlash' && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#5e72e4]/10 dark:bg-[#5e72e4]/20 flex items-center justify-center">
                <Lock className="w-6 h-6 text-[#5e72e4]" />
              </div>
              <div>
                <h2 className="font-semibold text-[#323C59] dark:text-white">Ransomware tekshiruvi</h2>
                <p className={textClass}>Fayl shifrlash, shadow copy o‘chirish, kripto API va entropiya tahlil qilinadi.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={tekshirishniBoshlash}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5e72e4] text-white font-medium text-sm hover:opacity-90 transition-opacity shrink-0"
            >
              <Play className="w-4 h-4" />
              Tekshirishni boshlash
            </button>
          </div>
        )}

        {holat === 'davom' && (
          <div className="py-2">
            <h2 className="font-semibold text-[#323C59] dark:text-white mb-4">Tekshiruv davom etmoqda</h2>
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
                  <span className={i <= bosqich ? 'text-[#323C59] dark:text-white font-medium' : 'text-[#8A92A6] dark:text-gray-500'}>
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
              <span className="font-semibold">Tekshiruv yakunlandi</span>
            </div>
            <button
              type="button"
              onClick={() => { setHolat('boshlash'); setBosqich(0); }}
              className="text-sm text-[#5e72e4] hover:underline"
            >
              Qayta tekshirish
            </button>
          </div>
        )}
      </div>

      {holat === 'tugadi' && (
        <>
          {/* Xulosa */}
          <div className={cardClass + ' mb-6'}>
            <div className="flex flex-wrap items-start gap-4">
              <div className={`flex items-center gap-3 p-4 rounded-xl shrink-0 ${r.aniqlangan ? 'bg-red-50 dark:bg-red-900/20' : 'bg-green-50 dark:bg-green-900/20'}`}>
                {r.aniqlangan ? (
                  <ShieldAlert className="w-10 h-10 text-red-600 dark:text-red-400" />
                ) : (
                  <ShieldCheck className="w-10 h-10 text-green-600 dark:text-green-400" />
                )}
                <div>
                  <p className="font-semibold text-[#323C59] dark:text-white">
                    {r.aniqlangan ? 'Ransomware aniqlandi' : 'Ransomware aniqlanmadi'}
                  </p>
                  <p className="text-sm text-[#8A92A6] dark:text-gray-400 mt-0.5">Fayl: {r.faylNomi}</p>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#323C59] dark:text-white mb-1">Xavf darajasi: <span className={r.xavfDarajasi === 'Yuqori' ? 'text-red-600' : r.xavfDarajasi === 'O\'rta' ? 'text-amber-600' : 'text-green-600'}>{r.xavfDarajasi}</span></p>
                <p className={textClass}>{r.izoh}</p>
              </div>
            </div>
          </div>

          {/* Indikatorlar jadvali */}
          <div className={cardClass + ' mb-6'}>
            <h2 className={cardTitleClass}>Ransomware indikatorlari</h2>
            <p className={textClass + ' mb-4'}>Har bir indikator tekshirildi; topildi / topilmadi va qisqa tafsilot.</p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                    <th className="text-left py-3 px-4 font-semibold text-[#323C59] dark:text-white">Indikator</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#323C59] dark:text-white">Natija</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#323C59] dark:text-white">Tafsilot</th>
                  </tr>
                </thead>
                <tbody>
                  {NATIJALAR.indikatorlar.map((row, i) => (
                    <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                      <td className="py-2.5 px-4 text-[#323C59] dark:text-white">{row.nomi}</td>
                      <td className="py-2.5 px-4">
                        <span className={row.topildi ? 'text-amber-600 dark:text-amber-400 font-medium' : 'text-green-600 dark:text-green-400'}>
                          {row.topildi ? 'Topildi' : 'Topilmadi'}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-[#8A92A6] dark:text-gray-400">{row.tafsilot}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Shifrlash tezligi + Entropiya chartlar */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className={cardClass}>
              <h2 className={cardTitleClass}>Shifrlash tezligi tahlili</h2>
              <p className={textClass + ' mb-4'}>Vaqt bo‘yicha shifrlangan fayllar soni va shifrlash tezligi (fayl/s).</p>
              <Chart options={tezlikChartOptions} series={tezlikChartSeries} type="area" height={260} />
            </div>
            <div className={cardClass}>
              <h2 className={cardTitleClass}>Entropiya monitoring</h2>
              <p className={textClass + ' mb-4'}>Fayl entropiyasi o‘zgarishi; yuqori qiymat shifrlash belgisi bo‘lishi mumkin.</p>
              <Chart options={entropiyaChartOptions} series={entropiyaChartSeries} type="line" height={260} />
            </div>
          </div>

          {/* Qisqacha indikatorlar ro‘yxati */}
          <div className={cardClass}>
            <h2 className={cardTitleClass}>Nima tekshiriladi</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <li className="flex items-center gap-2 text-[#323C59] dark:text-white">
                <Lock className="w-4 h-4 text-[#5e72e4]" /> Ommaviy fayllarni shifrlash
              </li>
              <li className="flex items-center gap-2 text-[#323C59] dark:text-white">
                <FileEdit className="w-4 h-4 text-[#5e72e4]" /> Fayl kengaytmasini o‘zgartirish
              </li>
              <li className="flex items-center gap-2 text-[#323C59] dark:text-white">
                <Copy className="w-4 h-4 text-[#5e72e4]" /> Shadow nusxasini o‘chirish
              </li>
              <li className="flex items-center gap-2 text-[#323C59] dark:text-white">
                <Trash2 className="w-4 h-4 text-[#5e72e4]" /> Zaxira nusxasini o‘chirish
              </li>
              <li className="flex items-center gap-2 text-[#323C59] dark:text-white">
                <Key className="w-4 h-4 text-[#5e72e4]" /> Kripto API dan foydalanish
              </li>
            </ul>
          </div>
        </>
      )}
    </main>
  );
};

export default Ransomware;
