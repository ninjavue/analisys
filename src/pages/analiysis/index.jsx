import React, { useState } from 'react';
import {
  Upload,
  ShieldAlert,
  Megaphone,
  CheckCircle,
  Copy,
  FileCode,
  Calendar,
  HardDrive,
} from 'lucide-react';

const cardClass =
  'rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100/80 dark:border-gray-700';
const cardTitleClass = 'text-base font-semibold text-[#323C59] dark:text-white mb-3';
const textClass = 'text-sm text-[#8A92A6] dark:text-gray-400';

// VirusTotal uslubidagi statik tahlil natijalari (frontend)
const TAHLIL_NATIJALARI = {
  faylNomi: 'namuna.exe',
  aniqlashNisbati: { topdi: 3, jami: 15 },
  hash: {
    md5: 'd41d8cd98f00b204e9800998ecf8427e',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    sha1: 'da39a3ee5e6b4b0d3255bfef95601890afd80709',
  },
  faylTafsilotlari: {
    turi: 'Windows executable (PE32)',
    hajmi: '2.4 MB',
    yaratilgan: '18.02.2025 09:15',
    oxirgiTahrir: '19.02.2025 11:22',
  },
  statikXususiyatlar: {
    opcodeNusxalari: 'Shubhali nusxalar: 2 ta (shifrlash, registry o‘zgartirish)',
    apiImportlari: 'kernel32.dll (CreateFileW, WriteFile), advapi32.dll (RegSetValueExW)',
    entropiya: '7.82 (yuqori — mumkin shifrlangan bo‘lagi bor)',
    qatorlar: '1,240 ta; shubhali: "*.encrypted", "ransom note"',
  },
  tahlilchilar: [
    { nomi: 'AI Tahlilchi', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'Ransomware Detektor', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'Adware Skanner', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'Signature Engine', natija: 'Shubhali: Win32.Generic', rang: 'sariq' },
    { nomi: 'Heuristic Tahlil', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'Yara Qoidalar', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'Sandbox Tahlil', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'Tarmoq Analiz', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'Statik Tahlil', natija: 'Shubhali xatti-harakat', rang: 'sariq' },
    { nomi: 'ML Model', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'Hash Tekshiruv', natija: 'Ma\'lumotlar bazasida yo‘q', rang: 'yashil' },
    { nomi: 'Packager Aniqlash', natija: 'UPX (qadoqlangan)', rang: 'sariq' },
    { nomi: 'Import Tahlil', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'String Tahlil', natija: 'Zararsiz', rang: 'yashil' },
    { nomi: 'Entropiya Tahlil', natija: 'Yuqori entropiya — kuzatish kerak', rang: 'sariq' },
  ],
  aiNatija: {
    zararkunandalikEhtimoli: 18,
    tasnif: 'Zararsiz',
    izoh: 'Ba\'zi tahlilchilar shubha bildirdi. Qadoqlangan fayl; qayta skanerlash tavsiya etiladi.',
  },
};

function HashQator({ label, qiymat }) {
  const [nusxalandi, setNusxalandi] = useState(false);
  const nusxala = () => {
    navigator.clipboard?.writeText(qiymat);
    setNusxalandi(true);
    setTimeout(() => setNusxalandi(false), 1500);
  };
  return (
    <div className="flex flex-wrap items-center gap-2 py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
      <span className="text-sm font-medium text-[#323C59] dark:text-white w-20 shrink-0">{label}</span>
      <code className="text-xs text-[#5e72e4] dark:text-[#7c8ef0] font-mono break-all flex-1 min-w-0">
        {qiymat}
      </code>
      <button
        type="button"
        onClick={nusxala}
        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-[#8A92A6] dark:text-gray-400 shrink-0"
        title="Nusxalash"
      >
        <Copy className="w-4 h-4" />
      </button>
      {nusxalandi && <span className="text-xs text-green-600 dark:text-green-400">Nusxalandi</span>}
    </div>
  );
}

const Analiysis = () => {
  const [file, setFile] = useState(null);
  const [tahlilBajarildi, setTahlilBajarildi] = useState(false);

  const tahlilniBoshlash = () => {
    if (!file) return;
    setTahlilBajarildi(true);
  };

  const r = TAHLIL_NATIJALARI;
  const nisbatMatn = `${r.aniqlashNisbati.topdi}/${r.aniqlashNisbati.jami} tahlilchi zarar yoki shubha topdi`;

  return (
    <main className="flex-1 overflow-auto p-6 bg-[#F4F7FE] dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-[#323C59] dark:text-white mb-2">
        Fayl analiz
      </h1>
      <p className={`${textClass} mb-6`}>
        Faylni yuklang va tahlilni bosing. Natijalar VirusTotal uslubida ko‘rsatiladi.
      </p>

      {/* Fayl yuklash va tahlilni boshlash */}
      <div className={cardClass + ' mb-6'}>
        <h2 className={cardTitleClass}>Fayl yuklash</h2>
        <p className={`${textClass} mb-3`}>
          EXE, DLL, DOC, APK va boshqa formatlarni qo‘llab-quvvatlaymiz.
        </p>
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
          <Upload className="w-10 h-10 text-[#8A92A6] dark:text-gray-400 mb-2" />
          <span className={textClass}>
            {file ? file.name : 'Faylni shu yerga torting yoki bosing'}
          </span>
          <input
            type="file"
            className="hidden"
            accept=".exe,.dll,.doc,.docx,.apk,.pdf"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setTahlilBajarildi(false);
            }}
          />
        </label>
        {file && (
          <button
            type="button"
            onClick={tahlilniBoshlash}
            className="mt-4 px-5 py-2.5 rounded-xl bg-[#5e72e4] text-white font-medium text-sm hover:opacity-90 transition-opacity"
          >
            Tahlilni boshlash
          </button>
        )}
      </div>

      {tahlilBajarildi && (
        <>
          {/* Aniqlash nisbati — VirusTotal uslubida yuqorida */}
          <div className={cardClass + ' mb-6'}>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <FileCode className="w-6 h-6 text-[#5e72e4]" />
                <span className="font-semibold text-[#323C59] dark:text-white text-lg">{r.faylNomi}</span>
              </div>
              <div
                className={
                  r.aniqlashNisbati.topdi > 0
                    ? 'px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 font-medium'
                    : 'px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 font-medium'
                }
              >
                {nisbatMatn}
              </div>
            </div>
          </div>

          {/* Hashlar */}
          <div className={cardClass + ' mb-6'}>
            <h2 className={cardTitleClass}>Hashlar</h2>
            <p className={textClass + ' mb-3'}>Fayl identifikatori; VirusTotal va boshqa tizimlarda qidirish mumkin.</p>
            <HashQator label="MD5" qiymat={r.hash.md5} />
            <HashQator label="SHA-256" qiymat={r.hash.sha256} />
            <HashQator label="SHA-1" qiymat={r.hash.sha1} />
          </div>

          {/* Fayl tafsilotlari */}
          <div className={cardClass + ' mb-6'}>
            <h2 className={cardTitleClass}>Fayl tafsilotlari</h2>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-[#5e72e4] shrink-0" />
                <span className="text-[#8A92A6] dark:text-gray-400">Turi:</span>
                <span className="text-[#323C59] dark:text-white">{r.faylTafsilotlari.turi}</span>
              </li>
              <li className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-[#5e72e4] shrink-0" />
                <span className="text-[#8A92A6] dark:text-gray-400">Hajmi:</span>
                <span className="text-[#323C59] dark:text-white">{r.faylTafsilotlari.hajmi}</span>
              </li>
              <li className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#5e72e4] shrink-0" />
                <span className="text-[#8A92A6] dark:text-gray-400">Yaratilgan:</span>
                <span className="text-[#323C59] dark:text-white">{r.faylTafsilotlari.yaratilgan}</span>
              </li>
              <li className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#5e72e4] shrink-0" />
                <span className="text-[#8A92A6] dark:text-gray-400">Oxirgi tahrir:</span>
                <span className="text-[#323C59] dark:text-white">{r.faylTafsilotlari.oxirgiTahrir}</span>
              </li>
            </ul>
          </div>

          {/* Tahlilchi natijalari — VirusTotal jadval */}
          <div className={cardClass + ' mb-6'}>
            <h2 className={cardTitleClass}>Tahlilchi natijalari</h2>
            <p className={textClass + ' mb-4'}>
              Har bir tahlilchi (engine) faylni alohida tekshiradi. Natija: zararsiz yoki aniqlangan zarar nomi.
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F4F7FE] dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-600">
                    <th className="text-left py-3 px-4 font-semibold text-[#323C59] dark:text-white">Tahlilchi</th>
                    <th className="text-left py-3 px-4 font-semibold text-[#323C59] dark:text-white">Natija</th>
                  </tr>
                </thead>
                <tbody>
                  {r.tahlilchilar.map((t, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-100 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="py-2.5 px-4 text-[#323C59] dark:text-white">{t.nomi}</td>
                      <td className="py-2.5 px-4">
                        <span
                          className={
                            t.rang === 'yashil'
                              ? 'text-green-600 dark:text-green-400'
                              : t.rang === 'qizil'
                                ? 'text-red-600 dark:text-red-400'
                                : 'text-amber-600 dark:text-amber-400'
                          }
                        >
                          {t.natija}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Statik xususiyatlar */}
          <div className={cardClass + ' mb-6'}>
            <h2 className={cardTitleClass}>Statik xususiyatlar</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <span className="text-[#8A92A6] dark:text-gray-400 block mb-0.5">Opcode nusxalari</span>
                <span className="text-[#323C59] dark:text-white">{r.statikXususiyatlar.opcodeNusxalari}</span>
              </li>
              <li>
                <span className="text-[#8A92A6] dark:text-gray-400 block mb-0.5">API importlari</span>
                <span className="text-[#323C59] dark:text-white font-mono text-xs break-all">{r.statikXususiyatlar.apiImportlari}</span>
              </li>
              <li>
                <span className="text-[#8A92A6] dark:text-gray-400 block mb-0.5">Entropiya</span>
                <span className="text-[#323C59] dark:text-white">{r.statikXususiyatlar.entropiya}</span>
              </li>
              <li>
                <span className="text-[#8A92A6] dark:text-gray-400 block mb-0.5">Qatorlar (strings)</span>
                <span className="text-[#323C59] dark:text-white">{r.statikXususiyatlar.qatorlar}</span>
              </li>
            </ul>
          </div>

          {/* AI tahlil natijasi */}
          <div className={cardClass}>
            <h2 className={cardTitleClass}>AI tahlil natijasi</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="p-3 rounded-xl bg-[#F4F7FE] dark:bg-gray-700/50">
                <p className={textClass}>Zararkunandalik ehtimoli</p>
                <p className="text-2xl font-bold text-[#323C59] dark:text-white">{r.aiNatija.zararkunandalikEhtimoli}%</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F7FE] dark:bg-gray-700/50">
                <p className={textClass}>Tasnif</p>
                <p className="text-lg font-bold text-green-600 dark:text-green-400">{r.aiNatija.tasnif}</p>
              </div>
            </div>
            <p className={textClass + ' mb-2'}>Tavsif:</p>
            <p className="text-sm text-[#323C59] dark:text-white">{r.aiNatija.izoh}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" /> Ransomware
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 text-sm flex items-center gap-1.5">
                <Megaphone className="w-4 h-4" /> Adware
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-sm flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" /> Zararsiz
              </span>
            </div>
          </div>
        </>
      )}
    </main>
  );
};

export default Analiysis;
