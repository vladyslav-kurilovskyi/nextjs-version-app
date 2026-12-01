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

## Release

Pushing a tag `vX.Y.Z` builds and publishes `ghcr.io/vladyslav-kurilovskyi/nextjs-version-app:X.Y.Z` and
`:latest`.

```bash
git tag v0.1.0
git push origin v0.1.0
```

## Related repos

- [helm-charts](https://github.com/vladyslav-kurilovskyi/helm-charts): the Helm chart that runs this image
  and sets the chart variables.
- [infra](https://github.com/vladyslav-kurilovskyi/infra): Terraform that deploys the chart to namespace
  `dev` on a local k3s cluster.
