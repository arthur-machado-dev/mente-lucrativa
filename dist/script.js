(() => {
  const faqItems = [
    {
      q: 'Preciso ter experiência com inteligência artificial?',
      a: 'Não. Os prompts foram organizados para guiar você passo a passo, mesmo que esteja começando agora.'
    },
    {
      q: 'O que eu recebo ao comprar o pack?',
      a: 'Você recebe 50 prompts essenciais, 6 prompts de aprofundamento, 10 prompts de revisão final e um bônus especial para criação de conteúdo.'
    },
    {
      q: 'Posso usar os prompts em qualquer ferramenta de IA?',
      a: 'Sim. Você pode copiar e adaptar os prompts na ferramenta de inteligência artificial de sua preferência.'
    },
    {
      q: 'Os prompts servem para qualquer tipo de produto digital?',
      a: 'Eles foram pensados para diferentes ideias, ofertas e estratégias. Use as respostas como ponto de partida e adapte ao seu contexto.'
    },
    {
      q: 'Como recebo o acesso?',
      a: 'O acesso é imediato após a confirmação do pagamento, conforme as instruções enviadas no momento da compra.'
    }
  ];

  const faq = document.querySelector('#fq');
  if (faq) {
    faq.innerHTML = faqItems.map((item, index) => `
      <article class="q">
        <button type="button" aria-expanded="false" aria-controls="answer-${index}" id="question-${index}">
          <span>${item.q}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="a" id="answer-${index}" role="region" aria-labelledby="question-${index}">
          <div><p>${item.a}</p></div>
        </div>
      </article>
    `).join('');

    faq.querySelectorAll('.q button').forEach((button) => {
      button.addEventListener('click', () => {
        const item = button.closest('.q');
        const isOpen = item.classList.toggle('open');
        button.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  const reveal = document.querySelectorAll('.rv');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    reveal.forEach((element) => element.classList.add('in'));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveal.forEach((element) => observer.observe(element));
  }

  const counters = document.querySelectorAll('[data-to]');
  const animateCounter = (element) => {
    const target = Number(element.dataset.to || 0);
    if (reduced) {
      element.textContent = target;
      return;
    }
    const duration = 900;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  const progress = document.querySelector('#prog');
  const sticky = document.querySelector('#sticky');
  const offer = document.querySelector('#oferta');
  const updateScrollState = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progress) progress.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
    if (sticky) {
      const show = window.scrollY > 520 && (!offer || offer.getBoundingClientRect().top > window.innerHeight * 0.7);
      sticky.classList.toggle('on', show);
    }
  };
  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
})();
