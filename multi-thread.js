import { Worker, isMainThread } from "worker_threads";
import { fileURLToPath } from "url";

if (isMainThread) {
  // Spawn 8 system level threads. Because my cpu has 8 cores, it will run in parallel.
  for (let i = 0; i < 8; i++) {
    new Worker(fileURLToPath(import.meta.url));
  }
} else {
  // This code will run in each worker thread.
  while (true) {
    // Do some CPU intensive work here.
  }
}
