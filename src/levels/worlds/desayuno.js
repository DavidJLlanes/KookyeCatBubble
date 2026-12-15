// Mundo 1 · Desayuno. r fresa · y huevo · o tostada · b arándano · g kiwi · p uvas
export default {
  id: 'desayuno',
  name: 'Desayuno',
  levels: [
    {
      name: 'Primer bocado',
      par: 12,
      ceilingEvery: 10,
      pattern: [
        'r r y y b b r r',
        ' r y y b b r r',
        'b b r r y y b b',
        ' b r r y y b b',
      ],
    },
    {
      name: 'Tostadas calientes',
      par: 16,
      ceilingEvery: 9,
      pattern: [
        'o o r r y y o o',
        ' o r r y y o o',
        'b b o o r r b b',
        ' y b o o r b y',
        'y y b b o o y y',
      ],
    },
    {
      name: 'Huevos rotos',
      par: 18,
      ceilingEvery: 9,
      pattern: [
        'y y y y y y y y',
        ' b b b b b b b',
        '. r r r r r r .',
        ' . o o o o o .',
        '. . y y y y . .',
        ' . . b b b . .',
      ],
    },
    {
      name: 'Desayuno de campeones',
      par: 22,
      ceilingEvery: 8,
      pattern: [
        'g g r r b b g g',
        ' g r y y b o g',
        'r r y g g b o o',
        ' r y g g b o o',
        'y y o o r r g g',
        ' b b o r r g y',
      ],
    },
    {
      name: 'Buffet del amanecer',
      par: 26,
      ceilingEvery: 8,
      pattern: [
        'p p g g y y r r',
        ' p g g y y r b',
        'b b p p o o r r',
        ' b p o o g r r',
        'o o b b p p g g',
        ' y y b p p g o',
        'r r y . . y o o',
      ],
    },
  ],
};
