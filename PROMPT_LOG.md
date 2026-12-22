# Quest 3 — AI Prompt Log

**Project:** Nexlevr Hero Section Rebuild (`nexlevr.app`)  
**Live URL:** https://nexnavlersection.vercel.app  
**GitHub Repo:** https://github.com/AfhamSathath/Nexnavler-Section  
**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Vercel  

This one-page log records the prompts given to the AI assistant while building and shipping **Quest 1**, what went wrong at each step, and how each issue was fixed.

---

| # | Prompt / Task | What Went Wrong | How It Was Fixed | Result |
|---|---|---|---|---|
| **1** | **"do this"** *(with Quest 1 screenshot: rebuild a `nexlevr.app` section in Next.js + Tailwind)* | Live browser inspection failed because Chrome remote debugging wasn't enabled (`DevToolsActivePort` not found), and direct `curl` fetch of `nexlevr.app` was blocked by sandbox policy. | Used web search to confirm Nexlevr's positioning and 4 core pillars (*Automate, Elevate, Amplify, Build*), and matched the warm cream & vermilion palette (`#FCF8F4`, `#FCECE6`, `#D93829`) from the Quest card. | Responsive navbar, hero, and interactive 4-pillar card built in `src/components/`. |
| **2** | **Scaffold Next.js + Tailwind project** *(AI step inside `E:\Nexnavler`)* | `create-next-app` failed with `403 Forbidden` inside the offline sandbox, and then failed again because npm package names cannot contain the capital `N` in `Nexnavler`. | Re-ran `create-next-app` outside the sandbox into a lowercase temp folder (`nexlevr-hero`), then moved all files (including `.git` and `.gitignore`) up to `E:\Nexnavler` and deleted the temp folder. | Clean Next.js 16 + Tailwind v4 project at the repo root. |
| **3** | **Verify build with `npm run build`** *(first compile)* | `npm run lint` passed, but `next build` failed in the sandbox because `next/font/google` could not connect to `fonts.googleapis.com` to download `Geist` and `Geist_Mono`. | Re-ran `npm run build` with network access outside the sandbox. | Build succeeded cleanly and statically prerendered `/` (commit `b42c942`). |
| **4** | **"add the simple english format"** *(with screenshot of `Automate  Elevate  Amplify  Build` nav links)* | The first version used marketing/agency jargon (*Automate, Elevate, Amplify, Build, Core Pillars, ROI, Discovery Call*) instead of plain everyday language. | Rewrote nav links and hero copy to simple English (**AI Agents**, **Web & Brand**, **Marketing**, **Custom Apps**, **What We Do**, **Book a Free Call**, **See Our Services**). Re-ran lint and build. | Clearer, beginner-friendly copy verified and committed (`a5def92`). |
| **5** | **"deploy the nexnavlersection.vercel.app connect with this link"** | Vercel CLI had no saved login credentials, and the sandbox threw `EPERM` when trying to access Vercel's global config folder. | Triggered `vercel login` device OAuth flow outside the sandbox, signed in via browser, linked `afham-sathaths-projects/nexnavlersection`, and ran `vercel --prod --yes`. | Live and aliased at `https://nexnavlersection.vercel.app`. |
| **6** | **"https://github.com/AfhamSathath/Nexnavler-Section.git this is my gitgup repo"** | `git push -u origin main` was rejected (`fetch first`) because the new GitHub repo already had an initial `README.md` commit (`5d625ad`). | Committed `.gitignore` (`95db6cc`) to ensure `.env.local` and `.vercel` stay ignored, fetched `origin/main`, merged with `--allow-unrelated-histories -X ours` to keep the project `README.md`, and pushed `main`. | Full project pushed cleanly to GitHub (`92418b7`). |

---

## Key Takeaways
1. **Verify visually early:** Enabling Chrome remote debugging lets the AI inspect live DOM/CSS instead of falling back to web search.
2. **Watch tool constraints:** Folder casing (`Nexnavler` vs `nexlevr-hero`), offline sandboxes, and pre-initialized GitHub repos are quick to solve when you read the exact error message.
3. **Iterate on copy separately from layout:** Getting the responsive layout working first made switching to simple English a fast, clean diff.
4. **Never commit secrets:** Checking `git status` and `.gitignore` before pushing kept `.env.local` and `.vercel` out of the public repository.
