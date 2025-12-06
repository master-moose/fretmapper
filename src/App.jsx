import { useState } from 'react';
import Fretboard from './components/Fretboard';
import Controls from './components/Controls';
import { getScaleNotes, INSTRUMENTS, getDefaultTuningArray } from './utils/musicTheory';
import './App.css';

function App() {
  const [root, setRoot] = useState('C');
  const [scale, setScale] = useState('Major (Ionian)');
  const [instrument, setInstrument] = useState('bass');
  const [stringCount, setStringCount] = useState(INSTRUMENTS.bass.defaultStrings);
  const [tuningName, setTuningName] = useState('Standard');
  const [customTuning, setCustomTuning] = useState(getDefaultTuningArray('bass', 4));

  const scaleNotes = getScaleNotes(root, scale);
  const instrumentName = INSTRUMENTS[instrument].name;

  return (
    <div className="app">
      <header className="app-header">
        <h1>
          <span className="logo-icon">🎸</span>
          Fretboard Mapper
        </h1>
        <p className="subtitle">Visualize scales and modes on your {instrumentName.toLowerCase()}</p>
      </header>

      <main className="app-main">
        <Controls
          root={root}
          setRoot={setRoot}
          scale={scale}
          setScale={setScale}
          instrument={instrument}
          setInstrument={setInstrument}
          stringCount={stringCount}
          setStringCount={setStringCount}
          tuningName={tuningName}
          setTuningName={setTuningName}
          customTuning={customTuning}
          setCustomTuning={setCustomTuning}
        />

        <section className="fretboard-section">
          <div className="legend">
            <div className="legend-item">
              <span className="legend-dot root"></span>
              <span>Root Note</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot scale"></span>
              <span>Scale Note</span>
            </div>
          </div>

          <Fretboard
            root={root}
            scaleNotes={scaleNotes}
            tuning={customTuning}
          />
        </section>

        <footer className="app-footer">
          <p>Notes in scale: <strong>{scaleNotes.join(' - ')}</strong></p>
        </footer>
      </main>
    </div>
  );
}

export default App;
