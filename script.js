(function () {
  const e = React.createElement;

  const brief = {
    sujet: '[sujet du produit/service]',
    style: '[moderne, minimaliste, luxueux, fun, corporate, etc.]',
    palette: '[indique les couleurs ou laisse libre]',
    audience: '[décris ton audience — âge, besoins, problématiques]',
    objectif: '[collecter des emails, vendre un produit, prendre des rendez-vous, etc.]',
    tone: '[professionnel, décontracté, émotionnel, storytelling, etc.]',
    sections:
      '[hero section, USP, témoignages, FAQ, call-to-action, footer]',
    details:
      '[prix, offre spéciale, garantie, bonus, deadline, objections à traiter]'
  };

  const usps = [
    {
      title: 'Résultat visible rapidement',
      desc: 'Une promesse claire, mesurable, et orientée transformation client.'
    },
    {
      title: 'Sans complexité technique',
      desc: 'Un parcours ultra simple qui réduit la friction et augmente la conversion.'
    },
    {
      title: 'Garantie rassurante',
      desc: 'Un filet de sécurité fort pour lever les objections avant l’achat.'
    }
  ];

  const testimonials = [
    {
      quote:
        '“J’ai enfin trouvé une solution claire, actionnable et rentable dès la première semaine.”',
      author: 'Sophie, 29 ans — e-commerce'
    },
    {
      quote:
        '“Le message est limpide, l’offre est irrésistible, et la page donne envie d’acheter.”',
      author: 'Karim, 36 ans — consultant'
    },
    {
      quote:
        '“J’étais sceptique, puis j’ai vu les résultats. Conversion x2 en 30 jours.”',
      author: 'Julie, 41 ans — formatrice'
    }
  ];

  const faqs = [
    {
      q: 'Est-ce adapté aux débutants ?',
      a: 'Oui. Le parcours est conçu pour être clair même sans expérience technique.'
    },
    {
      q: 'En combien de temps puis-je voir des résultats ?',
      a: 'La plupart des clients observent des premiers signaux positifs en quelques jours.'
    },
    {
      q: 'Y a-t-il une garantie ?',
      a: 'Oui, vous pouvez ajouter ici votre garantie (satisfait ou remboursé, essai, etc.).'
    }
  ];

  function Card(props) {
    return e(
      'div',
      { className: 'rounded-2xl border border-slate-800 bg-slate-900/70 p-6' },
      props.children
    );
  }

  function App() {
    return e(
      'div',
      { className: 'min-h-screen' },
      e(
        'header',
        { className: 'sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur' },
        e(
          'div',
          { className: 'mx-auto flex max-w-6xl items-center justify-between px-4 py-4' },
          e('p', { className: 'text-sm text-indigo-300' }, 'Template Landing React + Tailwind (conversion)')
        )
      ),
      e(
        'main',
        { className: 'mx-auto max-w-6xl px-4 py-12 md:py-20' },
        e(
          'section',
          { className: 'grid gap-8 md:grid-cols-2 md:items-center' },
          e(
            'div',
            null,
            e('p', { className: 'mb-3 inline-block rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300' }, 'OFFRE LIMITÉE • BONUS INCLUS'),
            e('h1', { className: 'text-4xl font-extrabold leading-tight md:text-5xl' }, 'Transforme ton audience en clients avec une landing pensée pour vendre.'),
            e('p', { className: 'mt-4 text-slate-300' }, 'Copywriting persuasif, structure orientée conversion, preuve sociale, et appels à l’action stratégiques. Tout est prêt pour ', e('strong', null, brief.objectif), '.'),
            e(
              'div',
              { className: 'mt-6 flex flex-wrap gap-3' },
              e('button', { className: 'glow rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white hover:bg-indigo-400' }, 'Je veux cette offre'),
              e('button', { className: 'rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-200 hover:border-slate-500' }, 'Voir les détails')
            )
          ),
          e(
            Card,
            null,
            e('h2', { className: 'mb-3 text-xl font-bold text-indigo-300' }, 'Brief à personnaliser'),
            e('ul', { className: 'space-y-2 text-sm text-slate-300' },
              e('li', null, e('strong', null, 'Sujet : '), brief.sujet),
              e('li', null, e('strong', null, 'Style : '), brief.style),
              e('li', null, e('strong', null, 'Palette : '), brief.palette),
              e('li', null, e('strong', null, 'Audience : '), brief.audience),
              e('li', null, e('strong', null, 'Objectif : '), brief.objectif),
              e('li', null, e('strong', null, 'Ton : '), brief.tone),
              e('li', null, e('strong', null, 'Sections : '), brief.sections),
              e('li', null, e('strong', null, 'Autres détails : '), brief.details)
            )
          )
        ),

        e('section', { className: 'mt-16' },
          e('h2', { className: 'text-3xl font-bold' }, 'Pourquoi cette page convertit ?'),
          e('p', { className: 'mt-2 text-slate-300' }, 'Structure orientée bénéfices, objections levées, crédibilité renforcée.'),
          e('div', { className: 'mt-6 grid gap-4 md:grid-cols-3' },
            ...usps.map((item) => e(Card, { key: item.title }, e('h3', { className: 'font-semibold text-indigo-300' }, item.title), e('p', { className: 'mt-2 text-sm text-slate-300' }, item.desc)))
          )
        ),

        e('section', { className: 'mt-16' },
          e('h2', { className: 'text-3xl font-bold' }, 'Ils en parlent mieux que nous'),
          e('div', { className: 'mt-6 grid gap-4 md:grid-cols-3' },
            ...testimonials.map((t) => e(Card, { key: t.author }, e('p', { className: 'italic text-slate-200' }, t.quote), e('p', { className: 'mt-3 text-sm text-slate-400' }, t.author)))
          )
        ),

        e('section', { className: 'mt-16' },
          e('h2', { className: 'text-3xl font-bold' }, 'FAQ'),
          e('div', { className: 'mt-6 space-y-3' },
            ...faqs.map((item) => e(Card, { key: item.q }, e('h3', { className: 'font-semibold text-indigo-300' }, item.q), e('p', { className: 'mt-2 text-sm text-slate-300' }, item.a)))
          )
        ),

        e('section', { className: 'mt-16 rounded-3xl border border-indigo-500/40 bg-indigo-500/10 p-8 text-center' },
          e('h2', { className: 'text-3xl font-extrabold' }, 'Prêt à passer à l’action ?'),
          e('p', { className: 'mx-auto mt-3 max-w-2xl text-slate-200' }, 'Active cette landing aujourd’hui pour ', e('strong', null, brief.objectif), ', avec un message clair, des arguments solides et un parcours sans friction.'),
          e('button', { className: 'mt-6 rounded-xl bg-indigo-500 px-6 py-3 font-bold text-white hover:bg-indigo-400' }, 'Oui, je démarre maintenant')
        )
      ),
      e('footer', { className: 'border-t border-slate-800 py-8 text-center text-sm text-slate-400' }, '© 2026 • Landing Template React + Tailwind • Optimisée conversion')
    );
  }

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(e(App));
})();
