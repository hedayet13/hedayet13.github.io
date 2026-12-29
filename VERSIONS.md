# Website versions

- **Current website:** the Jekyll portfolio in the repository root, published at `https://hedayet13.github.io/`.
- **Version 1:** the original HTML website in `v1/`, published at `https://hedayet13.github.io/v1/` by the same deployment. The new website footer links to it.
- **Original source snapshot:** Git tag `v1.0.0`, pointing to commit `81d47173eddc267bca1abc79ffb31a8eaa592039` from the original GitHub repository.

The archive includes its own stylesheets, JavaScript, JSON data, images, and documents. Root-relative document and image links in the archive were changed to `/v1/` so they continue to use the archived files. Shared assets missing from the redesign were restored from the original repository; existing redesign assets were retained.

## Publish

After signing in to GitHub through your Git client, run these commands from this directory:

```bash
git push origin refs/tags/v1.0.0
git push -u origin master
```

In repository **Settings → Pages → Build and deployment**, select **GitHub Actions**. The workflow in `.github/workflows/pages.yml` builds the root website and its `v1/` directory together. Check that the workflow succeeds before sharing the new links.

## Preview

```bash
bundle exec jekyll serve
```

Open `http://127.0.0.1:4000/` for the redesign and `http://127.0.0.1:4000/v1/` for the archive. The tag preserves the original source separately from the path adjustments needed for hosting under `/v1/`.
