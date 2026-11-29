<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1440 768"
    preserveAspectRatio="xMidYMid slice"
    class="w-full h-full"
  >
    <defs>
      <!-- Fils droits (gauche) -->
      <g id="threads-left-a">
        <path pathLength="100" d="M-89 0l108 768" />
        <path pathLength="100" d="M64 0l108 768" />
        <path pathLength="100" d="M184 0l108 768" />
        <path pathLength="100" d="M337 0l108 768" />
      </g>
      <g id="threads-left-b">
        <path pathLength="100" d="M-25 0l108 768" />
        <path pathLength="100" d="M101 0l108 768" />
        <path pathLength="100" d="M229 0l108 768" />
        <path pathLength="100" d="M389 0l108 768" />
      </g>
      <g id="threads-left-c">
        <path pathLength="100" d="M15 0l108 768" />
        <path pathLength="100" d="M134 0l108 768" />
        <path pathLength="100" d="M263 0l108 768" />
      </g>

      <!-- Fils droits (droite) -->
      <g id="threads-right-a">
        <path pathLength="100" d="M981 0l108 768" />
        <path pathLength="100" d="M1104 0l108 768" />
        <path pathLength="100" d="M1227 0l108 768" />
        <path pathLength="100" d="M1384 0l108 768" />
      </g>
      <g id="threads-right-b">
        <path pathLength="100" d="M1016 0l108 768" />
        <path pathLength="100" d="M1140 0l108 768" />
        <path pathLength="100" d="M1261 0l108 768" />
      </g>
      <g id="threads-right-c">
        <path pathLength="100" d="M929 0l108 768" />
        <path pathLength="100" d="M1058 0l108 768" />
        <path pathLength="100" d="M1185 0l108 768" />
        <path pathLength="100" d="M1346 0l108 768" />
      </g>

      <!-- Fils centraux -->
      <g id="threads-center-a">
        <path pathLength="100" d="M508 0l108 768" />
        <path pathLength="100" d="M548 0l108 768" />
        <path pathLength="100" d="M591 0l108 768" />
        <path pathLength="100" d="M630 0l108 768" />
      </g>
      <g id="threads-center-b">
        <path pathLength="100" d="M716 0l108 768" />
        <path pathLength="100" d="M762 0l108 768" />
        <path pathLength="100" d="M800 0l108 768" />
        <path pathLength="100" d="M845 0l108 768" />
      </g>
      <g id="threads-center-c">
        <path pathLength="100" d="M873 0l108 768" />
        <path pathLength="100" d="M910 0l108 768" />
        <path pathLength="100" d="M950 0l108 768" />
      </g>

      <!-- Tracks pour les impulsions -->
      <g id="thread-pulse-tracks">
        <use
          href="#threads-left-a"
          class="thread-pulse"
          style="--duration: 19.5s; --delay: -1s"
        />
        <use
          href="#threads-left-b"
          class="thread-pulse"
          style="--duration: 21.5s; --delay: -7s"
        />
        <use
          href="#threads-left-c"
          class="thread-pulse"
          style="--duration: 23.5s; --delay: -13s"
        />
        <use
          href="#threads-right-a"
          class="thread-pulse"
          style="--duration: 20s; --delay: -4s"
        />
        <use
          href="#threads-right-b"
          class="thread-pulse"
          style="--duration: 22.5s; --delay: -10s"
        />
        <use
          href="#threads-right-c"
          class="thread-pulse"
          style="--duration: 24s; --delay: -16s"
        />
        <use
          href="#threads-center-a"
          class="thread-pulse"
          style="--duration: 18s; --delay: -2.5s"
        />
        <use
          href="#threads-center-b"
          class="thread-pulse"
          style="--duration: 17s; --delay: -9s"
        />
        <use
          href="#threads-center-c"
          class="thread-pulse"
          style="--duration: 19s; --delay: -14s"
        />
      </g>

      <filter
        id="thread-glow"
        filterUnits="userSpaceOnUse"
        x="-24"
        y="-24"
        width="1488"
        height="816"
      >
        <feGaussianBlur stdDeviation="1.4" />
      </filter>
    </defs>

    <!-- Trame de base -->
    <g
      fill="none"
      stroke-width="0.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="g-main"
    >
      <g opacity=".22">
        <use href="#threads-left-a" />
        <use href="#threads-right-a" />
      </g>
      <g opacity=".28">
        <use href="#threads-left-b" />
        <use href="#threads-right-b" />
      </g>
      <g opacity=".18">
        <use href="#threads-left-c" />
        <use href="#threads-right-c" />
      </g>
      <g opacity=".26">
        <use href="#threads-center-a" />
        <use href="#threads-center-b" />
        <use href="#threads-center-c" />
      </g>
    </g>

    <!-- Impulsions -->
    <g
      class="thread-lights"
      fill="none"
      stroke-width="0.35"
      stroke-linecap="round"
      stroke-linejoin="round"
      filter="url(#thread-glow)"
      aria-hidden="true"
    >
      <use
        href="#thread-pulse-tracks"
        opacity=".08"
        style="--pulse-dash: 3 117"
      />
      <use
        href="#thread-pulse-tracks"
        opacity=".16"
        style="--pulse-dash: 7 113"
      />
      <use
        href="#thread-pulse-tracks"
        opacity=".26"
        style="--pulse-dash: 11 109"
      />
      <use
        href="#thread-pulse-tracks"
        opacity=".38"
        style="--pulse-dash: 15 105"
      />
    </g>
  </svg>
</template>

<style scoped>
.g-main {
  stroke: var(--ui-text);
}

.thread-lights {
  stroke: var(--color-brand-700);
}

.dark {
  .g-main {
    stroke: var(--color-ink-700);
  }

  .thread-lights {
    stroke: var(--color-ink-600);
  }
}

.thread-pulse {
  stroke-dasharray: var(--pulse-dash, 14 106);
  stroke-dashoffset: 16;
  animation: thread-flow var(--duration, 20s) linear infinite;
  animation-delay: var(--delay, 0s);
}

@keyframes thread-flow {
  0% {
    stroke-dashoffset: 16;
  }
  94%,
  100% {
    stroke-dashoffset: -103;
  }
}

@media (prefers-reduced-motion: reduce) {
  .thread-lights {
    display: none;
  }
}
</style>
