# Verification and deployment

GitHub Actions runs Verify on the VPS for trusted pull requests and main.
After an application merge passes Verify, the VPS automatically publishes to
GHCR and deploys through PrismaServer. Check the VPS deployment status on the
main commit. Fork PRs do not run on the production host.

For manual recovery run these commands from PrismaServer on the production VPS.

```bash
k8s/scripts/release-image.sh production portfolio
# To restore the previous healthy version
k8s/scripts/rollback.sh production portfolio
```

The operator command checks out main, tests the source, builds on the VPS,
pushes to GHCR, scans and smoke-tests the immutable digest, verifies the VPS
signature and promotes through a tested PrismaServer GitOps PR. Argo CD
reconciles production. The command waits for deployment observation.

Use the [VPS runbook](https://github.com/rstride/PrismaServer/blob/main/docs/vps/deploy.md)
for credentials, verification and recovery. No package writer or deployment
App key is needed in this repository's Actions secrets.
