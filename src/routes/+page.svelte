<script>
  import HeroMountain from "$lib/components/HeroMountain.svelte";
  const experience = [
    { role: "Enterprise Architect", company: "Chugach Government Solutions", period: "2024 — Present", points: [
      "Defined 12–36 month roadmap aligned to 10-year corporate strategy (EU expansion, digital transformation, M&A).",
      "Drove legacy retirement and cloud migration with CMMC v2 and NIST 800-171 compliance targets.",
      "Led cross-functional architecture reviews improving resiliency and cost efficiency."
    ]},
    { role: "Senior Solutions Architect", company: "Previous Org", period: "2019 — 2024", points: [
      "Delivered multi-tenant platform modernization and observability rollouts.",
      "Championed IaC and zero-trust patterns across teams."
    ]}
  ];
  const projects = [
    { name: "Secure Cloud Migration", stack: "AWS · Terraform · SSO · SAML", blurb: "Lift-and-evolve migration, policy-as-code, automated guardrails."},
    { name: "Data Platform Revamp", stack: "Delta Lake · dbt · Airflow", blurb: "Unified pipelines, lineage, and governance."},
  ];
  const skills = ["Enterprise Architecture", "Cloud (AWS/Azure)", "Zero Trust", "Kubernetes", "CI/CD", "Observability", "Risk & Compliance (CMMC/NIST)", "Data Platforms"];
  const education = [
    { degree: "B.S. in Computer Science", org: "Some University", year: "2012" }
  ];
</script>

<HeroMountain title="Rhyss Vivian" subtitle="Enterprise Architect · Cloud, Security, and Systems Reliability" />

<section class="container py-12 md:py-16 prose prose-slate">
  <h2>Summary</h2>
  <p class="lead">Enterprise Architect focused on pragmatic, security-first systems. I like clean edges, boring reliability, and shipping value quickly.</p>
</section>

<section id="experience" class="container py-8 md:py-12">
  <h2 class="text-2xl md:text-3xl font-semibold tracking-tight">Experience</h2>
  <div class="mt-6 space-y-6">
    {#each experience as x}
      <article class="card p-6">
        <div class="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
          <h3 class="text-xl font-semibold">{x.role} · <span class="text-gray-700">{x.company}</span></h3>
          <p class="text-gray-600">{x.period}</p>
        </div>
        <ul class="mt-3 list-disc pl-5 text-gray-700 space-y-1">
          {#each x.points as p}<li>{p}</li>{/each}
        </ul>
      </article>
    {/each}
  </div>
</section>

<section class="container py-8 md:py-12 grid md:grid-cols-2 gap-6">
  <div class="card p-6">
    <h2 class="text-2xl font-semibold">Projects</h2>
    <div class="mt-4 space-y-4">
      {#each projects as p}
        <div>
          <h3 class="font-semibold">{p.name}</h3>
          <p class="text-gray-600">{p.blurb}</p>
          <p class="text-sm text-gray-500 mt-1">{p.stack}</p>
        </div>
      {/each}
    </div>
  </div>
  <div class="card p-6">
    <h2 class="text-2xl font-semibold">Skills</h2>
    <ul class="mt-4 flex flex-wrap gap-2">
      {#each skills as s}
        <li class="px-3 py-1 rounded-full border border-[color:rgb(214,201,184)] bg-white/70">{s}</li>
      {/each}
    </ul>
    <div class="mt-6">
      <h2 class="text-2xl font-semibold">Education</h2>
      <ul class="mt-2 text-gray-700">
        {#each education as e}
          <li>{e.degree} — {e.org} ({e.year})</li>
        {/each}
      </ul>
    </div>
  </div>
</section>
