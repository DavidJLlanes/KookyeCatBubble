// Melodías propias en bucle. Cada línea tiene un paso por corchea:
// nota («E5»), silencio («.») o sostener la anterior («-»).
// Menú y mapa: paseo tranquilo (Do mayor, I–vi–IV–V).
// Partida: más animada (Fa mayor, I–V–vi–IV).
export const TRACKS = {
  menu: {
    bpm: 104,
    lead: [
      'E5 - G5 . A5 G5 E5 .   C5 - D5 E5 - . . .',
      'A4 - C5 . E5 D5 C5 .   A4 - C5 D5 - . . .',
      'F4 - A4 . C5 - A4 C5   D5 - C5 A4 - . . .',
      'G4 - B4 . D5 - E5 D5   B4 - G4 B4 D5 . . .',
    ],
    bass: [
      'C3 . . . G2 . . .   C3 . . . G2 . E3 .',
      'A2 . . . E3 . . .   A2 . . . E3 . C3 .',
      'F2 . . . C3 . . .   F2 . . . C3 . A2 .',
      'G2 . . . D3 . . .   G2 . . . D3 . B2 .',
    ],
  },
  game: {
    bpm: 128,
    lead: [
      'C5 . A4 C5 F5 . E5 C5   D5 . C5 A4 C5 - . .',
      'C5 . G4 C5 E5 . D5 C5   G5 - E5 . C5 - . .',
      'D5 . A4 D5 F5 . E5 D5   C5 . A4 . D5 - . .',
      'Bb4 . D5 F5 G5 . F5 D5   C5 - A4 . C5 - . .',
    ],
    bass: [
      'F2 . F3 . F2 . F3 .   F2 . F3 . F2 . F3 .',
      'C3 . C4 . C3 . C4 .   C3 . C4 . C3 . C4 .',
      'D3 . D4 . D3 . D4 .   D3 . D4 . D3 . D4 .',
      'Bb2 . Bb3 . Bb2 . Bb3 .   C3 . C4 . C3 . C4 .',
    ],
  },
};
