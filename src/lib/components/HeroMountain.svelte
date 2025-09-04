<script>
  export let title = "Rhyss Vivian";
  export let subtitle = "Enterprise Architect · Builder of resilient systems";
</script>

<section class="relative overflow-hidden">
  <div class="absolute inset-0 pointer-events-none opacity-80">
    <!-- stylized mountains (SVG) -->
    <svg viewBox="0 0 1440 320" class="w-full h-full">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#E7F0F7"/>
          <stop offset="100%" stop-color="#F7F3EE"/>
        </linearGradient>
      </defs>
      <rect width="1440" height="320" fill="url(#sky)"/>
      <path fill="#9FBED6" d="M0,192L80,170.7C160,149,320,107,480,96C640,85,800,107,960,144C1120,181,1280,235,1360,261.3L1440,288L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"/>
      <path fill="#4F7C5B" d="M0,240L120,224C240,208,480,176,720,165.3C960,155,1200,165,1320,170.7L1440,176L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"/>
      <path fill="#355E3B" d="M0,256L80,245.3C160,235,320,213,480,208C640,203,800,213,960,229.3C1120,245,1280,267,1360,277.3L1440,288L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"/>
    </svg>
  </div>

  <div class="container relative z-10 py-20 md:py-28">
    <div class="max-w-3xl">
      <h1 class="text-4xl md:text-6xl font-semibold tracking-tight text-emerald-900 drop-shadow-sm">
        {title}
      </h1>
      <p class="mt-4 text-lg md:text-xl text-gray-700">{subtitle}</p>
      <div class="mt-6 flex flex-wrap gap-3">
        <a href="/#experience" class="inline-flex items-center justify-center rounded-xl border px-4 py-2 bg-white/70 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">Experience</a>
        <a href="/adventures" class="inline-flex items-center justify-center rounded-xl border px-4 py-2 bg-white/70 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">Adventures</a>
        <a href="/blog" class="inline-flex items-center justify-center rounded-xl border px-4 py-2 bg-white/70 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">Blog</a>
      </div>
    </div>
  </div>
</section>
