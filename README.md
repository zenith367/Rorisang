# Rorisang Thakholi: Personal Website (ready to host)

This folder is the finished, already-built website. You do not need Node.js, npm or any build step.

## Preview on your laptop (optional)
Double-click `index.html`. It opens in your browser.

## Put it on GitHub (Windows, no commands)
1. Sign in at github.com and click **New repository**. Name it (for example `rorisang-portfolio`), keep it Public, and create it.
2. On the new repository page click **uploading an existing file**.
3. Open this extracted folder in File Explorer, press **Ctrl + A** to select everything inside it
   (`index.html`, `assets`, `vercel.json`, `README.md`) and drag it all into the GitHub page.
4. Wait for the uploads to finish, then click **Commit changes**.
   Check that `index.html` is shown at the top level of the repository, not inside another folder.

## Deploy on Vercel
1. Go to vercel.com, sign in with GitHub, click **Add New**, then **Project**, and import your repository.
2. Leave the settings as they are. `vercel.json` already sets: Framework **Other**, no build command,
   no install command, output directory `.` (the root).
3. Click **Deploy**. Vercel simply serves these files.

## Updating the site later
Edit the source project (see the separate Source ZIP), build it, and replace these files in GitHub.

## Folder contents
- `index.html`: the page
- `assets/js`, `assets/css`, `assets/fonts`, `assets/images`: everything the site needs (fonts are included, no Google Fonts)
- `vercel.json`: static hosting settings
