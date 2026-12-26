/* Conteúdo do site. Textos e imagens vêm do CV e do site atual da Luiza.
   Cada imagem: [ficheiro, largura, altura, legenda PT, legenda EN] */
window.SITE = {
  projects: [
    {
      slug: 'matoli-gelato', title: 'matoli gelato', client: 'Matoli',
      sector: { pt: 'Gelado artesanal', en: 'Artisan gelato' },
      discipline: { pt: 'Rebranding', en: 'Rebrand' },
      date: { pt: 'Março 2026', en: 'March 2026' }, year: '2026', place: 'Lisboa',
      text: {
        pt: 'O rebranding marca os 10 anos da Matoli e a abertura da sua segunda loja. A nova identidade é mais contemporânea e coerente, com uma tipografia autoral e acolhedora inspirada na textura e na fluidez do gelado artesanal, e um sistema visual com paleta, padrões e elementos gráficos próprios. O destaque é o “M”, que remete às espirais do gelado soft e ao topo da casquinha.',
        en: 'The rebrand marks Matoli’s tenth anniversary and the opening of its second shop. The new identity is more contemporary and consistent, with a warm, bespoke typeface inspired by the texture and flow of artisan gelato, and a visual system of its own palette, patterns and graphic elements. The highlight is the “M”, which echoes the swirl of soft-serve and the top of the cone.'
      },
      paletteOfficial: true,
      palette: [['#134070', 'Azul Matoli'], ['#AFCFE8', 'Nuvem'], ['#FFFAF1', 'Nata'], ['#844626', 'Chocolate'], ['#AD2823', 'Cereja'], ['#FAB84B', 'Manga']],
      images: [
        ['matoli-00', 1509, 565, 'Assinatura', 'Logotype'],
        ['matoli-01', 583, 777, 'Instagram', 'Instagram'],
        ['matoli-02', 1037, 777, 'Padrão M', 'M pattern'],
        ['matoli-03', 1271, 713, 'Campanha', 'Campaign'],
        ['matoli-04', 583, 777, 'Embalagens', 'Packaging'],
        ['matoli-05', 1379, 777, 'A anatomia da letra M', 'Anatomy of the letter M'],
        ['matoli-06', 1179, 777, 'Paleta de cores', 'Colour palette'],
        ['matoli-07', 1037, 777, 'Cara nova. Casa nova.', 'New look. New home.']
      ]
    },
    {
      slug: 'refugio', title: 'refúgio', client: 'Refúgio',
      sector: { pt: 'Arquitetura & Construção', en: 'Architecture & Construction' },
      discipline: { pt: 'Rebranding', en: 'Rebrand' },
      date: { pt: 'Novembro 2025', en: 'November 2025' }, year: '2025', place: '',
      text: {
        pt: 'O projeto acompanha a evolução da Refúgio e reposiciona a marca como um estúdio contemporâneo de Arquitetura & Construção. A nova identidade deixa para trás a estética clássica e adota uma linguagem sólida, moderna e funcional: logotipo geométrico, tipografia sem serifa e uma paleta que transmite confiança, acolhimento e presença. O resultado é uma marca consistente e versátil, que une técnica e sensibilidade.',
        en: 'The project follows Refúgio’s growth and repositions the brand as a contemporary Architecture & Construction studio. The new identity leaves the classic look behind for a solid, modern and functional language: a geometric logo, sans-serif type and a palette that conveys trust, warmth and presence. The result is a consistent, versatile brand that joins technique and sensitivity.'
      },
      palette: [['#1D2BA6'], ['#EDE8DE'], ['#95A8AC']],
      images: [
        ['refugio-00', 1037, 777, 'Aplicação digital', 'Digital'],
        ['refugio-01', 973, 777, 'Campanha', 'Campaign'],
        ['refugio-02', 903, 777, 'Papelaria', 'Stationery'],
        ['refugio-03', 1347, 777, 'Onde o espaço se faz em coletivo', 'Campaign']
      ]
    },
    {
      slug: 'embelleze-europe', title: 'embelleze europe', client: 'Embelleze Europe',
      sector: { pt: 'Cosmética capilar', en: 'Hair care' },
      discipline: { pt: 'Design gráfico', en: 'Graphic design' },
      date: { pt: '2021 – 2024', en: '2021 – 2024' }, year: '2021–24', place: 'Lisboa',
      text: {
        pt: 'A trajetória como designer gráfica da equipa Embelleze Europe foi cheia de desafios. Projetei catálogos, posts para as redes sociais e stands em feiras e festivais (Cosmoprof e Rock in Rio Lisboa), entre outros. Também fui responsável pela aplicação do rebrand da marca nos rótulos e no digital, que passou a posicionar-se apenas como “Novex” no mercado português.',
        en: 'Working as a graphic designer in the Embelleze Europe team was full of challenges. I designed catalogues, social posts and stands at trade fairs and festivals (Cosmoprof and Rock in Rio Lisboa), among other things. I also led the rollout of the rebrand on labels and digital, as the brand repositioned itself as “Novex” alone in the Portuguese market.'
      },
      palette: [['#5B418A'], ['#E8BD21'], ['#01A2A8'], ['#EDBBDF']],
      images: [
        ['embelleze-00', 1327, 747, 'Stand Novex', 'Novex stand'],
        ['embelleze-01', 621, 777, 'Design evento', 'Event design'],
        ['embelleze-02', 1325, 777, 'Posts Instagram', 'Instagram posts'],
        ['embelleze-03', 1327, 747, 'Rock in Rio Lisboa', 'Rock in Rio Lisboa'],
        ['embelleze-04', 621, 777, 'Rótulo cartonagem', 'Carton label'],
        ['embelleze-05', 709, 777, 'Rótulo spray', 'Spray label'],
        ['embelleze-06', 1409, 703, 'Rock in Rio Lisboa', 'Rock in Rio Lisboa'],
        ['embelleze-07', 1049, 777, 'Catálogo 2024', 'Catalogue 2024'],
        ['embelleze-08', 583, 777, 'Cosmoprof 2023', 'Cosmoprof 2023']
      ]
    },
    {
      slug: 'tejo-bistro', title: 'tejo bistrô', client: 'Tejo Bistrô',
      sector: { pt: 'Restaurante', en: 'Restaurant' },
      discipline: { pt: 'Branding', en: 'Branding' },
      date: { pt: 'Novembro 2023', en: 'November 2023' }, year: '2023', place: 'Rio de Janeiro',
      text: {
        pt: 'Identidade visual do Tejo Bistrô, no Rio de Janeiro, inspirada na tradicional culinária portuguesa e na bossa carioca, valorizando a ligação entre comida e história. A composição apoia-se num padrão de azulejos em azul cobalto e dourado, que evoca a tradição com linguagem contemporânea, e na ilustração detalhada de um peixe, executada em estilo gravura, que destaca o frescor dos ingredientes e o prato principal da casa.',
        en: 'Visual identity for Tejo Bistrô in Rio de Janeiro, inspired by traditional Portuguese cooking and Rio’s bossa, celebrating the bond between food and history. It rests on a cobalt and gold azulejo pattern that brings tradition into a contemporary language, and on a detailed engraving-style illustration of a fish that speaks of fresh ingredients and the house’s signature dish.'
      },
      palette: [['#19218E'], ['#CA8D22'], ['#EED0C8'], ['#FFFFFF']],
      images: [
        ['tejo-00', 1167, 777, 'Sinalética', 'Signage'],
        ['tejo-01', 565, 777, 'Fotografia de marca', 'Brand photography'],
        ['tejo-02', 1037, 777, 'Menu', 'Menu'],
        ['tejo-03', 1167, 777, 'Cavaletes', 'A-boards'],
        ['tejo-04', 777, 777, 'Variações de cor', 'Colour versions']
      ]
    },
    {
      slug: 'radio-viola', title: 'rádio viola', client: 'Fernando Caneca',
      sector: { pt: 'Música', en: 'Music' },
      discipline: { pt: 'Identidade visual', en: 'Visual identity' },
      date: { pt: 'Março 2023', en: 'March 2023' }, year: '2023', place: '',
      text: {
        pt: 'Identidade visual para a Rádio Viola, projeto do músico Fernando Caneca, pensada para o ambiente digital e para transmitir a energia vibrante dos instrumentos de corda. A tipografia encorpada e orgânica, com aparência de movimento, representa o dinamismo do fingerstyle. O sistema é flexível: serve conteúdos exclusivos e materiais educativos, como oficinas e songbooks, mantendo uma assinatura forte no Instagram.',
        en: 'Visual identity for Rádio Viola, a project by musician Fernando Caneca, designed for digital and for the vibrant energy of string instruments. Full-bodied, organic type that seems to move stands for the drive of fingerstyle playing. The system is flexible: it carries exclusive content and teaching material such as workshops and songbooks, with a strong signature on Instagram.'
      },
      palette: [['#BE0020'], ['#CB830B'], ['#101116'], ['#FFFFFF']],
      images: [
        ['viola-00', 1291, 777, 'Assinatura', 'Logotype'],
        ['viola-01', 729, 777, 'T-shirt', 'T-shirt'],
        ['viola-02', 1167, 777, 'Merchandising', 'Merchandise'],
        ['viola-03', 1167, 777, 'Canecas', 'Mugs']
      ]
    },
    {
      slug: 'espaco-singular', title: 'espaço singular', client: 'Espaço Singular',
      sector: { pt: 'Beleza & bem-estar', en: 'Beauty & wellbeing' },
      discipline: { pt: 'Identidade visual', en: 'Visual identity' },
      date: { pt: 'Junho 2022', en: 'June 2022' }, year: '2022', place: 'Lisboa',
      text: {
        pt: 'A identidade do Espaço Singular foi construída sobre os pilares da harmonia e da simetria atemporal. O símbolo combina arco e círculo para sugerir perfeição e eternidade. A tipografia junta serifas em caixa alta, que transmitem autoridade, com formas arredondadas em caixa baixa, modernas e acolhedoras. Um destaque discreto na palavra “lar” dentro do nome reforça a ideia de um espaço familiar e de confiança.',
        en: 'Espaço Singular’s identity is built on harmony and timeless symmetry. The symbol joins an arch and a circle to suggest perfection and permanence. The type pairs upper-case serifs, which carry authority, with rounded lower-case forms that feel modern and welcoming. A quiet highlight on the word “lar” (home) inside the name makes it a familiar, trusted place.'
      },
      palette: [['#6C6732'], ['#E9B0A9'], ['#223E25'], ['#D5D3C6']],
      images: [
        ['singular-00', 1037, 777, 'Sinalética', 'Signage'],
        ['singular-01', 1037, 777, 'Embalagem', 'Packaging'],
        ['singular-02', 1167, 777, 'Campanha', 'Campaign'],
        ['singular-03', 1167, 777, 'Selo', 'Seal'],
        ['singular-04', 1167, 777, 'Embalagens', 'Packaging']
      ]
    },
    {
      slug: 'nutricionista', title: 'nutricionista', client: 'Fernanda Bertassoli',
      sector: { pt: 'Nutrição', en: 'Nutrition' },
      discipline: { pt: 'Branding', en: 'Branding' },
      date: { pt: 'Dezembro 2022', en: 'December 2022' }, year: '2022', place: '',
      text: {
        pt: 'O projeto de branding para a nutricionista Fernanda Bertassoli foi desenvolvido com foco em transmitir acolhimento, profissionalismo e sensibilidade. A identidade visual combina tipografia clássica e elementos orgânicos, criando uma linguagem delicada e atemporal que reflete o cuidado, a atenção aos detalhes e a relação próxima entre profissional e paciente. A estampa exclusiva garante versatilidade para as mais variadas aplicações gráficas.',
        en: 'The branding for nutritionist Fernanda Bertassoli was built to convey warmth, professionalism and sensitivity. The identity combines classic type with organic elements in a delicate, timeless language that reflects care, attention to detail and the close bond between practitioner and patient. A bespoke pattern keeps it versatile across every kind of application.'
      },
      palette: [['#9E4A2E'], ['#D4B7A8'], ['#D6D1CB'], ['#DD9B37']],
      images: [
        ['nutri-00', 713, 713, 'Fotografia de marca', 'Brand photography'],
        ['nutri-01', 1016, 761, 'Monograma', 'Monogram'],
        ['nutri-02', 1085, 609, 'Assinatura', 'Logotype'],
        ['nutri-03', 1271, 713, 'Fotografia de marca', 'Brand photography'],
        ['nutri-04', 1016, 571, 'Estampa exclusiva', 'Bespoke pattern'],
        ['nutri-05', 1037, 777, 'Cartões de visita', 'Business cards'],
        ['nutri-06', 1167, 777, 'Sinalética', 'Signage'],
        ['nutri-07', 1383, 777, 'Papelaria', 'Stationery']
      ]
    },
    {
      slug: 'studio-lia', title: 'studio li.a', client: 'Studio Li.a',
      sector: { pt: 'Arquitetura', en: 'Architecture' },
      discipline: { pt: 'Identidade visual', en: 'Visual identity' },
      date: { pt: 'Dezembro 2022', en: 'December 2022' }, year: '2022', place: '',
      text: {
        pt: 'A identidade visual desenvolvida para o Studio Li.a explora o equilíbrio entre formas robustas e detalhes orgânicos, refletindo a essência da arquitetura contemporânea. Através de uma tipografia com forte personalidade e de uma paleta inspirada em elementos naturais, o projeto comunica solidez com um toque de leveza. As estampas exclusivas expandem a marca para além do logo, numa aplicação versátil e tátil.',
        en: 'The identity for Studio Li.a explores the balance between robust forms and organic details, reflecting the essence of contemporary architecture. Type with a strong personality and a palette drawn from natural materials say solidity with a touch of lightness. Bespoke patterns take the brand beyond the logo, in versatile, tactile applications.'
      },
      palette: [['#0B0B0B'], ['#A4ABA3'], ['#FFFFFF'], ['#78412C']],
      images: [
        ['lia-00', 1037, 777, 'Assinatura', 'Logotype'],
        ['lia-01', 583, 777, 'Cartaz', 'Poster'],
        ['lia-02', 1053, 777, 'Papelaria', 'Stationery'],
        ['lia-03', 1167, 777, 'Selo Inspirações', 'Inspirações seal'],
        ['lia-04', 1361, 777, 'Estampa exclusiva', 'Bespoke pattern'],
        ['lia-05', 525, 777, 'Aplicação', 'Application'],
        ['lia-06', 1089, 777, 'Sinalética', 'Signage']
      ]
    }
  ]
};
