import React from 'react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { FileText, Download, ShieldAlert, AlertTriangle, Gauge } from 'lucide-react';

const cardClass =
  'rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100/80 dark:border-gray-700';
const cardTitleClass = 'text-base font-semibold text-[#323C59] dark:text-white mb-3';
const textClass = 'text-sm text-[#8A92A6] dark:text-gray-400';

const hujumlar = [
  { tur: 'Ransomware', ip: '185.220.101.42', vaqt: '2025-02-19 14:32', daraja: 'Yuqori' },
  { tur: 'Adware', ip: '91.192.84.11', vaqt: '2025-02-19 13:18', daraja: "O'rta" },
  { tur: 'Phishing', ip: '45.33.32.156', vaqt: '2025-02-19 12:05', daraja: 'Yuqori' },
  { tur: 'DDoS urinishi', ip: '192.42.116.41', vaqt: '2025-02-19 11:44', daraja: "O'rta" },
  { tur: 'Malware yuklash', ip: '77.91.124.89', vaqt: '2025-02-18 09:22', daraja: 'Yuqori' },
];

function yuklabOlishPDF() {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  doc.setFontSize(10);
  doc.setTextColor(138, 146, 166);
  doc.text(`Hisobot sanasi: ${new Date().toLocaleDateString('uz-UZ')}`, 14, 18);

  doc.setFontSize(14);
  doc.setTextColor(50, 55, 89);
  doc.text('Zaifliklar', 14, 28);

  doc.autoTable({
    startY: 34,
    head: [['Zaiflik turi', 'Manba IP', 'Vaqt', 'Xavf darajasi']],
    body: hujumlar.map((h) => [h.tur, h.ip, h.vaqt, h.daraja]),
    theme: 'striped',
    headStyles: { fillColor: [94, 114, 228], textColor: 255, fontStyle: 'bold' },
    styles: { fontSize: 9 },
    margin: { left: 14, right: 14 },
  });

  const finalY = doc.lastAutoTable?.finalY ?? 34;
  doc.setFontSize(9);
  doc.setTextColor(138, 146, 166);
  doc.text(`Jami zaifliklar: ${hujumlar.length} ta. Yuqori xavf: 3 ta.`, 14, finalY + 8);

  doc.save('zaifliklar.pdf');
}

const Report = () => {
  return (
    <main className="flex-1 overflow-auto p-6 bg-[#F4F7FE] dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-[#323C59] dark:text-white mb-6">
        Hisobot
      </h1>
      {/* <p className={`${textClass} mb-6`}>
        Tahlil va hujum haqida hisobotlarni yuklab olish.
      </p> */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* PDF yuklab olish */}
        <div className={cardClass}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#5e72e4]/10 dark:bg-[#5e72e4]/20 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6 text-[#5e72e4]" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold text-[#323C59] dark:text-white text-base">PDF hisobot</h2>
              <p className={`${textClass} mt-0.5`}>Zaifliklar jadvali PDF da</p>
            </div>
            <button
              type="button"
              onClick={yuklabOlishPDF}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5e72e4] text-white font-medium text-sm hover:opacity-90 transition-opacity shrink-0"
            >
              <Download className="w-4 h-4" />
              Yuklab olish
            </button>
          </div>
        </div>

        {/* Zaiflik darajasi */}
        <div className={cardClass}>
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="w-5 h-5 text-[#5e72e4]" />
            <h2 className={cardTitleClass + ' mb-0'}>Zaiflik darajasi</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-50 dark:bg-red-900/20">
              <ShieldAlert className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
              <span className="text-sm font-medium text-red-700 dark:text-red-300">Yuqori:</span>
              <span className="text-sm font-bold text-red-700 dark:text-red-300">3</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-900/20">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="text-sm font-medium text-amber-700 dark:text-amber-300">O‘rta:</span>
              <span className="text-sm font-bold text-amber-700 dark:text-amber-300">2</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-700/50">
              <span className="text-sm font-medium text-[#323C59] dark:text-gray-300">Jami zaiflik:</span>
              <span className="text-sm font-bold text-[#323C59] dark:text-white">5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Zaifliklar jadvali — pastida */}
      <div className={cardClass}>
        <h2 className={cardTitleClass}>Zaifliklar</h2>
        <p className={`${textClass} mb-4`}>
          Aniqlangan zaifliklar: turi, manba IP, vaqt va xavf darajasi.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-600">
                <th className="text-left py-2 pr-3 font-semibold text-[#323C59] dark:text-white">Zaiflik turi</th>
                <th className="text-left py-2 pr-3 font-semibold text-[#323C59] dark:text-white">Manba IP</th>
                <th className="text-left py-2 pr-3 font-semibold text-[#323C59] dark:text-white">Vaqt</th>
                <th className="text-left py-2 font-semibold text-[#323C59] dark:text-white">Xavf darajasi</th>
              </tr>
            </thead>
            <tbody>
              {hujumlar.map((h, i) => (
                <tr key={i} className="border-b border-gray-100 dark:border-gray-700 last:border-0">
                  <td className="py-2.5 pr-3 text-[#323C59] dark:text-white font-medium">{h.tur}</td>
                  <td className="py-2.5 pr-3 text-[#5e72e4] dark:text-[#7c8ef0] font-mono">{h.ip}</td>
                  <td className="py-2.5 pr-3 text-[#8A92A6] dark:text-gray-400">{h.vaqt}</td>
                  <td className="py-2.5">
                    <span
                      className={
                        h.daraja === 'Yuqori'
                          ? 'text-red-600 dark:text-red-400 font-medium'
                          : 'text-amber-600 dark:text-amber-400 font-medium'
                      }
                    >
                      {h.daraja}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default Report;
