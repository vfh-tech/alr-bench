# Optional Docker evaluator

Install Docker Engine and pull the evaluator image before a run:

```sh
docker pull node:22.16.0
npm run bench -- --agent mock --suite smoke --evaluator docker
```

The evaluator starts a fresh container for each check with no network, read-only
filesystem, non-root user, CPU/memory/PID limits and no Linux capabilities. The
candidate and evaluator check files are bind-mounted read-only. Docker is **not**
used to launch the coding agent. Use an independently isolated VM/container for
live agent execution. Do not mount the Docker socket into an agent container.
Use the local evaluator only for trusted fixtures/candidates. Image tag is pinned
but not an immutable digest; record the digest in formal experiments. Docker
execution has not been tested in the build environment.
