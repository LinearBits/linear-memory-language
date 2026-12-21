# Contributing to the Memory Language

Read [AGENTS.md](AGENTS.md) and the [Memory Room Grammar v3.1](docs/memory-room-grammar-v3-human-inference.md) before you change a room, a spec or the workstation. Big O City has its own checks; see [city/CONTRIBUTING.md](city/CONTRIBUTING.md).

1. Describe the room, spec or behavior you want to change, and why.
2. Follow the [authoring guide](docs/AUTHORING.md) for a new or changed room. Keep each room's spec and render prompt in step, and record the source of any artwork or text you did not create.
3. For city changes, follow the [public build and test steps](README.md#build-big-o-city). For specs, the grammar or `web/`, check out [`linear-bits`](https://github.com/LinearBits/linear-bits) beside this repository and run the matching [gate](docs/ARCHITECTURE.md#gates). Describe the checks you ran in the pull request.

Do not submit problem statements copied from other sites, private learner data, credentials, or artwork with unclear publication rights.

## Contributor agreement

Before your first pull request can merge, you sign the [LinearBits Contributor Assignment Agreement](CLA.md) using the acceptance instructions in the agreement. It assigns the copyright in your contribution to LinearBits and grants you back a license to use your own work. LinearBits can then keep the project open source and also offer it under commercial terms. If you contribute for an employer, make sure you are allowed to sign for it.

If no bot responds, follow the **How to accept** section of [CLA.md](CLA.md) and link to your acceptance comment or arrange a paper signature as described there. Maintainers verify the agreement before merging a contribution.

Mark anything you did not write yourself with its source and license. Do not submit material you do not have the right to contribute.

## Conduct and security

Everyone participating follows the [Code of Conduct](CODE_OF_CONDUCT.md). Report security issues via [SECURITY.md](SECURITY.md).

## Review and merge

Open a focused pull request against `main`. Use a title that will make sense in the commit history. Link the issue, explain the trade-offs and include the checks you ran, their results and any gaps.

- A [code owner](.github/CODEOWNERS) reviews the change. A new change to the diff dismisses stale approvals.
- Resolve review conversations before merging. If an administrator is the only eligible reviewer and wrote the change, they can use the review exception on the pull request and record the reason there.
- Squash the pull request into one commit. GitHub removes the merged branch in this repository. Direct pushes, force pushes and deletion of the default branch are blocked.
- Treat `v*` and `release/*` tags as permanent. Publish a new version to correct a release.

See [Support](SUPPORT.md) for questions, the [code of conduct](CODE_OF_CONDUCT.md) for participation standards and the [security policy](SECURITY.md) for confidential reports.
