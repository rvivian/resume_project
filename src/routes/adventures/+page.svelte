<script>
  const trips = [
    { name: "Kesugi Ridge Traverse", place: "Denali State Park", blurb: "Alpine tundra, glacial views, and a stubborn headwind.", href: "#" },
    { name: "Lost Lake Trail", place: "Chugach National Forest", blurb: "Blue lakes, rolling meadows, and a surprise marmot.", href: "#" },
  ];
</script>

<section class="container py-16 prose prose-slate">
  <h1>Adventures</h1>
  <p>Trip reports and trail notes—because uptime matters outdoors too.</p>
  <div class="mt-8 grid md:grid-cols-2 gap-6 not-prose">
    {#each trips as t}
      <article class="card p-6">
        <h3 class="text-xl font-semibold">{t.name}</h3>
        <p class="text-gray-700">{t.place}</p>
        <p class="text-gray-600 mt-2">{t.blurb}</p>
        <a class="link mt-3 inline-block" href={t.href}>Read more</a>
      </article>
    {/each}
  </div>
</section>
