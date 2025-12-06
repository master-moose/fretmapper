// Music Theory Utilities for Bass Fretboard Mapper

// All 12 chromatic notes
export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Enharmonic equivalents for display
export const ENHARMONICS = {
  'C#': 'Db',
  'D#': 'Eb',
  'F#': 'Gb',
  'G#': 'Ab',
  'A#': 'Bb'
};

// Scale/Mode intervals (semitones from root)
export const SCALES = {
  'Major (Ionian)': [0, 2, 4, 5, 7, 9, 11],
  'Natural Minor (Aeolian)': [0, 2, 3, 5, 7, 8, 10],
  'Dorian': [0, 2, 3, 5, 7, 9, 10],
  'Phrygian': [0, 1, 3, 5, 7, 8, 10],
  'Lydian': [0, 2, 4, 6, 7, 9, 11],
  'Mixolydian': [0, 2, 4, 5, 7, 9, 10],
  'Locrian': [0, 1, 3, 5, 6, 8, 10],
  'Harmonic Minor': [0, 2, 3, 5, 7, 8, 11],
  'Melodic Minor': [0, 2, 3, 5, 7, 9, 11],
  'Pentatonic Major': [0, 2, 4, 7, 9],
  'Pentatonic Minor': [0, 3, 5, 7, 10],
  'Blues': [0, 3, 5, 6, 7, 10],
  'Whole Tone': [0, 2, 4, 6, 8, 10],
  'Diminished (HW)': [0, 1, 3, 4, 6, 7, 9, 10],
  'Chromatic': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
};

// Tuning presets organized by instrument and string count
export const TUNING_PRESETS = {
  bass: {
    4: {
      'Standard': ['E', 'A', 'D', 'G'],
      'Drop D': ['D', 'A', 'D', 'G'],
      'Half Step Down': ['D#', 'G#', 'C#', 'F#'],
      'Whole Step Down': ['D', 'G', 'C', 'F'],
      'Drop C': ['C', 'G', 'C', 'F'],
      'BEAD': ['B', 'E', 'A', 'D'],
      'Custom': null
    },
    5: {
      'Standard': ['B', 'E', 'A', 'D', 'G'],
      'Half Step Down': ['A#', 'D#', 'G#', 'C#', 'F#'],
      'Whole Step Down': ['A', 'D', 'G', 'C', 'F'],
      'Custom': null
    }
  },
  guitar: {
    6: {
      'Standard': ['E', 'A', 'D', 'G', 'B', 'E'],
      'Drop D': ['D', 'A', 'D', 'G', 'B', 'E'],
      'Half Step Down': ['D#', 'G#', 'C#', 'F#', 'A#', 'D#'],
      'Whole Step Down': ['D', 'G', 'C', 'F', 'A', 'D'],
      'Drop C': ['C', 'G', 'C', 'F', 'A', 'D'],
      'Open D': ['D', 'A', 'D', 'F#', 'A', 'D'],
      'Open G': ['D', 'G', 'D', 'G', 'B', 'D'],
      'Open E': ['E', 'B', 'E', 'G#', 'B', 'E'],
      'DADGAD': ['D', 'A', 'D', 'G', 'A', 'D'],
      'Open C': ['C', 'G', 'C', 'G', 'C', 'E'],
      'Custom': null
    },
    7: {
      'Standard': ['B', 'E', 'A', 'D', 'G', 'B', 'E'],
      'Drop A': ['A', 'E', 'A', 'D', 'G', 'B', 'E'],
      'Half Step Down': ['A#', 'D#', 'G#', 'C#', 'F#', 'A#', 'D#'],
      'Custom': null
    },
    8: {
      'Standard': ['F#', 'B', 'E', 'A', 'D', 'G', 'B', 'E'],
      'Drop E': ['E', 'B', 'E', 'A', 'D', 'G', 'B', 'E'],
      'Half Step Down': ['F', 'A#', 'D#', 'G#', 'C#', 'F#', 'A#', 'D#'],
      'Custom': null
    }
  }
};

// Instrument configuration
export const INSTRUMENTS = {
  bass: {
    name: 'Bass',
    stringOptions: [4, 5],
    defaultStrings: 4,
    defaultTuning: 'Standard'
  },
  guitar: {
    name: 'Guitar',
    stringOptions: [6, 7, 8],
    defaultStrings: 6,
    defaultTuning: 'Standard'
  }
};

// Get tuning array for instrument, string count, and tuning name
export function getTuning(instrument, stringCount, tuningName = 'Standard') {
  const instrumentPresets = TUNING_PRESETS[instrument];
  if (!instrumentPresets) return null;

  const stringPresets = instrumentPresets[stringCount];
  if (!stringPresets) return null;

  return stringPresets[tuningName] || stringPresets['Standard'];
}

// Get available tuning names for instrument and string count
export function getAvailableTunings(instrument, stringCount) {
  const instrumentPresets = TUNING_PRESETS[instrument];
  if (!instrumentPresets) return [];

  const stringPresets = instrumentPresets[stringCount];
  if (!stringPresets) return [];

  return Object.keys(stringPresets);
}

// Get default tuning for a string count (used for custom tuning initialization)
export function getDefaultTuningArray(instrument, stringCount) {
  return getTuning(instrument, stringCount, 'Standard');
}

// Get the index of a note in the chromatic scale
export function getNoteIndex(note) {
  return NOTES.indexOf(note);
}

// Get note at a given index (wrapping around)
export function getNoteAtIndex(index) {
  return NOTES[((index % 12) + 12) % 12];
}

// Get all notes in a scale given root and scale type
export function getScaleNotes(root, scaleType) {
  const rootIndex = getNoteIndex(root);
  const intervals = SCALES[scaleType];

  if (rootIndex === -1 || !intervals) return [];

  return intervals.map(interval => getNoteAtIndex(rootIndex + interval));
}

// Get the note at a specific fret on a specific string
export function getNoteAtFret(openNote, fret) {
  const openIndex = getNoteIndex(openNote);
  return getNoteAtIndex(openIndex + fret);
}

// Check if a note is in the scale
export function isNoteInScale(note, scaleNotes) {
  return scaleNotes.includes(note);
}

// Check if a note is the root
export function isRootNote(note, root) {
  return note === root;
}

// Generate fretboard data from a tuning array
export function generateFretboardData(tuning, numFrets = 24) {
  if (!tuning || !Array.isArray(tuning)) return [];

  const fretboard = [];

  // Reverse the tuning so the lowest string (thickest) is at the bottom visually
  const reversedTuning = [...tuning].reverse();

  reversedTuning.forEach((openNote, stringIndex) => {
    const string = [];
    for (let fret = 0; fret <= numFrets; fret++) {
      string.push({
        note: getNoteAtFret(openNote, fret),
        fret,
        stringIndex,
        openNote
      });
    }
    fretboard.push(string);
  });

  return fretboard;
}

// Fret marker positions (standard bass fret markers)
export const FRET_MARKERS = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];
export const DOUBLE_MARKERS = [12, 24]; // Octave markers get double dots

