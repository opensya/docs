<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1440 768"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <!-- Gradient : transparent → noir → transparent -->
      <linearGradient id="thread-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-opacity="0" />
        <stop offset="50%" stop-color="currentColor" stop-opacity="1" />
        <stop offset="100%" stop-opacity="0" />
      </linearGradient>

      <!-- Lignes droites réparties sur toute la largeur -->
      <g id="threads">
        <!-- Côté gauche -->
        <path d="M-89 0l108 768" />
        <path d="M-25 0l108 768" />
        <path d="M15 0l108 768" />
        <path d="M64 0l108 768" />
        <path d="M101 0l108 768" />
        <path d="M134 0l108 768" />
        <path d="M184 0l108 768" />
        <path d="M229 0l108 768" />
        <path d="M263 0l108 768" />
        <path d="M337 0l108 768" />
        <path d="M389 0l108 768" />

        <!-- Zone centrale -->
        <path d="M450 0l108 768" />
        <path d="M510 0l108 768" />
        <path d="M570 0l108 768" />
        <path d="M630 0l108 768" />
        <path d="M690 0l108 768" />
        <path d="M750 0l108 768" />
        <path d="M810 0l108 768" />
        <path d="M870 0l108 768" />
        <path d="M930 0l108 768" />

        <!-- Côté droit -->
        <path d="M981 0l108 768" />
        <path d="M1016 0l108 768" />
        <path d="M1058 0l108 768" />
        <path d="M1104 0l108 768" />
        <path d="M1140 0l108 768" />
        <path d="M1185 0l108 768" />
        <path d="M1227 0l108 768" />
        <path d="M1261 0l108 768" />
        <path d="M1346 0l108 768" />
        <path d="M1384 0l108 768" />
      </g>
    </defs>

    <!-- Trame -->
    <g
      fill="none"
      stroke="url(#thread-grad)"
      stroke-width="1"
      stroke-linecap="round"
      stroke-linejoin="round"
      opacity="0.45"
    >
      <use href="#threads" />
    </g>
  </svg>
</template>
