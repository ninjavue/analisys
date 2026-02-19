import React from 'react';
import Chart from 'react-apexcharts';
import {
  Lock,
  Megaphone,
  AlertTriangle,
  Clock,
  Brain,
  Activity,
  Bell,
  ShieldAlert,
} from 'lucide-react';

const cardClass =
  'rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100/80 dark:border-gray-700';

// Static data — Asosiy ko'rsatkichlar
const DASHBOARD_DATA = {
  ransomwareSoni: 12,
  adwareSoni: 8,
  tahdidDarajasi: 'Medium', // Low | Medium | High | Critical
  oxirgiSkanerlash: '19.02.2025 14:32',
  aiIshonchlilik: '94.2',
  realTimeAlertCount: 2,
};

const tahdidRang = {
  Low: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20',
  Medium: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20',
  High: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20',
  Critical: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20',
};

// Threat activity — soatlar bo'yicha (static)
const threatActivityOptions = {
  chart: { type: 'area', toolbar: { show: false }, zoom: { enabled: false } },
  stroke: { curve: 'smooth', width: 2 },
  fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
  colors: ['#5e72e4'],
  xaxis: {
    categories: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
    labels: { style: { colors: '#8A92A6' } },
  },
  yaxis: {
    labels: { style: { colors: '#8A92A6' } },
    title: { text: 'Tahdidlar soni', style: { color: '#8A92A6' } },
  },
  grid: { borderColor: '#e7e7ff', strokeDashArray: 4 },
  dataLabels: { enabled: false },
  tooltip: { theme: 'dark' },
  legend: { show: false },
};

const threatActivitySeries = [
  { name: 'Tahdid faoliyati', data: [4, 6, 8, 12, 9, 7, 5] },
];

// Tahdidlar taqsimoti (donut) — Ransomware, Adware, Boshqa
const threatDistOptions = {
  chart: { type: 'donut' },
  labels: ['Ransomware', 'Adware', 'Boshqa'],
  colors: ['#ef4444', '#f59e0b', '#5e72e4'],
  legend: { position: 'bottom', labels: { colors: '#8A92A6' } },
  dataLabels: { enabled: true, formatter: (val) => val.toFixed(0) + '%' },
  plotOptions: { pie: { donut: { size: '55%' } } },
  stroke: { width: 0 },
};

const threatDistSeries = [42, 35, 23];

// Risk heatmap — hafta kunlari va soatlar (static)
const heatmapData = [
  { name: 'Dush', data: [0, 1, 2, 1, 0, 2, 3, 2, 1, 0, 1, 2] },
  { name: 'Sesh', data: [1, 0, 1, 2, 1, 3, 2, 1, 2, 1, 0, 1] },
  { name: 'Chor', data: [2, 1, 0, 1, 2, 1, 2, 3, 1, 2, 1, 0] },
  { name: 'Pay', data: [1, 2, 1, 0, 1, 2, 1, 2, 2, 1, 2, 1] },
  { name: 'Jum', data: [0, 1, 2, 2, 1, 0, 1, 2, 1, 2, 1, 2] },
  { name: 'Shan', data: [2, 1, 1, 2, 0, 1, 2, 1, 0, 1, 2, 1] },
  { name: 'Yak', data: [1, 0, 2, 1, 1, 2, 0, 1, 2, 1, 0, 1] },
];

const heatmapOptions = {
  chart: { type: 'heatmap', toolbar: { show: false } },
  plotOptions: {
    heatmap: {
      shadeIntensity: 0.5,
      radius: 0,
      colorScale: {
        ranges: [
          { from: 0, to: 0, color: '#e0e7ff', name: 'Past' },
          { from: 1, to: 1, color: '#93c5fd', name: "O'rta" },
          { from: 2, to: 2, color: '#f59e0b', name: 'Yuqori' },
          { from: 3, to: 10, color: '#ef4444', name: 'Critical' },
        ],
      },
    },
  },
  xaxis: {
    categories: ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22'],
    labels: { style: { colors: '#8A92A6', fontSize: '10px' } },
  },
  yaxis: {
    labels: { style: { colors: '#8A92A6' } },
  },
  dataLabels: { enabled: true, formatter: (val) => val },
  grid: { borderColor: '#e5e7eb' },
  tooltip: { theme: 'dark' },
};

const heatmapSeries = heatmapData.map((r) => ({ name: r.name, data: r.data }));

const Dashboard = () => {
  return (
    <main className="flex-1 overflow-auto p-6 bg-[#F4F7FE] dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-[#323C59] dark:text-white mb-2">
        Dashboard
      </h1>
      <p className="text-sm text-[#8A92A6] dark:text-gray-400 mb-6">
        Tizimning umumiy holati real vaqt rejimida
      </p>

      {/* Ko'rsatkichlar — 5 ta karta */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
        <div className={cardClass + ' min-h-[100px] flex items-center gap-4'}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-red-100 dark:bg-red-900/30">
            <Lock className="w-6 h-6 text-red-600 dark:text-red-400" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-[#8A92A6] dark:text-gray-400">Aniqlangan ransomware</p>
            <p className="text-xl font-bold text-[#323C59] dark:text-white">{DASHBOARD_DATA.ransomwareSoni}</p>
          </div>
        </div>
        <div className={cardClass + ' min-h-[100px] flex items-center gap-4'}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-amber-100 dark:bg-amber-900/30">
            <Megaphone className="w-6 h-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-[#8A92A6] dark:text-gray-400">Aniqlangan adware</p>
            <p className="text-xl font-bold text-[#323C59] dark:text-white">{DASHBOARD_DATA.adwareSoni}</p>
          </div>
        </div>
        <div className={cardClass + ' min-h-[100px] flex items-center gap-4'}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-[#5e72e4]/10 dark:bg-[#5e72e4]/20">
            <AlertTriangle className="w-6 h-6 text-[#5e72e4]" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-[#8A92A6] dark:text-gray-400">Tahdid darajasi</p>
            <span
              className={`inline-block mt-1 px-2 py-0.5 rounded-lg text-sm font-semibold ${tahdidRang[DASHBOARD_DATA.tahdidDarajasi]}`}
            >
              {DASHBOARD_DATA.tahdidDarajasi}
            </span>
          </div>
        </div>
        <div className={cardClass + ' min-h-[100px] flex items-center gap-4'}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-gray-100 dark:bg-gray-700">
            <Clock className="w-6 h-6 text-[#323C59] dark:text-gray-300" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-[#8A92A6] dark:text-gray-400">Oxirgi skanerlash</p>
            <p className="text-sm font-bold text-[#323C59] dark:text-white mt-0.5">{DASHBOARD_DATA.oxirgiSkanerlash}</p>
          </div>
        </div>
        <div className={cardClass + ' min-h-[100px] flex items-center gap-4'}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-green-100 dark:bg-green-900/30">
            <Brain className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-[#8A92A6] dark:text-gray-400">AI model ishonchlilik</p>
            <p className="text-xl font-bold text-[#323C59] dark:text-white">{DASHBOARD_DATA.aiIshonchlilik}%</p>
          </div>
        </div>
      </div>

      {/* Real-time alert indikator + Threat activity chart */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
        <div className={cardClass}>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-base font-semibold text-[#323C59] dark:text-white">Real-time alert</h2>
            <span className="flex h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" title="Faol" />
          </div>
          <p className="text-sm text-[#8A92A6] dark:text-gray-400 mb-2">Joriy ogohlantirishlar</p>
          <p className="text-3xl font-bold text-[#323C59] dark:text-white">{DASHBOARD_DATA.realTimeAlertCount}</p>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
            <Bell className="w-3.5 h-3.5" />
            Tezkor tekshiruv tavsiya etiladi
          </div>
        </div>
        <div className={cardClass + ' xl:col-span-3'}>
          <h2 className="text-base font-semibold text-[#323C59] dark:text-white mb-4">Threat activity</h2>
          <Chart
            options={threatActivityOptions}
            series={threatActivitySeries}
            type="area"
            height={220}
          />
        </div>
      </div>

      {/* Risk heatmap + Tahdidlar taqsimoti */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className={cardClass + ' lg:col-span-2'}>
          <h2 className="text-base font-semibold text-[#323C59] dark:text-white mb-4">Risk heatmap</h2>
          <p className="text-sm text-[#8A92A6] dark:text-gray-400 mb-3">
            Hafta kunlari va soatlar bo‘yicha tahdid faolligi (0 — past, 3 — yuqori)
          </p>
          <Chart options={heatmapOptions} series={heatmapSeries} type="heatmap" height={260} />
        </div>
        <div className={cardClass}>
          <h2 className="text-base font-semibold text-[#323C59] dark:text-white mb-4">Tahdidlar taqsimoti</h2>
          <Chart options={threatDistOptions} series={threatDistSeries} type="donut" height={240} />
        </div>
      </div>

      {/* Qisqacha xulosa */}
      <div className={cardClass}>
        <h2 className="text-base font-semibold text-[#323C59] dark:text-white mb-3">Tizim holati</h2>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#5e72e4]" />
            <span className="text-[#323C59] dark:text-white">Ransomware:</span>
            <span className="text-[#8A92A6] dark:text-gray-400">{DASHBOARD_DATA.ransomwareSoni} ta aniqlangan</span>
          </div>
          <div className="flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-amber-500" />
            <span className="text-[#323C59] dark:text-white">Adware:</span>
            <span className="text-[#8A92A6] dark:text-gray-400">{DASHBOARD_DATA.adwareSoni} ta aniqlangan</span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-green-500" />
            <span className="text-[#323C59] dark:text-white">Umumiy tahdid darajasi:</span>
            <span className={`font-medium ${tahdidRang[DASHBOARD_DATA.tahdidDarajasi].split(' ')[0]}`}>
              {DASHBOARD_DATA.tahdidDarajasi}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
