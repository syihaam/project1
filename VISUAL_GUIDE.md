# 🎨 Visual Guide - Yearbook App

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│                      NAVBAR                              │
│  🎓 Yearbook 2026    |    Kenangan Terindah Bersama     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                   HEADER SECTION                         │
│                                                          │
│                   Profil Siswa                           │
│        Temukan teman-teman sekelasmu dan                │
│              kenangan indah bersama                      │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                   SEARCH BAR                             │
│  ┌──────────────────────────────────────────────────┐   │
│  │ 🔍  Cari nama siswa...                           │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────┐  ┌──────────────────────────┐    │
│  │ Semua Kelas  ▼   │  │ Semua Jurusan  ▼         │    │
│  └──────────────────┘  └──────────────────────────┘    │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                   STUDENT GRID                           │
│                                                          │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐       │
│  │ CARD 1 │  │ CARD 2 │  │ CARD 3 │  │ CARD 4 │       │
│  │        │  │        │  │        │  │        │       │
│  └────────┘  └────────┘  └────────┘  └────────┘       │
│                                                          │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐       │
│  │ CARD 5 │  │ CARD 6 │  │ CARD 7 │  │ CARD 8 │       │
│  │        │  │        │  │        │  │        │       │
│  └────────┘  └────────┘  └────────┘  └────────┘       │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                      FOOTER                              │
│        © 2026 Yearbook App. Made with ❤️ by Students    │
└─────────────────────────────────────────────────────────┘
```

---

## 🎴 Student Card Structure

```
┌─────────────────────────────────────┐
│                                     │
│         ┌─────────────────┐         │
│         │                 │         │
│         │   FOTO SISWA    │         │
│         │    (280px)      │         │
│         │                 │         │
│         └─────────────────┘         │
│         [Hover: Badge Muncul]       │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Ahmad Rizki Pratama        │   │ ← Nama (Gradient)
│  │                             │   │
│  │  📚 Kelas XII  🎯 RPL       │   │ ← Info Items
│  │                             │   │
│  │  ┌───────────────────────┐ │   │
│  │  │ "                     │ │   │ ← Quote Icon
│  │  │  Code is poetry...    │ │   │ ← Quote Text
│  │  └───────────────────────┘ │   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘
     [Hover: Scale + Shadow]
```

---

## 🎨 Color Scheme Visual

```
BACKGROUND GRADIENT:
┌────────────────────────────────┐
│ #0f0c29 (Dark Purple)          │
│        ↓                       │
│ #302b63 (Medium Purple)        │
│        ↓                       │
│ #24243e (Dark Blue)            │
└────────────────────────────────┘

PRIMARY GRADIENT:
┌────────────────────────────────┐
│ #667eea (Blue)                 │
│        →                       │
│ #764ba2 (Purple)               │
└────────────────────────────────┘

TEXT COLORS:
• #e2e8f0 ████████ (Light Gray - Main Text)
• #a0aec0 ████████ (Muted Gray - Secondary)
• #cbd5e0 ████████ (Light - Quote Text)
```

---

## 📱 Responsive Breakpoints

### Desktop (> 1024px)
```
┌──────────────────────────────────────────────┐
│  [Card]  [Card]  [Card]  [Card]              │
│  [Card]  [Card]  [Card]  [Card]              │
└──────────────────────────────────────────────┘
        3-4 columns (auto-fill)
```

### Tablet (769px - 1024px)
```
┌────────────────────────────────┐
│  [Card]  [Card]                │
│  [Card]  [Card]                │
│  [Card]  [Card]                │
└────────────────────────────────┘
        2 columns
```

### Mobile (< 768px)
```
┌──────────────┐
│   [Card]     │
│   [Card]     │
│   [Card]     │
│   [Card]     │
└──────────────┘
   1 column
```

---

## 🎭 Animation States

### Card Hover Animation
```
NORMAL STATE:
┌────────────┐
│   Card     │  ← Position: 0
│            │  ← Scale: 1
└────────────┘  ← Shadow: Normal

        ↓ HOVER

HOVER STATE:
    ┌────────────┐
    │   Card     │  ← Position: -12px
    │            │  ← Scale: 1.02
    └────────────┘  ← Shadow: Enhanced
       ╱╱╱╱╱╱╱
```

### Image Zoom on Hover
```
NORMAL:                HOVER:
┌──────────┐          ┌──────────┐
│  Image   │    →     │ Image    │
│  100%    │          │ 110%     │
└──────────┘          └──────────┘
```

---

## 🔄 Data Flow Diagram

```
studentsData.js
     │
     │ (Array of 10 Objects)
     ↓
   App.js
     │
     ├─→ searchTerm (state)
     ├─→ selectedKelas (state)
     └─→ selectedJurusan (state)
     │
     │ (useMemo filtering)
     ↓
filteredStudents
     │
     ├─→ SearchBar (props)
     │   └─→ Update states
     │
     └─→ StudentList (props)
         │
         └─→ .map()
             │
             └─→ StudentCard (each)
                 └─→ Display
```

---

## 🎯 Component Hierarchy

```
App
├── Navbar
│   ├── Logo (🎓)
│   ├── Title (Yearbook 2026)
│   └── Tagline
│
├── Main
│   ├── Header
│   │   ├── Title (Profil Siswa)
│   │   └── Subtitle
│   │
│   ├── SearchBar
│   │   ├── Search Input (🔍)
│   │   ├── Filter Kelas (dropdown)
│   │   └── Filter Jurusan (dropdown)
│   │
│   └── StudentList
│       ├── Grid Container
│       └── StudentCard (x10)
│           ├── Image Container
│           │   ├── Image
│           │   └── Overlay + Badge
│           └── Content
│               ├── Name
│               ├── Info Items
│               └── Quote
│
└── Footer
    └── Copyright
```

---

## 🎨 Typography Scale

```
H1 (Logo)
████████████  1.8rem / 28.8px

H2 (Page Title)
██████████████████  2.5rem / 40px

H3 (Card Name)
████████████  1.4rem / 22.4px

Body Text
██████████  1rem / 16px

Small Text
████████  0.85-0.95rem / 13.6-15.2px
```

---

## 📏 Spacing System

```
XS:  ████  0.5rem (8px)
SM:  ████████  1rem (16px)
MD:  ████████████  1.5rem (24px)
LG:  ████████████████  2rem (32px)
XL:  ████████████████████████  3rem (48px)
```

---

## 🔲 Border Radius Scale

```
Small (8px):
┌──────┐
│      │
└──────┘

Medium (12px):
┌────────┐
│        │
└────────┘

Large (20px):
┌──────────┐
│          │
└──────────┘

Pill (20px+):
╭────────────╮
│            │
╰────────────╯
```

---

## 💫 Shadow Levels

```
Level 1 (Card Default):
┌────────┐
│  Card  │
└────────┘
  ▓▓▓▓▓▓
   ▓▓▓▓

Level 2 (Card Hover):
┌────────┐
│  Card  │
└────────┘
  ▓▓▓▓▓▓▓▓
   ▓▓▓▓▓▓
    ▓▓▓▓

Level 3 (Navbar):
┌──────────────┐
│   Navbar     │
└──────────────┘
  ▓▓▓▓▓▓▓▓▓▓▓▓
```

---

## 🎬 Animation Timeline

```
Page Load:
0ms    ─────→  Navbar appears
100ms  ─────→  Header fades in
200ms  ─────→  SearchBar slides in
300ms  ─────→  Cards fade in (staggered)

Card Hover:
0ms    ─────→  Transform starts
200ms  ─────→  Shadow enhances
400ms  ─────→  Animation complete

Search/Filter:
0ms    ─────→  Input change
50ms   ─────→  State update
100ms  ─────→  Filter calculation
150ms  ─────→  Re-render cards
```

---

## 🔍 Search & Filter Logic

```
INPUT:
┌─────────────────────────────────┐
│ Search: "ahmad"                 │
│ Kelas: "XII"                    │
│ Jurusan: "RPL"                  │
└─────────────────────────────────┘
         ↓
    FILTERING
         ↓
┌─────────────────────────────────┐
│ 1. Check name includes "ahmad"  │
│ 2. Check kelas === "XII"        │
│ 3. Check jurusan === "RPL"      │
│ 4. Return if ALL true           │
└─────────────────────────────────┘
         ↓
    RESULT:
┌─────────────────────────────────┐
│ Ahmad Rizki Pratama             │
│ Kelas XII - RPL                 │
└─────────────────────────────────┘
```

---

## 🎯 Empty State Visual

```
┌─────────────────────────────────┐
│                                 │
│           🔍                    │
│      (Pulse Animation)          │
│                                 │
│   Tidak Ada Siswa Ditemukan    │
│                                 │
│   Coba ubah kata kunci          │
│   pencarian atau filter         │
│                                 │
└─────────────────────────────────┘
```

---

## 📊 Grid System

```
CSS Grid:
grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));

Behavior:
┌────────────────────────────────────────┐
│ [300px] [300px] [300px] [remaining]    │ ← Auto-fill
│ [300px] [300px] [300px] [remaining]    │
└────────────────────────────────────────┘

Gap: 2rem (32px)
┌────┐  32px  ┌────┐  32px  ┌────┐
│    │ ←───→  │    │ ←───→  │    │
└────┘        └────┘        └────┘
```

---

## 🎨 Gradient Application

```
Logo Text:
┌──────────────────┐
│ Yearbook 2026    │ ← Gradient fill
└──────────────────┘

Card Name:
┌──────────────────┐
│ Ahmad Rizki      │ ← Gradient fill
└──────────────────┘

Background:
┌──────────────────┐
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │ ← Gradient overlay
│ ░░░░░░░░░░░░░░░ │
└──────────────────┘
```

---

## 🔄 State Management

```
App Component State:
┌─────────────────────────────┐
│ searchTerm: ""              │ ← User input
│ selectedKelas: ""           │ ← Dropdown value
│ selectedJurusan: ""         │ ← Dropdown value
└─────────────────────────────┘
         ↓
    useMemo Hook
         ↓
┌─────────────────────────────┐
│ filteredStudents: [...]     │ ← Computed value
└─────────────────────────────┘
         ↓
    Pass to Children
```

---

## 📱 Touch Interactions (Mobile)

```
TAP:
┌────────┐
│  Card  │ ← Tap
└────────┘
    ↓
No hover effect
(Hover is desktop only)

SCROLL:
│ Card │
│ Card │ ← Smooth scroll
│ Card │
│ Card │
```

---

## 🎯 Focus States

```
Input Focus:
NORMAL:
┌──────────────────┐
│ Search...        │ ← Border: rgba(102, 126, 234, 0.3)
└──────────────────┘

FOCUSED:
┌══════════════════┐
│ Search...        │ ← Border: #667eea
└══════════════════┘ ← Glow: rgba(102, 126, 234, 0.1)
```

---

## 🎨 CSS Module Naming

```
Component.module.css:

.container { }      ← Main wrapper
.header { }         ← Section header
.title { }          ← Heading
.subtitle { }       ← Subheading
.card { }           ← Card element
.cardHover { }      ← Modifier
.imageContainer { } ← Nested element
.image { }          ← Image element
```

---

## 📐 Aspect Ratios

```
Card Image:
┌────────────┐
│            │
│   280px    │ ← Height
│            │
└────────────┘
   300px      ← Width
   
Ratio: ~1:1.07 (Portrait)
```

---

**Visual guide ini membantu memahami struktur dan design system aplikasi secara visual!** 🎨
