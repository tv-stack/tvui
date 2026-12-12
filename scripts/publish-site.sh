#!/usr/bin/env bash
# Publishes a built site folder to a branch of another git repository: the org's Pages repository
# (tv-stack/tv-stack.github.io), which serves it at https://tv-stack.github.io/. Used by
# .github/workflows/pages.yml; see the tvui-deploy skill.
#
#   scripts/publish-site.sh <site-dir> <git-url> <branch> [message]
#
# The branch gets one new commit whose files are exactly <site-dir>, plus .nojekyll (Pages would
# otherwise run Jekyll, which drops folders that start with "_", such as Astro's _astro/). It is
# created if missing. Authentication comes from the environment (GIT_SSH_COMMAND with a deploy key).
set -euo pipefail

site=$1 url=$2 branch=$3 message=${4:-"Deploy the tvui site"}
[ -f "$site/index.html" ] || { echo "No $site/index.html: build the site first." >&2; exit 1; }

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
if git ls-remote --exit-code --heads "$url" "$branch" >/dev/null 2>&1; then
  git clone --quiet --depth 1 --branch "$branch" "$url" "$work"
else
  git init --quiet "$work"
  git -C "$work" checkout --quiet -b "$branch"
  git -C "$work" remote add origin "$url"
fi

# Replace every tracked file with the site's.
git -C "$work" rm -r --quiet --ignore-unmatch . >/dev/null
cp -R "$site"/. "$work"/
touch "$work/.nojekyll"

git -C "$work" add -A
if git -C "$work" diff --cached --quiet; then
  echo "The site is unchanged: nothing to publish."
  exit 0
fi
git -C "$work" -c user.name="tvui deploy" -c user.email="tvui-deploy@users.noreply.github.com" commit --quiet -m "$message"
git -C "$work" push --quiet origin "$branch"
echo "Published $site to $branch of $url."
