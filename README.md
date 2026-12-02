# nextjs-version-app

A small Next.js app that reports its own version, the Next.js version it runs on, and the
version of the Helm chart that deployed it.

## Endpoints

| Path | Response |
|------|----------|
| `/` | HTML table with the versions below |
| `/api/version` | `{"app":{"name","version"},"nextjs":{"version"},"chart":{"name","version"}}` |
| `/api/healthz` | `{"status":"ok"}` |

The chart fields come from the environment at request time:

- `HELM_CHART_NAME`
- `HELM_CHART_VERSION`

If either is unset or empty, its field is `unknown`.

## Run locally

```bash
npm ci
npm run dev
curl -s localhost:3000/api/version
```

## Run with Docker

```bash
docker build -t nextjs-version-app .
docker run --rm -p 3000:3000 \
  -e HELM_CHART_NAME=nextjs-version-app -e HELM_CHART_VERSION=0.0.1 \
  nextjs-version-app
```

The image runs as the non-root `node` user and listens on port 3000.

## Release flow

Every push to `main` releases, except a push that changes only `README.md`. The `release`
workflow:

1. Bumps the patch version in `package.json` and commits it as `github-actions[bot]`
   (`chore(release): vX.Y.Z [skip ci]`).
2. Builds and pushes `ghcr.io/vladyslav-kurilovskyi/nextjs-version-app:X.Y.Z` and `:latest`.
3. Tags the commit `vX.Y.Z`.
4. Sends an `app-released` event with the new version to
   [helm-charts](https://github.com/vladyslav-kurilovskyi/helm-charts), which releases a chart for
   it and notifies [infra](https://github.com/vladyslav-kurilovskyi/infra), where Argo CD deploys it
   to namespace `dev`.

Do not edit the version by hand. If a run fails before tagging, rerunning it releases the same
version instead of bumping again.

The event in step 4 needs the repository secret `GITOPS_TOKEN`: a fine-grained token with
`Contents: Read and write` on `helm-charts` and `infra`. Everything else uses the built-in
`GITHUB_TOKEN`.

## Related repos

- [helm-charts](https://github.com/vladyslav-kurilovskyi/helm-charts): the Helm chart that runs this image
  and sets the chart variables.
- [infra](https://github.com/vladyslav-kurilovskyi/infra): Terraform that bootstraps Argo CD on a local
  k3s cluster, and the manifest that pins the chart version running in namespace `dev`.
