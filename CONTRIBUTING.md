# Contributing to the ASCEND website

Thank you for helping. Changes reach ascendflight.org only after Mike Walach
reviews and merges them, so you can't break the live site by experimenting.

## How it works

1. You work in your own copy of the repository (a **fork**) on GitHub.
2. You make changes on a branch, on your computer, by hand or with Claude Code.
3. You open a **pull request**. The automatic site checks run on it.
4. Mike reviews it. He merges it, or leaves comments for you to address (push
   more commits to the same branch and the pull request updates).
5. Once merged, the live site updates within a few minutes.

## One-time setup

1. Make a free GitHub account if you don't have one.
2. Install [Git](https://git-scm.com/downloads),
   [Node.js 22](https://nodejs.org/), [VS Code](https://code.visualstudio.com/),
   and the [GitHub CLI](https://cli.github.com/), then run `gh auth login`.
3. To work with Claude, install the **Claude Code** extension in VS Code and
   sign in with your own Claude account.
4. Fork and download the repository:

   ```sh
   gh repo fork Altitude-Unknown/ASCEND-Learning-Library --clone
   cd ASCEND-Learning-Library
   npm ci
   npx playwright install chromium   # for the browser tests
   ```

   `gh` names your fork `origin` and Altitude Unknown's repository `upstream`.
5. Open the folder in VS Code. Claude reads `CLAUDE.md` for the site's rules.

## Each change

```sh
git fetch upstream
git checkout -b my-change upstream/main
npm run preview          # see the site at http://localhost:8080
# ...edit...
npm test                 # must pass
git push -u origin my-change
gh pr create --repo Altitude-Unknown/ASCEND-Learning-Library
```

Or ask Claude: "Make this change on a new branch, run the checks, and open a
pull request to Altitude-Unknown/ASCEND-Learning-Library."

The first time you open a pull request, GitHub waits for Mike to allow the
automatic checks to run; after that they run on their own.
