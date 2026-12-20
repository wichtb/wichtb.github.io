// obtenir l'élément ninja-keys
const ninja = document.querySelector('ninja-keys');

// ajouter les éléments du menu accueil et autres pages
ninja.data = [{
    id: "nav-au-sujet-de",
    title: "Au sujet de",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-œuvres",
          title: "Œuvres",
          description: "Œuvres par ordre chronologique.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/books/";
          },
        },{id: "post-demain-la-guerre",
        
          title: "Demain la guerre ?",
        
        description: "Chronique de Bernard Wicht sur le contexte géo-stratégique des votations du 14 juin, à la lumière de la Lettre ouverte de Jeffrey Sachs au Chancelier allemand Friedrich Merz.",
        section: "Articles",
        handler: () => {
          
            window.location.href = "/chronique/2026/06/05/demain-la-guerre.html";
          
        },
      },{id: "post-amérique-mercenaire-et-libanisation-de-l-39-europe",
        
          title: "Amérique mercenaire et libanisation de l&#39;Europe",
        
        description: "Chronique géopolitique de Bernard Wicht sur la stratégie mercenaire américaine et les risques de libanisation de l&#39;Europe face à la crise ukrainienne.",
        section: "Articles",
        handler: () => {
          
            window.location.href = "/chronique/2025/08/24/amerique-mercenaire.html";
          
        },
      },{id: "post-d-39-une-suisse-à-l-39-autre-25-ans-de-coopération-internationale-en-éducation",
        
          title: "D&#39;une Suisse à l&#39;autre: 25 ans de coopération internationale en éducation",
        
        description: "Article original de Bernard Wicht publié sur le site de la CDIP à l’occasion de son départ à la retraite.",
        section: "Articles",
        handler: () => {
          
            window.location.href = "/blog/2025/06/11/25_years.html";
          
        },
      },{id: "news-bernard-wicht-est-intervenu-dans-l-émission-tocsin-aux-côtés-du-grand-reporter-régis-le-sommier-voir-l-entretien-complet-sur-youtube",
          title: 'Bernard Wicht est intervenu dans l’émission Tocsin aux côtés du grand reporter Régis...',
          description: "",
          section: "News",},{id: "news-le-nouveau-site-officiel-de-bernard-wicht-est-désormais-en-ligne-vous-y-retrouverez-ses-publications-ses-interventions-ainsi-que-toutes-les-actualités-concernant-ses-travaux-de-recherche-et-ses-conférences-vous-pouvez-également-suivre-toutes-les-mises-à-jour-grâce-au-flux-rss",
          title: 'Le nouveau site officiel de Bernard Wicht est désormais en ligne ! Vous...',
          description: "",
          section: "News",},{id: "news-guerre-en-europe-éditions-j-c-godefroy",
          title: 'Guerre en Europe (Éditions J.-C. Godefroy)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-05-22.html";
            },},{id: "news-d-une-suisse-à-l-autre-25-ans-de-coopération-internationale-en-éducation",
          title: 'D’une Suisse à l’autre: 25 ans de coopération internationale en éducation',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-06-11.html";
            },},{id: "news-la-guerre-sans-état-fragmentation-du-conflit-et-retour-à-l-autodéfense",
          title: 'La guerre sans État ? Fragmentation du conflit et retour à l’autodéfense',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-07-15.html";
            },},{id: "news-l-39-europe-face-au-risque-de-guerre-civile",
          title: 'L&amp;#39;Europe face au risque de guerre civile',
          description: "Bernard Wicht met en garde contre les risques de guerre civile en Europe, s&#39;appuyant sur l&#39;analyse de David Betz dans Military Strategy Magazine.",
          section: "News",handler: () => {
              window.location.href = "/news/2025-08-14.html";
            },},{id: "news-guerre-israël-hamas-quelles-leçons-pour-la-suisse",
          title: 'Guerre Israël-Hamas : quelles leçons pour la Suisse ?',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-26.html";
            },},{id: "news-et-si-nous-vivions-la-fameuse-crise-finale-du-capitalisme",
          title: 'Et si nous vivions la fameuse crise finale du capitalisme ?',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-12-07.html";
            },},{id: "news-affaire-jacques-baud-ou-le-révélateur-d-39-une-dérive-suisse",
          title: 'Affaire Jacques Baud, ou le révélateur d&amp;#39;une dérive suisse',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-01-11.html";
            },},{id: "news-état-zombie-et-lobbys-quand-le-capitalisme-bascule-dans-l-39-âge-de-la-piraterie",
          title: 'État zombie et lobbys : quand le capitalisme bascule dans l&amp;#39;âge de la...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-02-15.html";
            },},{id: "news-iran-chypre-ormuz-la-france-s-39-engage-et-l-39-amérique-vacille",
          title: 'Iran, Chypre, Ormuz : la France s&amp;#39;engage et l&amp;#39;Amérique vacille',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-03-10.html";
            },},{id: "news-les-états-unis-en-situation-de-déclin-final-iran-ukraine",
          title: 'Les États-Unis en situation de déclin final : Iran, Ukraine',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-04-27.html";
            },},{id: "news-conférence-à-lausanne-pourquoi-l-39-europe-veut-elle-faire-la-guerre-à-la-russie",
          title: 'Conférence à Lausanne : « Pourquoi l&amp;#39;Europe veut-elle faire la guerre à la...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-20.html";
            },},{id: "news-neutralité-pourquoi-l-39-europe-veut-elle-faire-la-guerre-à-la-russie",
          title: 'Neutralité : « Pourquoi l&amp;#39;Europe veut-elle faire la guerre à la Russie ?...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-30.html";
            },},{id: "news-vidéo-de-la-causerie-pourquoi-l-39-europe-veut-elle-faire-la-guerre-à-la-russie",
          title: 'Vidéo de la causerie : « Pourquoi l&amp;#39;Europe veut-elle faire la guerre à...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-09-15.html";
            },},{id: "news-chronique-france-un-état-failli-à-notre-porte",
          title: 'Chronique : « France : un État failli à notre porte ? »...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-11-22.html";
            },},{id: "news-gptv-la-matinale-les-3-révélations-sur-la-décomposition-de-l-39-ue-que-personne-n-39-attendait",
          title: 'GPTV La Matinale : « Les 3 révélations sur la décomposition de l&amp;#39;UE...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-11-23.html";
            },},{id: "news-chronique-ce-que-voient-les-russes-emmanuel-todd-et-la-menace-d-39-une-guerre-en-europe",
          title: 'Chronique : « Ce que voient les Russes » : Emmanuel Todd et...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-12-20.html";
            },},{
        id: 'social-email',
        title: 'Email',
        section: 'Réseaux sociaux',
        handler: () => {
          window.open('wicht.bernard@proton.me', '_blank');
        },
      },{
        id: 'social-rss-icon',
        title: 'Rss_icon',
        section: 'Réseaux sociaux',
        handler: () => {
          window.open('true', '_blank');
        },
      },{
      id: 'light-theme',
      title: 'Passer au thème clair',
      description: 'Changer le thème du site en clair',
      section: 'Thème',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Passer au thème sombre',
      description: 'Changer le thème du site en sombre',
      section: 'Thème',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Utiliser le thème du système',
      description: 'Changer le thème du site selon le système',
      section: 'Thème',
      handler: () => {
        setThemeSetting("system");
      },
    },];
