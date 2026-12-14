#!/usr/bin/env bash
# Vercel Ignored Build Step (exit 0 = skip build, exit 1 = run build)
# Fails open (runs build) whenever git history or runtime paths are touched.

if printf '%s' "${VERCEL_GIT_COMMIT_MESSAGE:-}" | grep -Eq '\[(skip vercel|skip ci|batch)\]'; then
  echo 'Skipping Vercel build: commit message contains skip/batch marker.'
  exit 0
fi

if [ -n "${VERCEL_GIT_PREVIOUS_SHA:-}" ] && git cat-file -e "${VERCEL_GIT_PREVIOUS_SHA}" 2>/dev/null; then
  if git diff --quiet "${VERCEL_GIT_PREVIOUS_SHA}" HEAD -- . ':(exclude)docs/**' ':(exclude)tests/**' ':(exclude).claude/**' ':(exclude).agents/**' ':(exclude)*.md'; then
    echo 'Skipping Vercel build: only non-runtime docs/tests/markdown changed.'
    exit 0
  fi
fi

exit 1
