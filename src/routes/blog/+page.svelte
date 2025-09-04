<script>
  const posts = [
    { title: "Architecture as a Product", date: "2025-08-01", href: "#" },
    { title: "Crawl-Walk-Run for CMMC v2", date: "2025-07-10", href: "#" }
  ];
</script>

<section class="container py-16 prose prose-slate">
  <h1>Blog</h1>
  <p>Long-form notes, strategy rambles, and technical retrospectives.</p>
  <div class="mt-8 space-y-4 not-prose">
    {#each posts as p}
      <a href={p.href} class="block card p-5 hover:bg-white transition">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">{p.title}</h3>
          <span class="text-sm text-gray-600">{p.date}</span>
        </div>
      </a>
    {/each}
  </div>
</section>
