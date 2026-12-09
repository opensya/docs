---
index: K8mR4vN2pL7xQ9wB
locale: en
title: "ORuntime: One codebase, multiple JavaScript runtimes"
subtitle: "Build beyond the specifics of individual runtime environments."
description: "We are releasing the first version of ORuntime, an open-source library that simplifies software development across multiple JavaScript runtimes."
author: "Mamadou DIA"
date: "12/08/2026 10:32"
category: "news"
cover: /images/introducing-oruntime/blog.png
meta:
  title: "Introducing ORuntime — Opensya"
  description: "Discover ORuntime, an open-source JavaScript library designed to reduce the complexity of working across different runtime environments."
---

We are releasing the first version of ORuntime, an open-source library that simplifies software development across multiple JavaScript runtimes.

JavaScript is no longer limited to Node.js and the browser. Bun, Deno, and edge environments offer developers new possibilities, with different execution models, performance characteristics, and use cases.

This diversity is a strength of the JavaScript ecosystem. However, it raises a question for those building libraries, frameworks, or developer tools: how can we take advantage of these environments without maintaining multiple implementations of the same code?

ORuntime was built to address this question.

## Writing runtime-independent code

Consider a simple requirement: accessing an environment variable.

In Node.js, we use `process.env`. In Deno, we have `Deno.env`. In a browser, neither of these interfaces exists.

These differences are legitimate. Each environment addresses specific needs. But when building a library intended to run across multiple environments, handling these differences becomes an additional responsibility.

And environment variables are just one example. The same challenges arise when retrieving command-line arguments, managing permissions, detecting available APIs, or handling errors.

ORuntime provides a common interface for some of these operations while respecting the specifics of each environment.

```typescript
import { createRuntimeAdapter } from "oruntime";

const runtime = createRuntimeAdapter();

console.log(runtime.name);
console.log(runtime.version);
console.log(runtime.getEnv("NODE_ENV"));
console.log(runtime.argv());
```

The code remains the same. ORuntime adapts its behavior to the environment in which it runs.

## Detecting capabilities rather than assuming availability

Identifying a runtime is not always enough to determine what it can do.

Two environments may share certain APIs without offering the same capabilities. An API may also be available without the program having the necessary permissions to use it.

ORuntime allows developers to inspect the available capabilities directly.

```typescript
import { createRuntimeAdapter } from "oruntime";

const runtime = createRuntimeAdapter();

if (runtime.capabilities.fileSystem) {
  // Use a feature that requires file system access.
}

if (runtime.capabilities.fetch) {
  // Perform an HTTP request.
}
```

This approach makes it possible to build software that adapts its behavior to its environment, rather than relying on multiple runtime-specific conditions for Node.js, Bun, or Deno.

## What this first release offers

ORuntime provides a focused set of features.

::card-group
  ::card
  ---
  title: Runtime detection
  icon: i-lucide-cpu
  ---
  Identify the JavaScript runtime in which your code is running.
  ::

  ::card
  ---
  title: Capability detection
  icon: i-lucide-scan
  ---
  Identify the features available in the current runtime environment.
  ::

  ::card
  ---
  title: Universal adapter
  icon: i-lucide-plug
  ---
  Access environment variables, command-line arguments, and the working directory through a common interface.
  ::

  ::card
  ---
  title: HTTP requests
  icon: i-lucide-globe
  ---
  Use Fetch with consistent timeout, cancellation, and error handling.
  ::

  ::card
  ---
  title: Timing utilities
  icon: i-lucide-timer
  ---
  Work with utilities for delays and asynchronous operations.
  ::

  ::card
  ---
  title: URL manipulation
  icon: i-lucide-link
  ---
  Build and modify URLs without mutating the original objects.
  ::

  ::card
  ---
  title: Error normalization
  icon: i-lucide-shield-alert
  ---
  Handle errors through a common model, regardless of the runtime.
  ::
::

### Supported environments

| Environment | Detection | Adapter |
| --- | --- | --- |
| Node.js | Yes | Yes |
| Bun | Yes | Yes |
| Deno | Yes | Yes |
| Cloudflare Workers | Yes | Limited |
| Browser | Yes | Limited |

::note
Available features depend on the capabilities and restrictions of each environment. ORuntime does not attempt to reproduce native APIs when they are unavailable.
::

## Abstracting only what needs to be abstracted

ORuntime is not intended to become a comprehensive abstraction layer over JavaScript.

We are not trying to replace native APIs, create a new runtime, or reproduce the features of libraries specializing in HTTP servers, storage, or WebSockets.

When common standards exist, we favor their use. When differences introduce additional complexity for developers, ORuntime aims to reduce it.

The library should remain simple, focused, and easy to integrate.

## A project aligned with Opensya's approach

At Opensya, we develop open-source projects around a simple idea: what we build for one application should be reusable elsewhere.

ORuntime is a natural extension of this approach.

Rather than addressing runtime compatibility challenges separately in each project, we chose to build an independent library that anyone can use in their own developments.

Whether you are building a framework, a library, a command-line tool, or an application, the choice of a runtime should not impose unnecessary constraints on software design.

## Getting started with ORuntime

ORuntime is distributed in ESM format under the ISC license.

### Installation

::code-group

```bash [pnpm]
pnpm add oruntime
```

```bash [yarn]
yarn add oruntime
```

```bash [npm]
npm install oruntime
```

```bash [bun]
bun add oruntime
```

```bash [deno]
deno add npm:oruntime
```

::

### First steps

Here is how to perform an HTTP request with a five-second timeout.

```typescript
import { fetchJSON } from "oruntime";

interface User {
  id: string;
  name: string;
}

const user = await fetchJSON<User>(
  "https://example.com/api/user",
  {
    timeout: 5_000,
  },
);

console.log(user);
```

## What's next?

This first release lays the foundations of the project. Its evolution will be guided by the real-world needs of the projects that use it, without attempting to cover every difference between JavaScript runtimes.

The source code is open. Contributions, feedback, and suggestions for improvement are welcome.

Multiple runtimes, more possibilities, fewer constraints on the code we write.

::card
---
title: Explore ORuntime
icon: i-simple-icons-github
to: https://github.com/opensya/oruntime
target: _blank
---
Explore the source code, discover the features, and contribute to the project's development.
::
