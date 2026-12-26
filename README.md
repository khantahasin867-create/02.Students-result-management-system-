 # 🎓 ResultHub

> **Enter the marks. Get the GPA. Print the marksheet.**<br>
> A students result management system that runs entirely in your browser.

`HTML5` · `CSS3` · `Vanilla JavaScript` · `LocalStorage`

---

### 🪪 Sample Report Card

```text
┌──────────────────────────────────────────────┐
│  RESULTHUB ACADEMIC MARKSHEET                │
│  Annual Exam 2026                            │
├──────────────────────────────────────────────┤
│  Name : Arif Hossain          Roll : 101     │
│  Class: Class 10        Section : Science-A  │
├─────────────────┬─────────┬─────────┬────────┤
│  Subject        │  Marks  │  Grade  │   GP   │
├─────────────────┼─────────┼─────────┼────────┤
│  Bangla         │   82    │   A+    │  5.00  │
│  English        │   78    │   A     │  4.00  │
│  Mathematics    │   91    │   A+    │  5.00  │
│  Science        │   86    │   A+    │  5.00  │
│  ICT            │   90    │   A+    │  5.00  │
├─────────────────┴─────────┴─────────┴────────┤
│  Total: 427/500   GPA: 4.80   Grade: A       │
│  Result: PASSED                              │
└──────────────────────────────────────────────┘
```

## ⚡ Quick Start

```bash
git clone https://github.com/khantahasin867-create/02.Students-result-management-system-.git
cd 02.Students-result-management-system-
```

Open `index.html` in your browser. That's it.

## 🧩 What's Inside

<details open>
<summary><b>📊 Dashboard</b></summary>

Total students, passed and failed results, average GPA, and the top 5 results.
</details>

<details>
<summary><b>👨‍🎓 Student Management</b></summary>

Add, edit, delete, and search students by name, roll, or class.
</details>

<details>
<summary><b>📝 Results</b></summary>

Add, edit, and delete marks. Search by name or roll, and filter by Passed or Failed.
</details>

<details>
<summary><b>🖨️ Marksheet</b></summary>

Pick a result and print its subject-wise grade sheet.
</details>

<details>
<summary><b>🎯 Grading Rules (5.00 scale)</b></summary>

| Marks | 80+ | 70–79 | 60–69 | 50–59 | 40–49 | 33–39 | Below 33 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Grade** | A+ | A | A- | B | C | D | F |
| **Point** | 5.0 | 4.0 | 3.5 | 3.0 | 2.0 | 1.0 | 0.0 |

GPA is the average of five subjects. Failing any one subject gives a GPA of 0.00.
</details>

## 🗂️ Project Structure

```text
├── index.html
├── css/style.css
└── js/
    ├── storage.js
    └── app.js
```

> [!NOTE]
> Data is saved only in your browser. Clearing browser data removes it.

---

<p align="right">Made by <a href="https://github.com/khantahasin867-create">@khantahasin867-create</a></p>
