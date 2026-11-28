<a href="https://avishay.co.il" target="_blank" rel="noopener">
  <img src=".github/brand/hero.png" alt="Avishay Bar — Security // AI // Engineering. Secure the AI you build, and the AI you run." width="100%" />
</a>

---

<div align="center">

# 📐 מחשבון זכויות בנייה — מתחם 13 חדרה

**כמה זכויות מגורים, מסחר ותעסוקה מגיעות לכם — לפי השם שלכם או לפי שבר הזכות במגרש**

לפי טבלאות האיזון וההקצאה של תכנית 302-1306018 (מתחם 13, חדרה) — הגרסה המופקדת ועדכון סעיף 106(ב)

[![Deploy](https://github.com/avishayil/compound-13-tables/actions/workflows/deploy.yml/badge.svg)](https://github.com/avishayil/compound-13-tables/actions/workflows/deploy.yml)
[![License: All rights reserved](https://img.shields.io/badge/license-All%20rights%20reserved-b91c1c?style=flat-square)](LICENSE)
[![Privacy: runs in your browser](https://img.shields.io/badge/privacy-runs%20in%20your%20browser-15803d?style=flat-square)](#-פרטיות)
[![Made by Avishay Bar](https://img.shields.io/badge/made%20by-Avishay%20Bar-0f172a?style=flat-square)](https://avishay.co.il)

### [▶ לפתיחת המחשבון](https://avishay.co.il/compound-13-tables/)

<img src="docs/images/calculator.png" alt="המחשבון: בחירת גרסת הטבלאות, הזנת מגרש ושבר, וטבלת תוצאות עם שטח מגורים, זכות רעיונית לדירה ושווי יחסי" width="820" />

</div>

> [!WARNING]
> החישוב הוא חישוב אריתמטי יחסי לפי הנתונים בטבלאות בלבד. הוא אינו שומה, ייעוץ משפטי, ייעוץ תכנוני או אישור תכנוני. יש לאמת מול המסמכים הרשמיים באתר [מבא״ת](https://mavat.iplan.gov.il/SV4/1/3005361928/310).

## ✨ מה המחשבון עושה

- **לפי שם** — מקלידים שם מלא או מספר ת.ז. כפי שמופיעים בטבלאות, והמחשבון מוצא את כל המגרשים והשברים שלכם ומסכם אותם. אפשר להוסיף כמה בעלים (למשל בני זוג).
- **לפי שבר** — בוחרים מגרש ומקלידים את השבר (למשל `1/250` או `2353/100000`); אפשר כמה שורות.
- **שתי גרסאות של הטבלאות** — המופקדת (יוני 2026) והעדכון לפי סעיף 106(ב) (נובמבר 2026), שבו חלק מהמגרשים פוצלו (למשל 40A ו-40B). בחיפוש לפי שם מוצגת גם השוואה בין הגרסאות.
- **התוצאה** — לכל שורה ובסך הכול: שטח המגורים (מ״ר), זכות רעיונית לדירה, מסחר ותעסוקה, ושווי יחסי (₪) לפי שווי המגרש בטבלת השמאי. ייצוא ל-CSV.
- **מקורות פתוחים לבדיקה** — טבלאות המגרשים (PDF ו-CSV) ותשריט המצב המוצע מקושרים מתחתית הדף.

## 🔒 פרטיות

הכול רץ בדפדפן — אין שרת ואין שליחת נתונים. שמות ומספרי זהות לא נשמרים בריפו ולא באתר בטקסט גלוי: לכל בעלים נשמרת רק חתימת SHA-256 של השם ושל מספר הזהות המנורמלים, והחיפוש משווה את מה שהקלדתם לחתימות האלה בדפדפן. מסמכי המקור עם השמות (`sources/`, `to-review/`) נשארים מקומית ומחוץ לגיט.

## 🧾 הנתונים

| | מופקדת (v1) | עדכון 106(ב) (v2) |
|---|---|---|
| מגרשים | 52 | 58 |
| שורות בעלים (חתימות) | 818 | 505 |
| מקור המגרשים | עמ׳ 67 במסמך העקרונות | עמ׳ 98–100 (הוקלד מתמונת טבלת השמאי) |

- `public/data/v{1,2}/plots.csv` — מגרש, שטח, ייעוד, שטח מגורים, יח״ד, מסחר ותעסוקה, שווי המגרש.
- `public/data/v{1,2}/owners.csv` — חתימות בעלים, מגרש ושבר.
- כל גרסה נבדקת בחילוץ: סכום השברים בכל מגרש = 1 בדיוק, שבר × שווי המגרש = שווי הזכות המודפס, ושורות הסיכום תואמות ([`scripts/validate_plots.py`](scripts/validate_plots.py), [`scripts/extract_owners_v2.py`](scripts/extract_owners_v2.py)).

נתוני המגרשים משמשים גם את [סימולטור העסקאות לחלקה 33](https://github.com/avishayil/10027-33).

## 🛠️ הרצה מקומית

```bash
npm install
npm run dev      # http://localhost:5173/compound-13-tables/
npm test         # vitest + בדיקות Python לקריאת המספרים מהטבלאות
npm run build    # dist/
```

חילוץ מחדש של נתוני הבעלים (דורש את מסמכי המקור המקומיים ו-`pdfplumber`):

```bash
python3 -I scripts/extract_owners_v2.py
python3 -I scripts/validate_plots.py
```

## 🚀 פרסום

בכל דחיפה ל-`main` רץ [`deploy.yml`](.github/workflows/deploy.yml): בדיקות, build ופרסום ל-GitHub Pages.

<details>
<summary>מבנה הקוד</summary>

```
src/
├── App.tsx              # הוראות, בחירת גרסה, לפי שם / לפי שבר, תוצאות
├── components/          # OwnerPicker, RightsForm, ResultsTable, VersionCompare, Credit
├── data/                # טעינת הגרסאות, מגרשים ובעלים
└── lib/                 # חישוב, קריאת CSV, hashing, ייצוא
scripts/                 # חילוץ ואימות הטבלאות מה-PDF (Python)
public/data/             # v1, v2 — מגרשים (PDF + CSV) ובעלים (חתימות)
public/maps/             # תשריט מצב מוצע (106(ב))
```

</details>

## 👤 קרדיט

נבנה ומתוחזק על ידי **[אבישי בר (Avishay Bar)](https://avishay.co.il)** · [GitHub](https://github.com/avishayil)

כל שימוש מותר, ציטוט או שיתוף של תוצאות מחייב קרדיט ברור: **"אבישי בר — avishay.co.il"**.

## ⚖️ רישיון

© 2026 Avishay Bar. **All rights reserved.** זו לא תוכנה בקוד פתוח: מותר לצפות בקוד ולהשתמש באתר לצורך אישי, וכל העתקה, שינוי, הפצה, אירוח או שימוש מסחרי דורשים אישור מראש ובכתב — תמיד עם קרדיט. מסמכי התכנית הרשמיים כפופים לתנאים של הגופים שפרסמו אותם. ראו [LICENSE](LICENSE).
