import React from 'react';
import { Crosshair, Shield, Globe } from 'lucide-react';

const cardClass =
  'rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100/80 dark:border-gray-700';
const cardTitleClass = 'text-base font-semibold text-[#323C59] dark:text-white mb-3';
const textClass = 'text-sm text-[#8A92A6] dark:text-gray-400';

// Soxta VirusTotal natijasi
const VIRUSTOTAL_NATIJA = {
  hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  aniqlash: '3 / 72',
  sana: '19.02.2025',
  tahlilchilar: [
    { nomi: 'Microsoft', natija: 'Zararsiz' },
    { nomi: 'Kaspersky', natija: 'Zararsiz' },
    { nomi: 'ESET', natija: 'Shubhali' },
    { nomi: 'McAfee', natija: 'Zararsiz' },
    { nomi: 'Symantec', natija: 'Zararsiz' },
  ],
};

// Soxta MITRE ATT&CK mapping
const MITRE_ATTACK = [
  { taktika: 'T1547 - Boot yoki Logon Autostart', texnika: 'Registry Run Keys', xavf: "O'rta" },
  { taktika: 'T1059 - Command va Scripting Interpreter', texnika: 'PowerShell', xavf: 'Yuqori' },
  { taktika: 'T1071 - Application Layer Protocol', texnika: 'Web Protocols', xavf: "O'rta" },
  { taktika: 'T1486 - Data Encrypted for Impact', texnika: 'Ransomware', xavf: 'Yuqori' },
  { taktika: 'T1490 - Inhibit System Recovery', texnika: 'Shadow Copy o\'chirish', xavf: 'Yuqori' },
];

// Soxta global threat feed
const GLOBAL_THREAT_FEED = [
  { sana: '19.02.2025', ip: '185.220.101.42', tur: 'Ransomware C2', mintaqa: 'Yevropa', xavf: 'Yuqori' },
  { sana: '19.02.2025', ip: '91.192.84.11', tur: 'Adware server', mintaqa: 'Yevropa', xavf: "O'rta" },
  { sana: '18.02.2025', ip: '45.33.32.156', tur: 'Phishing', mintaqa: 'Shimoliy Amerika', xavf: 'Yuqori' },
  { sana: '18.02.2025', ip: '192.42.116.41', tur: 'Tor exit node', mintaqa: '—', xavf: "O'rta" },
  { sana: '17.02.2025', ip: '77.91.124.89', tur: 'Malware distribution', mintaqa: 'Osiyo', xavf: 'Yuqori' },
];

const Threat = () => {
  return (
    <main className="flex-1 overflow-auto p-6 bg-[#F4F7FE] dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-[#323C59] dark:text-white mb-2">
        Tahdidlar
      </h1>
      <p className={`${textClass} mb-6`}>
        VirusTotal, MITRE ATT&CK va global tahdid ma'lumotlari.
      </p>

      {/* VirusTotal API — soxta natija */}
      <div className={cardClass + ' mb-6'}>
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-5 h-5 text-[#5e72e4]" />
          <h2 className={cardTitleClass + ' mb-0'}>VirusTotal API</h2>
        </div>
        <p className={textClass + ' mb-3'}>Hash va fayl tekshiruvi — soxta natija.</p>
        <div className="p-3 rounded-xl bg-[#F4F7FE] dark:bg-gray-700/50 mb-4">
          <p className={textClass + ' mb-1'}>SHA-256</p>
          <p className="font-mono text-xs text-[#5e72e4] dark:text-[#7c8ef0] break-all">{VIRUSTOTAL_NATIJA.hash}</p>
        </div>
        <div className="flex flex-wrap gap-4 mb-4">
          <div>
            <p className={textClass}>Aniqlash</p>
            <p className="font-bold text-[#323C59] dark:text-white">{VIRUSTOTAL_NATIJA.aniqlash} tahlilchi zarar topdi</p>
          </div>
          <div>
            <p className={textClass}>So‘nggi tekshiruv</p>
            <p className="font-semibold text-[#323C59] dark:text-white">{VIRUSTOTAL_NATIJA.sana}</p>
          </div>
        </div>
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Tahlilchi</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Natija</th>
              </tr>
            </thead>
            <tbody>
              {VIRUSTOTAL_NATIJA.tahlilchilar.map((t, i) => (
                <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                  <td className="py-2 px-3 text-[#323C59] dark:text-white">{t.nomi}</td>
                  <td className="py-2 px-3">
                    <span className={t.natija === 'Zararsiz' ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}>
                      {t.natija}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MITRE ATT&CK mapping */}
      <div className={cardClass + ' mb-6'}>
        <div className="flex items-center gap-2 mb-3">
          <Crosshair className="w-5 h-5 text-[#5e72e4]" />
          <h2 className={cardTitleClass + ' mb-0'}>MITRE ATT&CK mapping</h2>
        </div>
        <p className={textClass + ' mb-4'}>Tahdid texnikasi va taktikasi — aniqlangan belgilar (soxta).</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Taktika / ID</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Texnika</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Xavf</th>
              </tr>
            </thead>
            <tbody>
              {MITRE_ATTACK.map((row, i) => (
                <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                  <td className="py-2 px-3 text-[#323C59] dark:text-white font-mono text-xs">{row.taktika}</td>
                  <td className="py-2 px-3 text-[#323C59] dark:text-white">{row.texnika}</td>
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

      {/* Global threat feed */}
      <div className={cardClass}>
        <div className="flex items-center gap-2 mb-3">
          <Globe className="w-5 h-5 text-[#5e72e4]" />
          <h2 className={cardTitleClass + ' mb-0'}>Global threat feed</h2>
        </div>
        <p className={textClass + ' mb-4'}>Dunyo bo‘yicha so‘nggi tahdidlar (soxta ma’lumot).</p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-600">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F4F7FE] dark:bg-gray-700/50">
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Sana</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">IP</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Turi</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Mintaqa</th>
                <th className="text-left py-2 px-3 font-semibold text-[#323C59] dark:text-white">Xavf</th>
              </tr>
            </thead>
            <tbody>
              {GLOBAL_THREAT_FEED.map((row, i) => (
                <tr key={i} className="border-t border-gray-100 dark:border-gray-700">
                  <td className="py-2 px-3 text-[#8A92A6] dark:text-gray-400">{row.sana}</td>
                  <td className="py-2 px-3 font-mono text-[#5e72e4] dark:text-[#7c8ef0]">{row.ip}</td>
                  <td className="py-2 px-3 text-[#323C59] dark:text-white">{row.tur}</td>
                  <td className="py-2 px-3 text-[#323C59] dark:text-white">{row.mintaqa}</td>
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
    </main>
  );
};

export default Threat;
