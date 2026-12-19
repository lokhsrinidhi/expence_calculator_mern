# Complete setup, GitHub and deployment guide

Follow the steps in order. This project uses HTML, CSS and JavaScript only.

## Part 1 — Extract and open the project

1. Download `income-expense-tracker.zip`.
2. Open your **Downloads** folder.
3. Right-click the ZIP file and choose **Extract All…**.
4. Click **Extract**.
5. Open **Visual Studio Code**.
6. Click **File → Open Folder…**.
7. Select the extracted `income-expense-tracker` folder (not the ZIP file) and click **Select Folder**.
8. In the left Explorer panel, confirm you can see `index.html`, `style.css`, `script.js`, `README.md` and this guide.

## Part 2 — Run and test

1. In VS Code, right-click `index.html`.
2. Choose **Open with Live Server** if you already have the Live Server extension.
3. If that option is not available, double-click `index.html` in File Explorer to open it in Chrome.
4. Add an expense: description `Lunch`, amount `150`, category `Food`, choose today's date, then click **Save transaction**.
5. Add income: description `Part-time work`, amount `2500`, category `Freelance`, then save.
6. Confirm the summary changes immediately.
7. Refresh the page. Your entries should remain because the app uses localStorage.
8. Test edit, delete, search, filter, dark mode and CSV export.
9. Resize the browser to test desktop, tablet and mobile layouts.

## Part 3 — Create a GitHub repository

1. Open https://github.com in Chrome and sign in (or create an account).
2. Open https://github.com/new .
3. In **Repository name**, enter `income-expense-tracker`.
4. Add this description: `Responsive income and expense tracker built with HTML, CSS and vanilla JavaScript`.
5. Choose **Public** if you want recruiters/assessors to view it.
6. Leave **Add a README file**, **.gitignore** and **Choose a license** unchecked. The project already contains a README and `.gitignore`.
7. Click **Create repository**.
8. Keep the new repository page open. Copy its HTTPS URL. It will look like:
   `https://github.com/YOUR-USERNAME/income-expense-tracker.git`
   Replace `YOUR-USERNAME` with your actual GitHub username. Do not use that example as your real URL.

## Part 4 — Upload using Git in VS Code terminal

### Open terminal

1. Return to VS Code.
2. Click **Terminal → New Terminal**.
3. The terminal should open at the project folder. Check the final folder name in the prompt.
4. If it is not in the project folder, run `cd` followed by the extracted folder path. Example:

```powershell
cd "$HOME\Downloads\income-expense-tracker"
```

### Configure Git (only if Git asks)

Enter your own name and email:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

### Commit and push

Run each command one at a time:

```bash
git init
git add .
git commit -m "Build responsive income and expense tracker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/income-expense-tracker.git
git push -u origin main
```

Important: replace the URL in the `git remote add origin` command with the HTTPS URL copied from your own GitHub repository. If Git says `remote origin already exists`, run:

```bash
git remote set-url origin https://github.com/YOUR-USERNAME/income-expense-tracker.git
git push -u origin main
```

If GitHub asks you to sign in, complete the browser sign-in prompt. GitHub no longer accepts your account password as a Git HTTPS password; use the browser/device sign-in flow or a personal access token if prompted.

### Check upload

Refresh your GitHub repository page. You should see `index.html`, `style.css`, `script.js`, `README.md`, and `DEPLOYMENT_GUIDE.md`.

## Part 5 — Publish the live website with GitHub Pages

1. Open your repository on GitHub.
2. Click **Settings** in the repository menu.
3. In the left sidebar, click **Pages** (under **Code and automation**).
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Under **Branch**, select `main`.
6. Select `/(root)` as the folder.
7. Click **Save**.
8. Wait a minute or two, then refresh the Pages screen.
9. GitHub will show a link similar to:
   `https://YOUR-USERNAME.github.io/income-expense-tracker/`
10. Open that link and test the website.

Your repository link and live website link are different:
- Repository: `https://github.com/YOUR-USERNAME/income-expense-tracker`
- Live website: `https://YOUR-USERNAME.github.io/income-expense-tracker/`

Replace `YOUR-USERNAME` with your real username. The live link becomes available after GitHub Pages deploys successfully.

## Part 6 — Update after changing code

After editing and saving files in VS Code, run:

```bash
git add .
git commit -m "Improve tracker interface and features"
git push
```

Refresh the GitHub Pages website after deployment completes.

## Common errors

**`git` is not recognized**
- Install Git for Windows from https://git-scm.com/download/win .
- Close and reopen VS Code after installation.
- In a new terminal run `git --version`.

**`fatal: not a git repository`**
- The terminal is in the wrong folder. Use `cd` to enter the folder containing `index.html`.

**`remote origin already exists`**
- Use `git remote set-url origin YOUR-REPOSITORY-URL` instead of adding origin again.

**`src refspec main does not match any`**
- The first commit probably did not happen. Run `git add .`, then `git commit -m "Initial project commit"`, then push again.

**Page is 404**
- Confirm GitHub Pages is set to `main` and `/(root)`.
- Confirm `index.html` is in the repository root, not inside another nested folder.
- Wait a little and refresh.

**Website looks unstyled**
- Confirm `style.css` is in the same folder as `index.html`, and that the link in the HTML is exactly `style.css`.

## Final submission checklist

- [ ] Project opens locally.
- [ ] Add income and expense works.
- [ ] Summary totals are correct.
- [ ] Validation prevents blank/zero/negative amount.
- [ ] Edit and delete work.
- [ ] Search and filter work.
- [ ] Refresh keeps transactions.
- [ ] Mobile and tablet layout checked.
- [ ] CSV export works.
- [ ] GitHub repository contains all files.
- [ ] GitHub Pages live URL works.
- [ ] README includes screenshots and AI disclosure.
- [ ] You can explain the code in your own words.
