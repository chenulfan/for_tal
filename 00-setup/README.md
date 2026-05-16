# Day 0 — Windows Setup

Before you write a single line of code, get your tools ready. This takes ~30 minutes.
Do this **the day before Day 1** so Day 1 isn't slowed down by installs.

You will install:
1. **Node.js** — runs JavaScript outside the browser (we'll use this for LeetCode practice).
2. **VS Code** — code editor.
3. **Git** — version control (useful later, and you should know it).

---

## 1. Install Node.js

Node.js lets you run JavaScript from the command line (just like `python file.py` runs Python).

1. Go to **https://nodejs.org/**
2. Download the **LTS** version (Long-Term Support — the green button). As of 2026, that's Node.js 22.x or later.
3. Run the installer (`.msi` file).
4. Click **Next** through everything. Accept the license. Keep all defaults.
5. ✅ Make sure the checkbox **"Automatically install the necessary tools"** stays checked.
6. Click **Install**.

### Verify the installation

Open **PowerShell** (press `Win` key, type "PowerShell", press Enter) and run:

```powershell
node --version
npm --version
```

You should see something like:
```
v22.11.0
10.9.0
```

If you see those numbers — you're good. 🎉

If you see "node is not recognized" — restart PowerShell. If still broken, restart your computer. If still broken, re-run the installer.

---

## 2. Install VS Code

1. Go to **https://code.visualstudio.com/**
2. Click **Download for Windows**.
3. Run the installer.
4. ✅ Important: check **"Add to PATH"** during install.
5. Finish.

### Recommended VS Code extensions

Open VS Code → click the squares icon on the left (Extensions) → search and install:

- **Prettier - Code formatter** (auto-format code)
- **ESLint** (catches JS mistakes)
- **JavaScript (ES6) code snippets** (faster typing)
- **Code Runner** (one-click run for `.js` files)

---

## 3. Install Git

1. Go to **https://git-scm.com/download/win**
2. Download and run installer.
3. Click **Next** through everything (defaults are fine).
4. When asked about "default editor for Git" — pick **Use Visual Studio Code**.

### Verify

In PowerShell:

```powershell
git --version
```

Should print something like `git version 2.47.0`.

---

## 4. Set up your course folder

In PowerShell:

```powershell
cd Desktop
mkdir wix-prep
cd wix-prep
```

Then copy the entire `tal/` folder you got from Chen into `wix-prep`.

Open the folder in VS Code:

```powershell
code .
```

---

## 5. Your first JavaScript program

Inside the `00-setup/` folder there's a file called `hello.js`. Open it in VS Code, then in the **VS Code terminal** (press `` Ctrl + ` `` to open it) run:

```powershell
node 00-setup/hello.js
```

You should see:
```
Hello, Tal! You're ready to start.
```

If you see that — **you are officially set up.** Move on to Day 1.

---

## Common issues

**"node is not recognized as an internal or external command"**
→ Close PowerShell, open a fresh one. If still broken, restart your computer.

**The terminal shows a script execution policy error**
→ Run this once in PowerShell (as admin):
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Can't open PowerShell as admin**
→ Right-click PowerShell in the Start menu → "Run as administrator".

---

## Cheat sheet — daily commands

| What | Command |
|------|---------|
| Run a JS file | `node path/to/file.js` |
| Open VS Code in current folder | `code .` |
| Go up one folder | `cd ..` |
| List files | `ls` (or `dir`) |
| Clear terminal | `cls` |
