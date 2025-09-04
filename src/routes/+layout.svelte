<script>
  import "../app.css";
  import { onMount } from "svelte";
  import Navbar from "$lib/components/Navbar.svelte";
  import Footer from "$lib/components/Footer.svelte";
  onMount(() => {
    const skip = document.getElementById("skip-to-content");
    if (skip) {
      skip.addEventListener("click", (e) => {
        const main = document.querySelector("main");
        if (main) {
          e.preventDefault();
          main.setAttribute("tabindex", "-1");
          main.focus({ preventScroll: true });
          main.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  });
</script>
<svelte:head>
  <meta name="theme-color" content="#4F7C5B" />
</svelte:head>
<a id="skip-to-content" href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:bg-white focus:text-black focus:px-3 focus:py-2 focus:rounded-md focus:shadow">Skip to content</a>
<div class="min-h-screen flex flex-col">
  <Navbar />
  <main id="main" class="flex-1">
    <slot />
  </main>
  <Footer />
</div>
