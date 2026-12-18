# diff-viewer

The diff viewer from the learning frontend-base port, copied here to read
openedx/frontend-app-catalog#179 and changed for it. `index.html` and `serve.py` come from
`bin/diff-viewer/` at the bairf tag `project-archive/learning-frontend-base` (9c17632).

```sh
diff-viewer/make-patch -o diff-viewer/179-a745972.patch
python3 diff-viewer/serve.py diff-viewer/179-a745972.patch   # then open http://127.0.0.1:8765/
```

The page loads `@pierre/diffs` from jsDelivr and rereads the patch on each load, so after
rerunning `make-patch`, reload.

## The patch

`make-patch` stands in for the port's `port-diff`, which read a manifest this repo does not
have. It writes the PR's diff as whole files (so the page can expand unchanged stretches), in
an order written into the script, source first and tests last:

- `pair <old> <new>`: a file the PR moved and rewrote, shown against the file on the base it
  came from. Git's rename detection is forced for the pair (`-M01%`, the pathspec limited to
  the two paths), so the patch has real `rename from` and `rename to` lines.
- `file <path>`: as `git diff` shows it.

It stops when the paths in its list and the paths of `git diff --name-only` differ, so a
push that adds or removes a file is noticed. The patch is named for the head it was made at.

## What changed from the port's copy

- `serve.py`: nothing.
- `index.html`, file list: the label beside each file says what happened to it (`edit`,
  `new`, `deleted`, `moved`) where the port's said which base it was shown against
  (`master`, `prev`, `new`); a moved file's tooltip names the file it came from; one
  "Tests" heading marks the first test file.
- `index.html`, whole files: a moved file keeps its old name when the two sides are rebuilt,
  so the view still has it as a rename (`prevName` set, type `rename-changed`); a deleted file
  is shown as parsed.
- `index.html`, paths: git's default `a/` and `b/` prefixes, where the port used `master/`,
  `parent/` and `port/`.

## For the sidequest

What this copy needed that the port's did not, as input for moving the viewer to bairf
`main`: a patch from any two refs with no manifest; a reading order chosen by hand; pairing a
new file with the file it replaced when git sees a delete and an add; labels that do not
assume the port's three bases. The first line `port-diff: whole files` is still what tells
the page the patch holds whole files.
