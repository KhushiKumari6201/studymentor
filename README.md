# 🎓 StudyMentor — Smart Study Planner

> A feature-rich, all-in-one study productivity web application built with **React + Vite**. StudyMentor helps students organize tasks, track study sessions, review flashcards, take quizzes, and stay on top of reminders — all in a beautiful dark-themed glassmorphism UI.

[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.x-CA4245?logo=react-router&logoColor=white)](https://reactrouter.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🏗️ Architecture Overview](#️-architecture-overview)
- [🗂️ Project Structure](#️-project-structure)
- [📊 Application Flow Diagrams](#-application-flow-diagrams)
  - [Overall App Navigation Flow](#overall-app-navigation-flow)
  - [To-Do List Workflow](#to-do-list-workflow)
  - [Pomodoro Timer Workflow](#pomodoro-timer-workflow)
  - [Flashcards Workflow](#flashcards-workflow)
  - [Quiz Maker Workflow](#quiz-maker-workflow)
  - [Reminders Workflow](#reminders-workflow)
  - [Data Persistence Flow](#data-persistence-flow)
- [🚀 Getting Started](#-getting-started)
- [🔧 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📊 **Dashboard** | At-a-glance overview of tasks, study hours, reminders, and mastered decks |
| ✅ **To-Do List** | Create, prioritize (High/Med/Low), and complete study tasks |
| ⏱️ **Pomodoro Timer** | 25-minute focus sessions with 5-minute breaks to maximize productivity |
| 🔔 **Reminders** | Schedule date/time reminders with browser notifications |
| 📖 **Flashcards** | Create decks, flip cards, and track mastery with visual feedback |
| 🧠 **Quiz Maker** | Build multi-choice quizzes, take them interactively, and see scores |
| 💾 **Persistent Storage** | All data saved to `localStorage` — survives page refreshes |
| 🎨 **Dark Glassmorphism UI** | Modern, premium dark theme with smooth animations |

---

## 🏗️ Architecture Overview

```mermaid
graph TB
    subgraph Browser
        subgraph ReactApp["React App (SPA)"]
            Router["React Router v7"]

            subgraph Layout
                Sidebar["Sidebar Navigation"]
                MainContent["Main Content Area"]
            end

            subgraph Pages
                Dashboard["📊 Dashboard"]
                TodoList["✅ To-Do List"]
                Pomodoro["⏱️ Pomodoro Timer"]
                Reminders["🔔 Reminders"]
                Flashcards["📖 Flashcards"]
                QuizMaker["🧠 Quiz Maker"]
            end

            Router --> Layout
            Sidebar --> Router
            MainContent --> Pages
        end

        LocalStorage["💾 localStorage (Data Persistence)"]
        Notifications["🔔 Browser Notification API"]

        Pages <--> LocalStorage
        Reminders --> Notifications
    end
```

---

## 🗂️ Project Structure

```
study-planner/
├── public/                     # Static assets
├── src/
│   ├── assets/                 # Images and icons
│   ├── components/
│   │   ├── Sidebar.jsx         # 🧭 Navigation sidebar
│   │   └── Sidebar.css
│   ├── pages/
│   │   ├── Dashboard.jsx       # 📊 Overview & stats
│   │   ├── Dashboard.css
│   │   ├── TodoList.jsx        # ✅ Task management
│   │   ├── TodoList.css
│   │   ├── PomodoroTimer.jsx   # ⏱️ Focus timer
│   │   ├── PomodoroTimer.css
│   │   ├── Reminders.jsx       # 🔔 Scheduled reminders
│   │   ├── Reminders.css
│   │   ├── Flashcards.jsx      # 📖 Flashcard decks
│   │   ├── Flashcards.css
│   │   ├── QuizMaker.jsx       # 🧠 Quiz creation & taking
│   │   └── QuizMaker.css
│   ├── App.jsx                 # 🏠 Root component + routing
│   ├── App.css
│   ├── index.css               # 🎨 Global styles & design tokens
│   └── main.jsx                # ⚡ Entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 📊 Application Flow Diagrams

### Overall App Navigation Flow

```mermaid
flowchart TD
    Start(["🌐 User Opens App"]) --> Root["/  Root Route"]
    Root --> |Redirect| Dashboard["/dashboard  📊 Dashboard"]

    Dashboard --> |Sidebar Nav| Todo["/todo  ✅ To-Do"]
    Dashboard --> |Sidebar Nav| Pomodoro["/pomodoro  ⏱️ Timer"]
    Dashboard --> |Sidebar Nav| Reminders["/reminders  🔔 Reminders"]
    Dashboard --> |Sidebar Nav| Flashcards["/flashcards  📖 Flashcards"]
    Dashboard --> |Sidebar Nav| Quiz["/quiz  🧠 Quiz Maker"]

    Todo --> |Sidebar Nav| Dashboard
    Pomodoro --> |Sidebar Nav| Dashboard
    Reminders --> |Sidebar Nav| Dashboard
    Flashcards --> |Sidebar Nav| Dashboard
    Quiz --> |Sidebar Nav| Dashboard

    style Start fill:#6C63FF,color:#fff
    style Dashboard fill:#2d2d5e,color:#fff
```

---

### To-Do List Workflow

```mermaid
flowchart TD
    Open(["Open To-Do Page"]) --> Load["Load tasks from localStorage"]
    Load --> Display["Display task list"]

    Display --> AddTask{"User action?"}
    AddTask --> |"Type task + set priority"| Create["Create new task object"]
    AddTask --> |"Click checkbox"| Toggle["Toggle task complete/incomplete"]
    AddTask --> |"Click delete"| Remove["Remove task from list"]

    Create --> Save["Save to localStorage"]
    Toggle --> Save
    Remove --> Save
    Save --> Display

    subgraph Priority Levels
        High["🔴 High Priority"]
        Med["🟡 Medium Priority"]
        Low["🟢 Low Priority"]
    end

    style Open fill:#6C63FF,color:#fff
    style Save fill:#22c55e,color:#fff
```

---

### Pomodoro Timer Workflow

```mermaid
stateDiagram-v2
    [*] --> Idle : App Loaded
    Idle --> FocusSession : Start (25 min)
    FocusSession --> Paused : Pause
    Paused --> FocusSession : Resume
    FocusSession --> BreakSession : Session Complete
    BreakSession --> FocusSession : Start Next Session
    FocusSession --> Idle : Reset
    Paused --> Idle : Reset
    BreakSession --> Idle : Reset

    note right of FocusSession
        25 minutes countdown
        Focus on study task
    end note

    note right of BreakSession
        5 minutes countdown
        Take a short break
    end note
```

---

### Flashcards Workflow

```mermaid
flowchart TD
    Open(["Open Flashcards Page"]) --> LoadDecks["Load decks from localStorage"]
    LoadDecks --> ShowSidebar["Show deck list in sidebar"]

    ShowSidebar --> DeckAction{"User action?"}

    DeckAction --> |"Create new deck"| NewDeck["Enter deck name"]
    NewDeck --> SaveDeck["Add deck to list"]
    SaveDeck --> ShowSidebar

    DeckAction --> |"Select deck"| ShowCards["Show cards in selected deck"]
    ShowCards --> CardAction{"Card action?"}

    CardAction --> |"Add new card"| AddCard["Enter front and back text"]
    AddCard --> SaveCard["Add card to deck"]
    SaveCard --> ShowCards

    CardAction --> |"Click card"| Flip["Flip card front to back"]
    Flip --> CardAction

    CardAction --> |"Mark mastered"| Master["Card marked as mastered"]
    Master --> UpdateDeck["Update deck stats"]
    UpdateDeck --> ShowCards

    DeckAction --> |"Delete deck"| DeleteDeck["Remove deck and all cards"]
    DeleteDeck --> ShowSidebar

    style Open fill:#6C63FF,color:#fff
    style Master fill:#22c55e,color:#fff
    style Flip fill:#f59e0b,color:#000
```

---

### Quiz Maker Workflow

```mermaid
flowchart TD
    Open(["Open Quiz Maker"]) --> LoadQuizzes["Load quizzes from localStorage"]
    LoadQuizzes --> ShowList["Display quiz list sidebar"]

    ShowList --> QuizAction{"User action?"}

    QuizAction --> |"Create quiz"| NewQuiz["Enter quiz title"]
    NewQuiz --> AddedQuiz["Quiz added to list"]
    AddedQuiz --> ShowList

    QuizAction --> |"Select quiz"| EditMode["Open quiz editor"]
    EditMode --> EditAction{"Editor action?"}

    EditAction --> |"Add question"| FillQuestion["Enter question + 4 options + correct answer"]
    FillQuestion --> SaveQuestion["Question added to quiz"]
    SaveQuestion --> EditMode

    EditAction --> |"Take Quiz"| StartQuiz["Start quiz session"]
    StartQuiz --> ShowQuestion["Display question and 4 options"]
    ShowQuestion --> Answer{"User selects answer"}

    Answer --> |"Correct"| IncrScore["+1 Score"]
    Answer --> |"Wrong"| NoScore["Score unchanged"]

    IncrScore --> NextQ{"More questions?"}
    NoScore --> NextQ

    NextQ --> |"Yes"| ShowQuestion
    NextQ --> |"No"| Results["Show final score and percentage"]
    Results --> |"Back to Quizzes"| ShowList

    QuizAction --> |"Delete quiz"| DeleteQuiz["Remove quiz"]
    DeleteQuiz --> ShowList

    style Open fill:#6C63FF,color:#fff
    style Results fill:#22c55e,color:#fff
    style IncrScore fill:#22c55e,color:#fff
```

---

### Reminders Workflow

```mermaid
flowchart TD
    Open(["Open Reminders Page"]) --> RequestPerm{"Notification Permission granted?"}
    RequestPerm --> |"No"| AskPerm["Request browser permission"]
    RequestPerm --> |"Yes"| LoadReminders

    AskPerm --> |"Granted"| LoadReminders["Load reminders from localStorage"]
    AskPerm --> |"Denied"| LoadReminders

    LoadReminders --> ShowReminders["Display reminder list"]

    ShowReminders --> Action{"User action?"}
    Action --> |"Fill form + submit"| CreateReminder["Create reminder with date/time/message"]
    CreateReminder --> SetTimer["Schedule JS timeout for notification"]
    SetTimer --> SaveReminder["Save to localStorage"]
    SaveReminder --> ShowReminders

    SetTimer --> |"Time arrives"| Notify["Fire browser notification"]
    Action --> |"Delete reminder"| DeleteReminder["Remove from list"]
    DeleteReminder --> SaveReminder

    style Open fill:#6C63FF,color:#fff
    style Notify fill:#f59e0b,color:#000
```

---

### Data Persistence Flow

```mermaid
flowchart LR
    subgraph Components
        TodoComp["TodoList"]
        ReminderComp["Reminders"]
        FlashComp["Flashcards"]
        QuizComp["QuizMaker"]
    end

    subgraph LocalStorage
        TodoKey["study_todos"]
        ReminderKey["study_reminders"]
        FlashKey["study_flashcards"]
        QuizKey["study_quizzes"]
    end

    subgraph ReactHooks["React State Hooks"]
        UseState["useState() - in-memory state"]
        UseEffect["useEffect() - sync to storage"]
    end

    TodoComp <--> |"read on mount"| TodoKey
    ReminderComp <--> |"read on mount"| ReminderKey
    FlashComp <--> |"read on mount"| FlashKey
    QuizComp <--> |"read on mount"| QuizKey

    UseState --> |"triggers"| UseEffect
    UseEffect --> |"writes JSON"| LocalStorage
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/KhushiKumari6201/studymentor.git
cd studymentor

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173**

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run OXLint for code quality checks |

---

## 🔧 Tech Stack

| Category | Technology | Version |
|---|---|---|
| **UI Framework** | React | 19.x |
| **Build Tool** | Vite | 8.x |
| **Routing** | React Router DOM | 7.x |
| **Icons** | Lucide React | 1.x |
| **Styling** | Vanilla CSS (Glassmorphism) | — |
| **Linter** | OXLint | 1.x |
| **Storage** | Browser localStorage | — |

---

## 🗺️ Feature Roadmap

- [ ] User authentication (login/signup)
- [ ] Cloud sync across devices
- [ ] Analytics dashboard with study streak tracking
- [ ] Spaced repetition algorithm for flashcards
- [ ] Dark/Light theme toggle
- [ ] Export quiz results as PDF
- [ ] Mobile-responsive layout improvements

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <p>Made with ❤️ for students, by students.</p>
  <p><strong>StudyMentor</strong> — Study Smarter, Not Harder.</p>
</div>
