/* ================================================================
   PROJECTS JAVASCRIPT
   Rotates through five projects while keeping three visible.
================================================================ */
(() => {
  const track = document.getElementById('projectTrack');
  const prev = document.getElementById('projectPrev');
  const next = document.getElementById('projectNext');

  if (!track || !prev || !next) return;

  const projects = [
    {
      image:'assets/images/gallery/factory-machines.webp',
      title:'Industrial Machine Fabrication',
      text:'Precision-fabricated machine components developed for dependable industrial performance.'
    },
    {
      image:'assets/images/gallery/laser-cutting-process.jpg',
      title:'Precision Laser Cutting',
      text:'Accurate sheet-metal cutting for detailed profiles, clean edges and production-ready parts.'
    },
    {
      image:'assets/images/gallery/laser-sparks.jpg',
      title:'Complex Component Cutting',
      text:'Intricate shapes and demanding profiles produced with consistent cutting accuracy.'
    },
    {
      image:'assets/images/gallery/laser-welding.png',
      title:'Laser Welding Assembly',
      text:'Controlled welding solutions for strong, clean and reliable fabricated assemblies.'
    },
    {
      image:'assets/images/gallery/welding-cell.png',
      title:'Custom Fabrication Work',
      text:'Flexible fabrication support for custom components, prototypes and specialized requirements.'
    }
  ];

  let start = 0;
  let direction = 1;

  const wrap = (value) => (value + projects.length) % projects.length;

  function render() {
    track.innerHTML = '';

    [0,1,2].forEach((offset) => {
      const project = projects[wrap(start + offset)];
      const card = document.createElement('article');
      card.className = 'project-card is-entering';
      card.style.setProperty('--project-shift', direction > 0 ? '26px' : '-26px');
      card.innerHTML = `
        <div class="project-image">
          <img src="${project.image}" alt="${project.title}" loading="lazy">
        </div>
        <div class="project-content">
          <span class="project-index">PROJECT ${String(wrap(start + offset + 1)).padStart(2,'0')} / 05</span>
          <h3>${project.title}</h3>
          <p>${project.text}</p>
          <a href="#contact" data-route="contact" class="project-link">Learn More <span>→</span></a>
        </div>
      `;
      track.appendChild(card);
    });

    // Keep the lightweight hash router aware of newly rendered CTA links.
    track.querySelectorAll('[data-route="contact"]').forEach((link) => {
      link.addEventListener('click', () => {
        window.location.hash = '#contact';
      });
    });
  }

  function move(step) {
    direction = step > 0 ? 1 : -1;
    start = wrap(start + step);
    render();
  }

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));

  render();
})();
