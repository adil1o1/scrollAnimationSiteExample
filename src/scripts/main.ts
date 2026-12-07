/**
 * HofHelden – Verhalten der Seite
 *
 * Teil 1 läuft immer (Header, mobile Leiste, Regler, Videos, Formular).
 * Teil 2 (GSAP, ScrollTrigger, Lenis) wird nur geladen, wenn der Besucher
 * Bewegung nicht reduziert hat. Ohne Teil 2 bleibt die Seite vollständig
 * benutzbar: Das statische Layout ist der Normalzustand im CSS.
 */

const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Teil 1: Grundfunktionen -------------------------------------- */

// Header-Hintergrund und mobile Leiste
const header = document.querySelector<HTMLElement>('[data-header]');
const stickyCta = document.querySelector<HTMLElement>('[data-sticky-cta]');
const contact = document.querySelector<HTMLElement>('[data-contact]');
let contactVisible = false;

function updateChrome() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 24);
  stickyCta?.classList.toggle('is-visible', y > window.innerHeight * 0.35 && !contactVisible);
}
if (contact && 'IntersectionObserver' in window) {
  new IntersectionObserver(
    (entries) => {
      contactVisible = entries[0].isIntersecting;
      updateChrome();
    },
    { threshold: 0.15 },
  ).observe(contact);
}
window.addEventListener('scroll', updateChrome, { passive: true });
updateChrome();

// Vorher/Nachher-Regler (Maus, Touch und Pfeiltasten über das <input type="range">)
document.querySelectorAll<HTMLElement>('[data-compare]').forEach((el) => {
  const input = el.querySelector<HTMLInputElement>('input[type="range"]');
  if (!input) return;
  const take = () => {
    el.dataset.touched = 'true'; // ab jetzt steuert der Besucher, nicht mehr das Scrollen
    el.style.setProperty('--pos', `${input.value}%`);
  };
  input.addEventListener('input', take);
});

// Videos: erst nach Klick einbetten (Zwei-Klick-Lösung, DSGVO)
document.querySelectorAll<HTMLElement>('[data-embed]').forEach((tile) => {
  tile.querySelector('button')?.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = tile.dataset.embed!;
    frame.title = tile.dataset.embedTitle ?? 'Video';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    tile.replaceChildren(frame);
  });
});

// Seitlich scrollbare Reihe (TikTok auf dem Handy): Position für den kleinen Fortschrittsbalken
document.querySelectorAll<HTMLElement>('[data-scroller]').forEach((list) => {
  const bar = list.parentElement?.querySelector<HTMLElement>('.videos__progress');
  if (!bar) return;
  const update = () => {
    const max = list.scrollWidth - list.clientWidth;
    bar.style.setProperty('--progress', max > 0 ? String(Math.min(1, Math.max(0, list.scrollLeft / max))) : '0');
  };
  list.addEventListener('scroll', update, { passive: true });
  update();
});

// Anfrageformular
document.querySelectorAll<HTMLFormElement>('[data-form]').forEach((form) => {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const say = (text: string, state: 'ok' | 'error' | '') => {
    if (!status) return;
    status.textContent = text;
    status.dataset.state = state;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // Spam-Bot

    const endpoint = form.dataset.endpoint;

    // Kein Endpunkt hinterlegt: Anfrage im E-Mail-Programm des Besuchers öffnen
    if (!endpoint) {
      const lines = [
        `Name: ${data.get('name')}`,
        `Telefon: ${data.get('telefon') || '-'}`,
        `E-Mail: ${data.get('email')}`,
        `Leistung: ${data.get('leistung') || '-'}`,
        '',
        String(data.get('nachricht') ?? ''),
      ];
      const subject = `Anfrage über die Website${data.get('leistung') ? `: ${data.get('leistung')}` : ''}`;
      window.location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      say('Ihr E-Mail-Programm öffnet sich mit der vorbereiteten Anfrage. Bitte dort auf Senden klicken.', 'ok');
      return;
    }

    button?.setAttribute('disabled', '');
    say('Anfrage wird gesendet …', '');
    try {
      const response = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      say(form.dataset.success ?? 'Gesendet.', 'ok');
    } catch {
      say(form.dataset.error ?? 'Senden fehlgeschlagen.', 'error');
    } finally {
      button?.removeAttribute('disabled');
    }
  });
});

/* ---------- Teil 2: Scroll-Inszenierung ---------------------------------- */

async function initMotion() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);
  // Die ein-/ausfahrende Adressleiste auf dem Handy soll keine Neuberechnung auslösen
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Lenis nur für Maus/Trackpad. Auf Touch-Geräten bleibt das native Scrollen.
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    const { default: Lenis } = await import('lenis');
    const lenis = new Lenis({ anchors: { offset: 0 }, lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrub = finePointer ? true : 0.45;

  const mm = gsap.matchMedia();
  mm.add({ desktop: '(min-width: 900px)', mobile: '(max-width: 899.98px)' }, (ctx) => {
    const desktop = !!ctx.conditions?.desktop;

    /* Hero: Fenster öffnet sich, dann drei Bildwechsel (Garten, Haus, Plus) */
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    if (hero) {
      const copy = hero.querySelector('[data-hero-copy]');
      const stage = hero.querySelector('[data-hero-stage]');
      const media = hero.querySelector('[data-hero-media]');
      const scrim = hero.querySelector('[data-hero-scrim]');
      const hint = hero.querySelector('[data-hero-hint]');
      const frames = gsap.utils.toArray<HTMLElement>('[data-hero-frame]', hero);
      const captions = gsap.utils.toArray<HTMLElement>('[data-hero-caption]', hero);

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub, invalidateOnRefresh: true },
      });

      // 0–16 %: Blattfenster wird zum vollen Bild, Überschrift tritt ab
      tl.to(stage, { '--ct': '0%', '--cr': '0%', '--cb': '0%', '--cl': '0%', '--r1': '0rem', '--r2': '0rem', duration: 0.16, ease: 'power2.inOut' }, 0);
      tl.fromTo(
        media,
        { scale: 1.06, x: () => (desktop ? window.innerWidth * 0.21 : 0) },
        { scale: 1, x: 0, duration: 0.16, ease: 'power2.inOut' },
        0,
      );
      if (desktop) {
        tl.to(copy, { autoAlpha: 0, x: -80, duration: 0.09, ease: 'power1.in' }, 0.02);
        tl.to(scrim, { opacity: 1, duration: 0.1 }, 0.08);
        tl.to(hint, { autoAlpha: 0, duration: 0.04 }, 0);
      } else {
        tl.to(copy, { autoAlpha: 0, y: -24, duration: 0.06, ease: 'power1.in' }, 0.015);
      }

      // Bildwechsel: schräger Wisch für Bild 2 und 3, weiche Überblendung in den Winter
      const steps = [0.2, 0.46, 0.72];
      frames.slice(1).forEach((frame, i) => {
        const at = steps[i] ?? 0.72;
        if (frame.classList.contains('hero__frame--fade')) {
          tl.to(frame, { opacity: 1, duration: 0.16 }, at);
        } else {
          tl.to(frame, { '--p': 114, duration: 0.2 }, at);
        }
        const caption = captions[i];
        if (caption) {
          tl.fromTo(caption, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: 'power2.out' }, at - 0.05);
          if (i < captions.length - 1) tl.to(caption, { autoAlpha: 0, y: -24, duration: 0.05, ease: 'power1.in' }, at + 0.15);
        }
      });
      tl.to({}, { duration: 0.1 }, 0.9); // kurzer Halt auf dem Winterbild
    }

    /* Leistungs-Kapitel */
    gsap.utils.toArray<HTMLElement>('[data-chapter]').forEach((chapter) => {
      const media = chapter.querySelector('[data-chapter-media]');
      const image = chapter.querySelector('.chapter__frame .chapter__img');
      const cover = chapter.querySelector('[data-chapter-cover]');
      const compare = chapter.querySelector<HTMLElement>('[data-compare]');
      const lines = chapter.querySelectorAll('.chapter__title .line > span');
      const reveals = chapter.querySelectorAll('[data-reveal]');
      const effect = chapter.dataset.effect;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: chapter, start: 'top 80%', end: 'bottom bottom', scrub },
      });

      // Titel fährt zeilenweise hoch, noch bevor das Kapitel einrastet
      tl.from(lines, { yPercent: 115, duration: 0.2, stagger: 0.05, ease: 'power3.out' }, 0);

      // Bild: vom Blatt zum vollen Format
      tl.fromTo(
        media,
        { '--ci': desktop ? '12%' : '7%', '--r1': desktop ? '8rem' : '4.5rem', '--r2': '1rem' },
        { '--ci': '0%', '--r1': '0rem', '--r2': '0rem', duration: 0.5, ease: 'power2.inOut' },
        0.04,
      );
      if (effect === 'zoom' && image) {
        tl.fromTo(image, { scale: 1.4 }, { scale: 1, duration: 0.8, ease: 'power1.out' }, 0);
      }
      if (effect === 'wipe' && image) {
        tl.fromTo(cover, { scaleX: 1 }, { scaleX: 0, duration: 0.42, ease: 'power2.inOut' }, 0.08);
        tl.fromTo(image, { scale: 1.2 }, { scale: 1, duration: 0.7, ease: 'power1.out' }, 0.08);
      }
      if (effect === 'compare' && compare) {
        // Scrollen zieht den Regler einmal über das Bild, bis der Besucher selbst zugreift
        const state = { pos: 97 };
        tl.to(
          state,
          {
            pos: 30,
            duration: 0.55,
            ease: 'power1.inOut',
            onUpdate: () => {
              if (compare.dataset.touched) return;
              compare.style.setProperty('--pos', `${state.pos}%`);
              const input = compare.querySelector<HTMLInputElement>('input');
              if (input) input.value = String(Math.round(state.pos));
            },
          },
          0.35,
        );
      }

      tl.from(reveals, { autoAlpha: 0, y: 28, duration: 0.16, stagger: 0.05, ease: 'power2.out' }, 0.3);
      tl.to({}, { duration: 0.05 }, 0.95);
    });

    /* Qualität: die drei Sätze füllen sich Wort für Wort */
    const trust = document.querySelector<HTMLElement>('[data-trust]');
    if (trust) {
      gsap.fromTo(
        trust.querySelectorAll('.w'),
        // Startwerte so gewählt, dass auch das ungefüllte Wort 3:1 Kontrast hält (Weiß 0.42, Maigrün 0.64)
        { opacity: (_i: number, el: Element) => (el.closest('.trust__sentence:nth-child(2)') ? 0.64 : 0.42) },
        {
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: trust, start: 'top 70%', end: 'center 45%', scrub },
        },
      );
    }
  });

  // Nach dem Laden von Schrift und Bildern Positionen neu berechnen
  window.addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

if (root.classList.contains('motion') && !reduceMotion) {
  initMotion().catch((error) => {
    // Falls die Animationsbibliothek nicht lädt: zurück zum statischen Layout
    console.error(error);
    root.classList.remove('motion');
  });
}
