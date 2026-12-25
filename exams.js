/* ===== শুধু এই ফাইলটা বদলাবেন =====
   date: "বছর-মাস-দিন" | time: ২৪ ঘণ্টার হিসাবে (বাংলাদেশ সময়), জানা না থাকলে "" */
const UNIS = {
  du:  { bn: "ঢাকা বিশ্ববিদ্যালয়", en: "University of Dhaka" },
  ju:  { bn: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয়", en: "Jahangirnagar University" },
  jnu: { bn: "জগন্নাথ বিশ্ববিদ্যালয়", en: "Jagannath University" },
  ru:  { bn: "রাজশাহী বিশ্ববিদ্যালয়", en: "University of Rajshahi" },
};
/* রেজাল্ট: by = সম্ভাব্য শেষ তারিখ, প্রকাশ হলে out: true যোগ করুন */
const DU = "https://admission.eis.du.ac.bd";
const EXAMS = [
  { uni: "du",  unit: "A", date: "2026-12-12", time: "11:00", result: { by: "2027-01-09", url: DU } },
  { uni: "du",  unit: "B", date: "2026-12-19", time: "11:00", result: { by: "2027-01-19", url: DU } },
  { uni: "ju",  unit: "E", date: "2027-01-11", time: "15:15" },
  { uni: "ju",  unit: "B", date: "2027-01-14", time: "13:50" },
  { uni: "jnu", unit: "B", date: "2027-01-15", time: "10:00" },
  { uni: "ju",  unit: "C (Male)", date: "2027-01-18", time: "09:00" },
  { uni: "jnu", unit: "D", date: "2027-01-23", time: "10:00" },
  { uni: "ru",  unit: "A", date: "2027-02-20", time: "11:00",
    note: { bn: "দুই শিফট: সকাল ১১টা বা দুপুর ২টা। প্রবেশপত্রে নিজেরটা দেখে নিন।", en: "Two shifts: 11 AM or 2 PM. Check yours on the admit card." } },
];

/* মানবণ্টন: ২৪ ডিসেম্বর ২০২৬-এ অনলাইনে পাওয়া অনানুষ্ঠানিক সূত্র থেকে। বিজ্ঞপ্তির সাথে মিলিয়ে নিন। */
const JU = { marks: 90, q: 80, min: 55, neg: 0.2, src: "https://oddhoyonai.com/universities/jahangirnagar-university" };
const INFO = {
  "ju:E": { ...JU, subjects: [["বাংলা","Bangla",22.5],["ইংরেজি","English",22.5],["হিসাববিজ্ঞান / গণিত ও Analytical Ability","Accounting / Maths & Analytical Ability",22.5],["ব্যবস্থাপনা / ব্যবসায় সাধারণ জ্ঞান","Management / Business GK",22.5]] },
  "ju:B": { ...JU, subjects: [["বাংলা","Bangla",22.5],["ইংরেজি","English",22.5],["সাধারণ গণিত","General Maths",22.5],["সাধারণ জ্ঞান","General Knowledge",16.875],["যৌক্তিক বিশ্লেষণ","Logical Analysis",5.625]] },
  "ju:C (Male)": { ...JU },
  "jnu:B": { marks: 72, q: 96, min: 60, src: "https://shikshasangbad.com/admission/25432/" },
  "jnu:D": { marks: 72, q: 96, min: 60, src: "https://smartsohay.com/admission/jnu/unit-d", subjects: [["বাংলা","Bangla",24],["ইংরেজি","English",24],["গণিত (Intelligence) ও সাধারণ জ্ঞান","Maths (Intelligence) & GK",24]] },
  "ru:A": { marks: 100, q: 80, min: 60, neg: 0.25, src: "https://universityadmission.bd/ru/admission-circular/", subjects: [["বাংলা","Bangla",35],["ইংরেজি","English",35],["সাধারণ জ্ঞান","General Knowledge",30]] },
};

/* বাড়তি তথ্য। যা জানবেন, যোগ করুন:
   seats, applicants, calc: true/false, banned: {bn,en}, admit: {from:"2026-12-25", to:""}
   রেজাল্টের পরের তারিখ ও ফি: EXAMS-এর result-এ choiceBy, admitBy, fee */
const add = (k, o) => INFO[k] = { src: DU, ...INFO[k], ...o };
add("jnu:B", { seats: 825 });
add("jnu:D", { seats: 635 });
for (const k of ["ju:E", "ju:B", "ju:C (Male)"]) add(k, { admit: { from: "2026-12-25" } });
add("ju:B", { seats: 396 });

/* জাবির প্রবেশপত্র থেকে */
for (const k of ["ju:E", "ju:B", "ju:C (Male)"]) add(k, {
  min: 60, calc: false, admit: { from: "2026-12-25", untilExam: true },
  banned: { bn: "ক্যালকুলেটর, মোবাইল, ঘড়ি, যেকোনো ডিভাইস", en: "Calculator, phone, watch, any device" },
  rules: {
    bn: ["প্রবেশপত্র অবশ্যই রঙিন প্রিন্ট", "প্রবেশপত্রের মূল কপি ও SSC/সমমানের মূল রেজিস্ট্রেশন কার্ড সাথে রাখুন", "সাধারণ বলপেন আনুন", "শুরুর অন্তত ১০ মিনিট আগে হলে ঢুকুন", "সময় দেখার ঘড়ি হলে থাকবে", "ভর্তির পরের কাজেও প্রবেশপত্র লাগবে"],
    en: ["Print the admit card in colour", "Bring the original admit card and original SSC registration card", "Bring an ordinary ballpoint pen", "Enter at least 10 minutes early", "A clock is provided in the hall", "Keep the admit card for admission steps later"]
  }
});
