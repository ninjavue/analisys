import React from 'react';
import { XCircle, Archive, Unplug, RotateCcw, Info } from 'lucide-react';

const cardClass =
  'rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-[0_4px_10px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-100/80 dark:border-gray-700';
const cardTitleClass = 'text-base font-semibold text-[#323C59] dark:text-white mb-3';
const textClass = 'text-sm text-[#8A92A6] dark:text-gray-400';

const actions = [
  {
    icon: XCircle,
    label: "Jarayonni o'chirish",
    desc: "Zararkunanda jarayonlarni to'xtatish",
    qanday: "Tizim zarar yetkazayotgan jarayonning PID (Process ID) ni aniqlaydi va operatsion tizimga ushbu jarayonni to'xtatish buyrug'ini yuboradi (masalan, Windows da TerminateProcess). Jarayon barcha resurslarni bo'shatadi va xotira dan o'chiriladi.",
    qachon: "Ransomware, malware yoki shubhali dastur ishga tushganda va real vaqtda faol bo'layotganida. Dinamik tahlil yoki real vaqt monitoring orqali aniqlangan zarar yetkazuvchi jarayonlar uchun.",
    misol: "namuna.exe (PID 4520) zarar sifatida belgilangan → tizim jarayonni to'xtatadi → keyingi qadam: faylni karantin qilish tavsiya etiladi.",
  },
  {
    icon: Archive,
    label: 'Fayllarni karantin qilish',
    desc: "Shubhali fayllarni xavfsiz joyga ko'chirish",
    qanday: "Fayl shifrlangan (masalan, AES) alohida katalogga ko'chiriladi va asl joyda o'chiriladi yoki bloklanadi. Karantin papkasiga faqat tizim/antivirus kirishi mumkin; foydalanuvchi dasturlari faylni ishga tushira olmaydi. Keyinchalik faylni tahlil qilish yoki o'chirish mumkin.",
    qachon: "Statik yoki dinamik tahlilda zarar/malware aniqlangan fayllar, shuningdek shubhali yuklamalar (download) uchun. Ransomware encoder, dropper yoki adware fayllari karantin qilinadi.",
    misol: "C:\\Users\\...\\namuna.exe → karantin papkasi (masalan, C:\\ProgramData\\Security\\Quarantine\\) ga ko'chiriladi, asl fayl o'chiriladi, kirish cheklanadi.",
  },
  {
    icon: Unplug,
    label: 'Tarmoq izolyatsiyasi',
    desc: "Zarar yetkazuvchi tarmoq ulanishlarini uzish",
    qanday: "Zarar yetkazuvchi IP yoki domenlarga chiqadigan socket ulanishlari aniqlanadi; tizim (firewall qoidalari yoki tarmoq interfeysini vaqtincha o'chirish orqali) shu ulanishlarni bloklaydi. C2 (Command & Control) serveriga aloqa uziladi, ma'lumot o'g'irlash va keylogger trafigi to'xtatiladi.",
    qachon: "Tarmoq tahlilida shubhali IP/port (masalan, VirusTotal da zarar deb belgilangan) ga ulanish aniqlanganda. Ransomware to'lov sahifasiga, adware reklama serveriga yoki botnet C2 ga ulanishni uzish uchun.",
    misol: "185.220.101.42:443 ga TCP ulanish aniqlangan → firewall qoidasi qo'shiladi → keyingi so'rovlar bloklanadi; mavjud ulanish uziladi.",
  },
  {
    icon: RotateCcw,
    label: "Registrni qayta tiklash",
    desc: "O'zgartirilgan registry qiymatlarini tiklash",
    qanday: "Windows Registry da malware o'zgartirgan kalitlar (masalan, Run, RunOnce, Winlogon) oldingi xavfsiz qiymatga qaytariladi yoki zarar kiritgan yozuvlar o'chiriladi. Avvalo zaxira (backup) yoki standart sozlamalar bazasidan foydalaniladi; kritik tizim kalitlari buzilmasligi uchun whitelist/blacklist qo'llaniladi.",
    qachon: "Dinamik tahlil yoki forensik tahlilda registrda shubhali o'zgarishlar (autostart qo'shilishi, shell o'zgartirish va h.k.) aniqlanganda. Ransomware yoki trojan persistance (qayta ishga tushish) ni olib tashlash uchun.",
    misol: "HKLM\\...\\Run da 'Namuna' = 'C:\\malware.exe' qo'shilgan → bu yozuv o'chiriladi yoki asl (bo'sh) holatiga qaytariladi → tizim qayta yuklanganda zarar avtomatik ishga tushmaydi.",
  },
];

const Prevention = () => {
  return (
    <main className="flex-1 overflow-auto p-6 bg-[#F4F7FE] dark:bg-gray-900">
      <h1 className="text-2xl font-bold text-[#323C59] dark:text-white mb-2">
        Oldini olish
      </h1>
      <p className={`${textClass} mb-6`}>
        Aniqlangan tahdidlarga qarshi avtomatik choralar.
      </p>

      <div className={cardClass + ' mb-6'}>
        <h2 className={cardTitleClass}>Avtomatik choralar</h2>
        <p className={textClass + ' mb-4'}>
          Quyidagi harakatlar tizim orqali bajarilishi mumkin (integratsiya qilinganda aktiv bo‘ladi). Har bir chorani chuqurroq tushunish uchun qo‘shimcha ma’lumotlar keltirilgan.
        </p>
      </div>

      <div className="space-y-6">
        {actions.map(({ icon: Icon, label, desc, qanday, qachon, misol }) => (
          <div key={label} className={cardClass}>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#5e72e4]/10 dark:bg-[#5e72e4]/20 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#5e72e4]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#323C59] dark:text-white text-lg">{label}</h3>
                <p className={`${textClass} mt-0.5`}>{desc}</p>
              </div>
            </div>
            <div className="space-y-3 pl-0 sm:pl-[52px]">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#5e72e4] dark:text-[#7c8ef0] uppercase tracking-wide mb-1">
                  <Info className="w-3.5 h-3.5" /> Qanday ishlaydi
                </p>
                <p className={textClass}>{qanday}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#5e72e4] dark:text-[#7c8ef0] uppercase tracking-wide mb-1">
                  Qachon qo‘llanadi
                </p>
                <p className={textClass}>{qachon}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#323C59] dark:text-gray-300 uppercase tracking-wide mb-1">
                  Misol
                </p>
                <p className="text-sm text-[#323C59] dark:text-white bg-[#F4F7FE] dark:bg-gray-700/50 rounded-lg px-3 py-2 font-mono text-xs border border-gray-100 dark:border-gray-600">
                  {misol}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Prevention;
