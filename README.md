<!DOCTYPE html>
<html lang="fr" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#0A0B0E">
  <meta name="description" content="MJ Photography — Portrait, mariage, cérémonie et événementiel à Kinshasa.">
  <title>MJ Photography — Portrait & Événementiel</title>

  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700&family=Playfair+Display:ital,wght@0,600;1,400&display=swap" rel="stylesheet">

  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ["Montserrat", "sans-serif"],
            serif: ["Playfair Display", "serif"]
          },
          colors: {
            gold: "#D4A017",
            dark: "#0A0B0E",
            darkCard: "#14171D"
          }
        }
      }
    };
  </script>

  <style>
    html { scroll-padding-top: 5.5rem; }
    section[id] { scroll-margin-top: 5.5rem; }

    .header-logo {
      filter: brightness(1.15) saturate(1.2)
        drop-shadow(0 0 6px rgba(212, 160, 23, 0.35));
    }

    .hero-logo {
      filter: grayscale(1) brightness(2.35) contrast(1.45)
        drop-shadow(0 0 18px rgba(255, 255, 255, 0.5));
    }

    .hero-collage img {
      filter: blur(8px) saturate(1.35) contrast(1.05) brightness(0.7);
      transform: scale(1.12);
    }

    .album-card img,
    .album-photo img {
      transition: transform 0.45s ease;
    }

    .album-card:hover img,
    .album-card:focus-visible img,
    .album-photo:hover img,
    .album-photo:focus-visible img {
      transform: scale(1.05);
    }

    :focus-visible {
      outline: 3px solid #D4A017;
      outline-offset: 3px;
    }

    dialog::backdrop {
      background: rgba(0, 0, 0, 0.94);
    }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }

      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  </style>
</head>

<body id="top" class="bg-dark font-sans text-gray-100 antialiased selection:bg-gold selection:text-dark">

  <!-- Navigation -->
  <header class="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
      <a href="#top" aria-label="Accueil MJ Photography" class="flex items-center">
        <img
          src="https://lh3.googleusercontent.com/d/1IA2N39yZy75QWLq5anPbRKnbAY8uX4ZI"
          alt="MJ Photography"
          class="header-logo h-10 w-auto object-contain md:h-12"
        >
      </a>

      <nav aria-label="Navigation principale" class="hidden items-center space-x-8 text-sm font-medium md:flex">
        <a href="#portfolio" class="transition hover:text-gold">Portfolio</a>
        <a href="#prestations" class="transition hover:text-gold">Prestations</a>
        <a href="#studio" class="transition hover:text-gold">Le Studio</a>
        <a href="#contact" class="transition hover:text-gold">Contact</a>
      </nav>

      <div class="flex items-center gap-3">
        <a href="#contact" class="rounded bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-dark transition hover:bg-yellow-500 sm:px-5">
          Réserver
        </a>

        <button
          id="menu-button"
          type="button"
          aria-controls="mobile-menu"
          aria-expanded="false"
          aria-label="Ouvrir le menu"
          class="rounded border border-white/10 p-2 text-gray-200 transition hover:text-gold md:hidden"
        >
          <svg aria-hidden="true" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </div>

    <nav id="mobile-menu" aria-label="Navigation mobile" class="hidden border-t border-white/10 bg-black/95 px-6 py-4 text-sm md:hidden">
      <a href="#portfolio" class="block py-2 hover:text-gold">Portfolio</a>
      <a href="#prestations" class="block py-2 hover:text-gold">Prestations</a>
      <a href="#studio" class="block py-2 hover:text-gold">Le Studio</a>
      <a href="#contact" class="block py-2 hover:text-gold">Contact</a>
    </nav>
  </header>

  <main>
    <!-- Héro -->
    <section class="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 pb-16 pt-28 text-center">
      <div aria-hidden="true" class="hero-collage absolute inset-0 grid grid-cols-3 grid-rows-4 sm:grid-cols-4 sm:grid-rows-3 lg:grid-cols-6 lg:grid-rows-2">
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
        <div class="overflow-hidden"><img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=75" alt="" class="h-full w-full object-cover"></div>
      </div>

      <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-dark"></div>

      <div class="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <div class="mb-6 flex w-full justify-center">
          <img
            src="https://lh3.googleusercontent.com/d/1IA2N39yZy75QWLq5anPbRKnbAY8uX4ZI"
            alt="Logo MJ Photography"
            class="hero-logo h-auto w-64 object-contain sm:w-80 md:w-96"
          >
        </div>

        <p class="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold md:text-sm">
          Kinshasa • Portrait & Événementiel
        </p>

        <h1 class="mb-5 font-serif text-3xl font-semibold leading-tight md:text-5xl">
          L’art de figer vos instants les plus précieux.
        </h1>

        <p class="mx-auto mb-10 max-w-xl text-sm font-light leading-relaxed text-gray-300 md:text-base">
          Des portraits studio intemporels aux reportages complets de mariages et cérémonies.
          Une signature visuelle exigeante, livrée en haute définition.
        </p>

        <div class="flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
          <a href="#portfolio" class="rounded bg-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-dark transition hover:bg-yellow-500">
            Découvrir la galerie
          </a>
          <a href="#prestations" class="rounded border border-white/30 bg-black/40 px-8 py-3.5 text-sm uppercase tracking-wider transition hover:border-gold hover:text-gold">
            Nos tarifs
          </a>
        </div>
      </div>
    </section>

    <!-- Albums photo -->
    <section id="portfolio" class="mx-auto max-w-7xl px-6 py-24">
      <div class="mb-12 text-center">
        <span class="text-xs font-semibold uppercase tracking-widest text-gold">Nos réalisations</span>
        <h2 class="mb-4 mt-2 font-serif text-3xl md:text-4xl">Albums photo</h2>
        <p class="mx-auto max-w-lg text-sm text-gray-400">
          Parcourez nos albums puis cliquez sur une photo pour l’agrandir.
        </p>
      </div>

      <div id="album-filters" class="mb-10 flex flex-wrap justify-center gap-3" aria-label="Filtres des albums">
        <button type="button" data-category="all" aria-pressed="true" class="album-filter rounded-full bg-gold px-5 py-2 text-xs font-semibold uppercase tracking-wider text-dark transition">
          Tous les albums
        </button>
        <button type="button" data-category="portrait" aria-pressed="false" class="album-filter rounded-full bg-darkCard px-5 py-2 text-xs uppercase tracking-wider text-gray-300 transition hover:text-gold">
          Portraits
        </button>
        <button type="button" data-category="mariage" aria-pressed="false" class="album-filter rounded-full bg-darkCard px-5 py-2 text-xs uppercase tracking-wider text-gray-300 transition hover:text-gold">
          Mariages
        </button>
        <button type="button" data-category="evenement" aria-pressed="false" class="album-filter rounded-full bg-darkCard px-5 py-2 text-xs uppercase tracking-wider text-gray-300 transition hover:text-gold">
          Événements
        </button>
      </div>

      <div id="album-list" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"></div>

      <div id="album-detail" class="hidden">
        <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p id="album-category" class="text-xs font-semibold uppercase tracking-widest text-gold"></p>
            <h3 id="album-title" class="mt-2 font-serif text-2xl md:text-3xl"></h3>
            <p id="album-description" class="mt-2 max-w-2xl text-sm text-gray-400"></p>
          </div>

          <button id="back-to-albums" type="button" class="rounded border border-white/20 px-5 py-3 text-xs uppercase tracking-wider transition hover:border-gold hover:text-gold">
            ← Tous les albums
          </button>
        </div>

        <div id="album-photos" class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"></div>
      </div>

      <p id="album-empty" class="hidden py-10 text-center text-sm text-gray-400">
        Aucun album dans cette catégorie pour le moment.
      </p>
    </section>

    <!-- Prestations -->
    <section id="prestations" class="bg-darkCard px-6 py-24">
      <div class="mx-auto max-w-7xl">
        <div class="mb-16 text-center">
          <span class="text-xs font-semibold uppercase tracking-widest text-gold">Formules</span>
          <h2 class="mt-2 font-serif text-3xl md:text-4xl">Prestations & Tarifs</h2>
        </div>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
          <article class="flex flex-col justify-between rounded-xl border border-white/10 bg-dark p-8 transition hover:border-gold/50">
            <div>
              <h3 class="mb-2 text-xl font-semibold">Séance Portrait</h3>
              <p class="mb-6 text-xs text-gray-400">Idéal pour réseaux sociaux, CV, anniversaire ou book personnel.</p>
              <p class="mb-6 text-3xl font-bold text-gold">
                70 $ <span class="text-xs font-normal text-gray-400">/ séance</span>
              </p>
              <ul class="mb-8 space-y-3 text-sm text-gray-300">
                <li>✓ 1 h 30 de prise de vue</li>
                <li>✓ Studio ou extérieur</li>
                <li>✓ 2 tenues au choix</li>
                <li>✓ 15 photos retouchées en haute définition</li>
              </ul>
            </div>
            <a href="#contact" data-service="Séance Portrait (70 $)" class="service-link block rounded border border-gold py-3 text-center text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-dark">
              Réserver ce pack
            </a>
          </article>

          <article class="relative flex flex-col justify-between rounded-xl border-2 border-gold bg-dark p-8 shadow-2xl">
            <span class="absolute -top-3 right-6 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-dark">
              Le plus demandé
            </span>
            <div>
              <h3 class="mb-2 text-xl font-semibold">Événements & Grades</h3>
              <p class="mb-6 text-xs text-gray-400">Collation de grades, anniversaire, baptême ou événement corporate.</p>
              <p class="mb-6 text-3xl font-bold text-gold">
                230 $ <span class="text-xs font-normal text-gray-400">/ demi-journée</span>
              </p>
              <ul class="mb-8 space-y-3 text-sm text-gray-300">
                <li>✓ Couverture jusqu’à 4 heures</li>
                <li>✓ Photos illimitées triées et étalonnées</li>
                <li>✓ 10 portraits clés retouchés en détail</li>
                <li>✓ Galerie en ligne partageable</li>
                <li>✓ Clé USB personnalisée incluse</li>
              </ul>
            </div>
            <a href="#contact" data-service="Événements & Grades (230 $)" class="service-link block rounded bg-gold py-3 text-center text-xs font-semibold uppercase tracking-wider text-dark transition hover:bg-yellow-500">
              Réserver ce pack
            </a>
          </article>

          <article class="flex flex-col justify-between rounded-xl border border-white/10 bg-dark p-8 transition hover:border-gold/50">
            <div>
              <h3 class="mb-2 text-xl font-semibold">Reportage Mariage</h3>
              <p class="mb-6 text-xs text-gray-400">Couverture complète des préparatifs jusqu’à la soirée.</p>
              <p class="mb-6 text-3xl font-bold text-gold">Sur devis</p>
              <ul class="mb-8 space-y-3 text-sm text-gray-300">
                <li>✓ Équipe de 2 photographes dédiés</li>
                <li>✓ Séance engagement offerte</li>
                <li>✓ Toutes les photos traitées en haute définition</li>
                <li>✓ Album photo prestige 30 × 30 cm</li>
              </ul>
            </div>
            <a href="#contact" data-service="Reportage Mariage (Sur Devis)" class="service-link block rounded border border-gold py-3 text-center text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-dark">
              Demander un devis
            </a>
          </article>
        </div>

        <div class="mt-12 grid grid-cols-1 gap-6 rounded-xl border border-white/10 bg-dark p-6 md:grid-cols-3">
          <div class="flex items-start gap-3.5">
            <span class="mt-0.5 text-sm font-bold text-gold">01</span>
            <div>
              <h4 class="mb-1 text-xs font-semibold uppercase tracking-wider">Délais de livraison</h4>
              <p class="text-xs leading-relaxed text-gray-400">48 h ou 72 h selon le service.</p>
            </div>
          </div>
          <div class="flex items-start gap-3.5">
            <span class="mt-0.5 text-sm font-bold text-gold">02</span>
            <div>
              <h4 class="mb-1 text-xs font-semibold uppercase tracking-wider">Acompte</h4>
              <p class="text-xs leading-relaxed text-gray-400">40 % avant prestation, le reste après livraison.</p>
            </div>
          </div>
          <div class="flex items-start gap-3.5">
            <span class="mt-0.5 text-sm font-bold text-gold">03</span>
            <div>
              <h4 class="mb-1 text-xs font-semibold uppercase tracking-wider">Déplacement</h4>
              <p class="text-xs leading-relaxed text-gray-400">Selon la distance à parcourir.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Studio -->
    <section id="studio" class="mx-auto max-w-7xl px-6 py-24">
      <div class="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <img loading="lazy" src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80" alt="Matériel photographique professionnel" class="w-full rounded-xl shadow-lg">

        <div>
          <span class="text-xs font-semibold uppercase tracking-widest text-gold">Notre Approche</span>
          <h2 class="mb-6 mt-2 font-serif text-3xl md:text-4xl">La rigueur technique au service de l’émotion.</h2>

          <p class="mb-4 text-sm leading-relaxed text-gray-300">
            Basé à Kinshasa, <strong>MJ Photography</strong> allie direction artistique soignée
            et équipement plein format pour garantir un rendu naturel, fidèle et intemporel.
          </p>

          <p class="mb-6 text-sm leading-relaxed text-gray-400">
            Chaque prestation fait l’objet d’une préparation : repérage de la lumière,
            conseils vestimentaires et post-production minutieuse pour sublimer chaque
            détail sans dénaturer les visages.
          </p>

          <ul class="mb-8 space-y-2 border-l-2 border-gold/60 pl-4 text-xs text-gray-300">
            <li><strong class="text-white">Livraison :</strong> 48 h ou 72 h selon le service.</li>
            <li><strong class="text-white">Acompte :</strong> 40 % avant prestation.</li>
            <li><strong class="text-white">Déplacement :</strong> selon la distance.</li>
          </ul>

          <div class="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <div class="text-xl font-bold text-gold md:text-2xl">48/72 h</div>
              <div class="text-xs text-gray-400">Livraison</div>
            </div>
            <div>
              <div class="text-xl font-bold text-gold md:text-2xl">40 %</div>
              <div class="text-xs text-gray-400">Acompte</div>
            </div>
            <div>
              <div class="text-xl font-bold text-gold md:text-2xl">2</div>
              <div class="text-xs text-gray-400">Experts</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="bg-darkCard px-6 py-24">
      <div class="mx-auto max-w-3xl">
        <div class="mb-12 text-center">
          <span class="text-xs font-semibold uppercase tracking-widest text-gold">Disponibilités</span>
          <h2 class="mb-4 mt-2 font-serif text-3xl md:text-4xl">Réserver une date</h2>
          <p class="text-sm text-gray-400">
            Remplissez le formulaire ou contactez-nous directement sur WhatsApp
            (<a href="https://wa.me/243831923359" class="font-medium text-gold hover:underline">+243 831 923 359</a>)
            pour une réponse rapide.
          </p>
        </div>

        <form id="booking-form" class="space-y-6 rounded-xl border border-white/10 bg-dark p-6 md:p-8">
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label for="client-name" class="mb-2 block text-xs uppercase tracking-wider text-gray-400">Nom complet</label>
              <input id="client-name" name="name" type="text" required autocomplete="name" placeholder="Ex. Jean Kabongo" class="w-full rounded border border-white/10 bg-darkCard px-4 py-3 text-sm focus:border-gold focus:outline-none">
            </div>

            <div>
              <label for="client-phone" class="mb-2 block text-xs uppercase tracking-wider text-gray-400">Téléphone / WhatsApp</label>
              <input id="client-phone" name="phone" type="tel" required autocomplete="tel" placeholder="+243 81 000 0000" class="w-full rounded border border-white/10 bg-darkCard px-4 py-3 text-sm focus:border-gold focus:outline-none">
            </div>
          </div>

          <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label for="service-type" class="mb-2 block text-xs uppercase tracking-wider text-gray-400">Type de prestation</label>
              <select id="service-type" name="service" class="w-full rounded border border-white/10 bg-darkCard px-4 py-3 text-sm focus:border-gold focus:outline-none">
                <option value="Séance Portrait (70 $)">Séance Portrait (70 $)</option>
                <option value="Événements & Grades (230 $)">Événements & Grades (230 $)</option>
                <option value="Reportage Mariage (Sur Devis)">Reportage Mariage (Sur Devis)</option>
                <option value="Autre demande">Autre demande</option>
              </select>
            </div>

            <div>
              <label for="event-date" class="mb-2 block text-xs uppercase tracking-wider text-gray-400">Date souhaitée</label>
              <input id="event-date" name="date" type="date" class="w-full rounded border border-white/10 bg-darkCard px-4 py-3 text-sm text-gray-300 focus:border-gold focus:outline-none">
            </div>
          </div>

          <div>
            <label for="project-details" class="mb-2 block text-xs uppercase tracking-wider text-gray-400">Détails</label>
            <textarea id="project-details" name="details" rows="4" placeholder="Lieu, nombre d’invités, attentes..." class="w-full rounded border border-white/10 bg-darkCard px-4 py-3 text-sm focus:border-gold focus:outline-none"></textarea>
          </div>

          <button type="submit" class="w-full rounded bg-gold py-4 text-xs font-bold uppercase tracking-widest text-dark transition hover:bg-yellow-500">
            Envoyer ma demande sur WhatsApp
          </button>
        </form>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="flex flex-col items-center gap-4 border-t border-white/10 bg-black px-6 py-12 text-center text-xs text-gray-500">
    <img src="https://lh3.googleusercontent.com/d/1IA2N39yZy75QWLq5anPbRKnbAY8uX4ZI" alt="MJ Photography" class="header-logo h-12 w-auto object-contain" loading="lazy">
    <p>© 2026 MJ Photography — Kinshasa, RDC. Tous droits réservés.</p>
  </footer>

  <!-- Bouton WhatsApp -->
  <a
    href="https://wa.me/243831923359"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Contacter MJ Photography sur WhatsApp"
    class="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-xl transition hover:scale-110 hover:bg-green-500"
  >
    <svg aria-hidden="true" class="h-7 w-7 fill-current" viewBox="0 0 24 24">
      <path d="M12.04 2a9.84 9.84 0 0 0-8.4 14.99L2.3 21.7l4.82-1.27A9.85 9.85 0 1 0 12.04 2Zm0 17.98a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-2.86.75.76-2.79-.19-.31A8.12 8.12 0 1 1 12.04 19.98Zm4.45-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.21-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.09 3.62.57.25 1.02.39 1.37.5.57.18 1.09.16 1.5.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/>
    </svg>
  </a>

  <!-- Lightbox des albums -->
  <dialog id="photo-lightbox" class="m-auto max-h-[95vh] max-w-[95vw] overflow-hidden border-0 bg-transparent p-0 text-white">
    <button id="lightbox-close" type="button" aria-label="Fermer l’aperçu" class="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/75 text-3xl leading-none hover:text-gold">
      &times;
    </button>
    <img id="lightbox-photo" src="" alt="" class="max-h-[95vh] max-w-[95vw] rounded-lg object-contain">
  </dialog>

  <script>
    // Navigation mobile
    const menuButton = document.getElementById("menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    function closeMobileMenu() {
      mobileMenu.classList.add("hidden");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
    }

    menuButton.addEventListener("click", () => {
      const isOpening = mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden");
      menuButton.setAttribute("aria-expanded", String(isOpening));
      menuButton.setAttribute("aria-label", isOpening ? "Fermer le menu" : "Ouvrir le menu");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMobileMenu();
    });

    /*
      Gestion manuelle des albums.
      Les photos doivent être placées dans : images/albums/
    */
    const albums = [
      {
        id: "portrait-amina",
        title: "Portrait d’Amina",
        category: "portrait",
        categoryLabel: "Portrait",
        date: "2026",
        description: "Séance portrait en studio et en lumière naturelle.",
        photos: [
          {
            src: "images/albums/portrait-amina-01.jpg",
            alt: "Portrait d’Amina en lumière naturelle"
          },
          {
            src: "images/albums/portrait-amina-02.jpg",
            alt: "Portrait d’Amina réalisé en studio"
          }
        ]
      },
      {
        id: "mariage-kabongo",
        title: "Mariage Kabongo",
        category: "mariage",
        categoryLabel: "Mariage",
        date: "2026",
        description: "Moments de la cérémonie et de la réception.",
        photos: [
          {
            src: "images/albums/mariage-kabongo-01.jpg",
            alt: "Les mariés pendant la cérémonie"
          },
          {
            src: "images/albums/mariage-kabongo-02.jpg",
            alt: "Moments de célébration à la réception"
          }
        ]
      },
      {
        id: "collation-grades",
        title: "Collation de grades",
        category: "evenement",
        categoryLabel: "Événement",
        date: "2026",
        description: "Portraits et moments forts de la cérémonie.",
        photos: [
          {
            src: "images/albums/collation-grades-01.jpg",
            alt: "Diplômés lors de la collation de grades"
          }
        ]
      }
    ];

    const albumList = document.getElementById("album-list");
    const albumDetail = document.getElementById("album-detail");
    const albumPhotos = document.getElementById("album-photos");
    const albumEmpty = document.getElementById("album-empty");
    const albumFilters = document.getElementById("album-filters");
    const filterButtons = document.querySelectorAll(".album-filter");
    const photoLightbox = document.getElementById("photo-lightbox");
    const lightboxPhoto = document.getElementById("lightbox-photo");
    const lightboxClose = document.getElementById("lightbox-close");

    let activeCategory = "all";

    function createAlbumCard(album) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "album-card group overflow-hidden rounded-xl border border-white/10 bg-darkCard text-left transition hover:border-gold/60";
      card.setAttribute("aria-label", `Ouvrir l’album ${album.title}`);

      const imageWrapper = document.createElement("div");
      imageWrapper.className = "aspect-[4/3] overflow-hidden";

      const cover = document.createElement("img");
      cover.src = album.photos[0]?.src || "";
      cover.alt = album.photos[0]?.alt || album.title;
      cover.loading = "lazy";
      cover.className = "h-full w-full object-cover";

      imageWrapper.appendChild(cover);

      const info = document.createElement("div");
      info.className = "p-5";

      const category = document.createElement("p");
      category.className = "text-xs font-semibold uppercase tracking-widest text-gold";
      category.textContent = `${album.categoryLabel} · ${album.date}`;

      const title = document.createElement("h3");
      title.className = "mt-2 text-lg font-semibold text-white";
      title.textContent = album.title;

      const description = document.createElement("p");
      description.className = "mt-2 text-sm text-gray-400";
      description.textContent = album.description;

      const count = document.createElement("p");
      count.className = "mt-4 text-xs text-gray-300";
      count.textContent = `${album.photos.length} photo${album.photos.length > 1 ? "s" : ""}`;

      info.append(category, title, description, count);
      card.append(imageWrapper, info);
      card.addEventListener("click", () => openAlbum(album.id));

      return card;
    }

    function renderAlbums() {
      albumList.replaceChildren();

      const visibleAlbums = albums.filter(album =>
        activeCategory === "all" || album.category === activeCategory
      );

      albumEmpty.classList.toggle("hidden", visibleAlbums.length > 0);

      visibleAlbums.forEach(album => {
        albumList.appendChild(createAlbumCard(album));
      });
    }

    function openAlbum(albumId) {
      const album = albums.find(item => item.id === albumId);
      if (!album) return;

      document.getElementById("album-category").textContent =
        `${album.categoryLabel} · ${album.date}`;
      document.getElementById("album-title").textContent = album.title;
      document.getElementById("album-description").textContent = album.description;

      albumPhotos.replaceChildren();

      album.photos.forEach(photo => {
        const button = document.createElement("button");
        button.type = "button";
        button.className =
          "album-photo group overflow-hidden rounded-lg bg-darkCard";
        button.setAttribute("aria-label", `Agrandir : ${photo.alt}`);

        const imageWrapper = document.createElement("div");
        imageWrapper.className = "aspect-[4/5] overflow-hidden";

        const image = document.createElement("img");
        image.src = photo.src;
        image.alt = photo.alt;
        image.loading = "lazy";
        image.className = "h-full w-full object-cover";

        imageWrapper.appendChild(image);
        button.appendChild(imageWrapper);
        button.addEventListener("click", () => openPhotoLightbox(photo));
        albumPhotos.appendChild(button);
      });

      albumList.classList.add("hidden");
      albumFilters.classList.add("hidden");
      albumDetail.classList.remove("hidden");

      albumDetail.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start"
      });
    }

    document.getElementById("back-to-albums").addEventListener("click", () => {
      albumDetail.classList.add("hidden");
      albumList.classList.remove("hidden");
      albumFilters.classList.remove("hidden");
      document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });
    });

    filterButtons.forEach(button => {
      button.addEventListener("click", () => {
        activeCategory = button.dataset.category;

        filterButtons.forEach(item => {
          const selected = item === button;
          item.setAttribute("aria-pressed", String(selected));
          item.classList.toggle("bg-gold", selected);
          item.classList.toggle("text-dark", selected);
          item.classList.toggle("font-semibold", selected);
          item.classList.toggle("bg-darkCard", !selected);
          item.classList.toggle("text-gray-300", !selected);
        });

        renderAlbums();
      });
    });

    function openPhotoLightbox(photo) {
      lightboxPhoto.src = photo.src;
      lightboxPhoto.alt = photo.alt;
      photoLightbox.showModal();
    }

    function closePhotoLightbox() {
      if (photoLightbox.open) photoLightbox.close();
    }

    lightboxClose.addEventListener("click", closePhotoLightbox);

    photoLightbox.addEventListener("click", event => {
      if (event.target === photoLightbox) closePhotoLightbox();
    });

    photoLightbox.addEventListener("close", () => {
      lightboxPhoto.src = "";
      lightboxPhoto.alt = "";
    });

    renderAlbums();

    // Sélection automatique de la prestation
    document.querySelectorAll(".service-link").forEach(link => {
      link.addEventListener("click", () => {
        document.getElementById("service-type").value = link.dataset.service;
      });
    });

    // Envoi du formulaire vers WhatsApp
    document.getElementById("booking-form").addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("client-name").value.trim();
      const phone = document.getElementById("client-phone").value.trim();
      const service = document.getElementById("service-type").value;
      const date = document.getElementById("event-date").value || "Non précisée";
      const details =
        document.getElementById("project-details").value.trim() ||
        "Aucun détail supplémentaire";

      const message = [
        "Bonjour *MJ Photography*, je souhaite réserver une prestation :",
        "",
        `• *Nom :* ${name}`,
        `• *Téléphone / WhatsApp :* ${phone}`,
        `• *Prestation :* ${service}`,
        `• *Date souhaitée :* ${date}`,
        `• *Détails :* ${details}`
      ].join("\n");

      window.open(
        `https://wa.me/243831923359?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  </script>
</body>
</html>
