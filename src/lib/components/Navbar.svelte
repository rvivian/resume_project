<script>
  let open = false;
  const nav = [
    { href: "/", label: "Resume" },
    { href: "/blog", label: "Blog" },
    { href: "/adventures", label: "Adventures" },
    { href: "/contact", label: "Contact" },
  ];
</script>

<header class="sticky top-0 z-30 backdrop-blur bg-[rgb(var(--bg))]/80 border-b border-[color:rgb(214,201,184)]">
  <div class="container h-16 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2 font-semibold tracking-tight">
      <span class="inline-block h-6 w-6 rounded-md bg-[color:rgb(79,124,91)]"></span>
      <span>Rhyss Vivian</span>
    </a>
    <nav class="hidden md:flex items-center gap-6">
      {#each nav as n}
        <a class="text-gray-700 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded" href={n.href}>{n.label}</a>
      {/each}
    </nav>
    <button class="md:hidden inline-flex items-center justify-center rounded-md border px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2" aria-label="Toggle menu" on:click={() => (open = !open)}>
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}" />
      </svg>
    </button>
  </div>
  {#if open}
    <div class="md:hidden border-t border-[color:rgb(214,201,184)] bg-[rgb(var(--bg))]">
      <div class="container py-2 flex flex-col">
        {#each nav as n}
          <a class="py-2 text-gray-700 hover:text-black" href={n.href} on:click={() => (open = false)}>{n.label}</a>
        {/each}
      </div>
    </div>
  {/if}
</header>
