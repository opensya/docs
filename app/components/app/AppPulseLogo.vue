<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1440 768"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <!-- Fils droits -->
      <g id="threads-outer-a">
        <path pathLength="100" d="M-89 0l108 768" />
        <path pathLength="100" d="M64 0l108 768" />
        <path pathLength="100" d="M184 0l108 768" />
        <path pathLength="100" d="M337 0l108 768" />
        <path pathLength="100" d="M981 0l108 768" />
        <path pathLength="100" d="M1104 0l108 768" />
        <path pathLength="100" d="M1227 0l108 768" />
        <path pathLength="100" d="M1384 0l108 768" />
      </g>
      <g id="threads-outer-b">
        <path pathLength="100" d="M-25 0l108 768" />
        <path pathLength="100" d="M101 0l108 768" />
        <path pathLength="100" d="M229 0l108 768" />
        <path pathLength="100" d="M389 0l108 768" />
        <path pathLength="100" d="M1016 0l108 768" />
        <path pathLength="100" d="M1140 0l108 768" />
        <path pathLength="100" d="M1261 0l108 768" />
      </g>
      <g id="threads-outer-c">
        <path pathLength="100" d="M15 0l108 768" />
        <path pathLength="100" d="M134 0l108 768" />
        <path pathLength="100" d="M263 0l108 768" />
        <path pathLength="100" d="M929 0l108 768" />
        <path pathLength="100" d="M1058 0l108 768" />
        <path pathLength="100" d="M1185 0l108 768" />
        <path pathLength="100" d="M1346 0l108 768" />
      </g>

      <!-- Contours logo -->
      <path
        id="thread-left-outline"
        pathLength="100"
        d="M800 0 L814 100 Q820 147 782 122 L660 41 Q642 29 628 58 L495 335 C467 394 493 450 542 473 L612 506 Q650 524 658 581 L684 768"
      />
      <path
        id="thread-right-outline"
        pathLength="100"
        d="M687 0 L714 192 Q721 243 756 262 L842 307 C898 336 912 401 887 452 L790 645 Q777 669 747 674 L584 695 Q550 700 556 741 L560 768"
      />

      <!-- Echo + joins -->
      <path
        id="thread-left-echo"
        pathLength="100"
        d="M750 0 L762 85 Q768 117 741 99 L660 45 Q644 34 631 61 L499 337 C472 394 496 445 545 468 L614 501 Q668 527 676 584 L702 768"
      />
      <path
        id="thread-right-echo"
        pathLength="100"
        d="M650 0 L677 192 Q686 232 750 266 L840 313 C892 340 906 401 882 450 L786 643 Q776 665 746 670 L584 691 Q529 697 535 741 L539 768"
      />
      <g id="threads-join-a">
        <path pathLength="100" d="M845 0 L858 90 Q872 169 804 130 L781 115" />
        <path pathLength="100" d="M542 473 Q471 440 485 540 L517 768" />
        <path pathLength="100" d="M772 679 Q813 672 822 720 L829 768" />
      </g>
      <g id="threads-join-b">
        <path pathLength="100" d="M453 0 L484 220 Q495 298 535 252" />
        <path pathLength="100" d="M847 532 Q885 457 899 558 L929 768" />
      </g>

      <!-- Centre -->
      <g id="threads-center-a">
        <path pathLength="100" d="M508 0 L522 100 Q528 140 565 189" />
        <path pathLength="100" d="M591 496 Q607 514 614 564 L630 681" />
        <path pathLength="100" d="M883 0 L925 298 Q931 341 891 377" />
        <path pathLength="100" d="M595 694 Q619 691 624 727 L630 768" />
      </g>
      <g id="threads-center-b">
        <path pathLength="100" d="M548 0 L557 64 Q562 99 597 123" />
        <path pathLength="100" d="M565 484 Q572 494 579 544 L599 686" />
        <path pathLength="100" d="M873 480 Q918 475 925 525 L959 768" />
        <path pathLength="100" d="M716 678 Q749 674 755 717 L762 768" />
      </g>

      <g id="thread-pulse-tracks">
        <use
          href="#threads-outer-a"
          class="thread-pulse"
          style="--duration: 19.5s; --delay: -1s"
        />
        <use
          href="#threads-outer-b"
          class="thread-pulse"
          style="--duration: 21.5s; --delay: -7s"
        />
        <use
          href="#threads-outer-c"
          class="thread-pulse"
          style="--duration: 23.5s; --delay: -13s"
        />
        <use
          href="#thread-left-outline"
          class="thread-pulse"
          style="--duration: 23s; --delay: -4s"
        />
        <use
          href="#thread-right-outline"
          class="thread-pulse"
          style="--duration: 24.5s; --delay: -16s"
        />
        <use
          href="#thread-left-echo"
          class="thread-pulse"
          style="--duration: 22s; --delay: -10s"
        />
        <use
          href="#thread-right-echo"
          class="thread-pulse"
          style="--duration: 24s; --delay: -19s"
        />
        <use
          href="#threads-join-a"
          class="thread-pulse"
          style="--duration: 17s; --delay: -2.5s"
        />
        <use
          href="#threads-join-b"
          class="thread-pulse"
          style="--duration: 18.5s; --delay: -9s"
        />
        <use
          href="#threads-center-a"
          class="thread-pulse"
          style="--duration: 16s; --delay: -5.5s"
        />
        <use
          href="#threads-center-b"
          class="thread-pulse"
          style="--duration: 18s; --delay: -12.5s"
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
      <g opacity=".24">
        <use href="#threads-outer-a" />
        <use href="#threads-outer-b" />
        <use href="#threads-outer-c" />
      </g>
      <g opacity=".52">
        <use href="#thread-left-outline" />
        <use href="#thread-right-outline" />
      </g>
      <g opacity=".34">
        <use href="#thread-left-echo" />
        <use href="#thread-right-echo" />
        <use href="#threads-join-a" />
        <use href="#threads-join-b" />
      </g>
      <g opacity=".22">
        <use href="#threads-center-a" />
        <use href="#threads-center-b" />
      </g>
    </g>

    <!-- Impulsions (fines + partie large vers le bas) -->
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
  /* stroke: var(--color-ink-600); */
  stroke: var(--color-brand-700);
}

.dark {
  .g-main {
    stroke: var(--color-ink-200);
  }

  .thread-lights {
    stroke: var(--color-ink-100);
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
