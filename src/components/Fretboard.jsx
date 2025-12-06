import { FRET_MARKERS, DOUBLE_MARKERS, generateFretboardData, isNoteInScale, isRootNote } from '../utils/musicTheory';
import './Fretboard.css';

function Fretboard({ root, scaleNotes, tuning }) {
    const fretboard = generateFretboardData(tuning);
    const numFrets = 24;

    return (
        <div className="fretboard-container">
            <div className="fretboard">
                {/* Fret numbers */}
                <div className="fret-numbers">
                    <div className="fret-number nut-label">0</div>
                    {Array.from({ length: numFrets }, (_, i) => (
                        <div key={i + 1} className="fret-number">
                            {i + 1}
                        </div>
                    ))}
                </div>

                {/* Strings and notes */}
                <div className="strings-container">
                    {fretboard.map((string, stringIdx) => (
                        <div key={stringIdx} className="string-row">
                            {/* Open string note / string label */}
                            <div className="string-label">
                                {string[0]?.openNote}
                            </div>

                            {/* Frets */}
                            <div className="frets">
                                {string.map((fretData, fretIdx) => {
                                    const inScale = isNoteInScale(fretData.note, scaleNotes);
                                    const isRoot = isRootNote(fretData.note, root);

                                    return (
                                        <div
                                            key={fretIdx}
                                            className={`fret ${fretIdx === 0 ? 'nut' : ''}`}
                                        >
                                            {/* Fret wire */}
                                            {fretIdx > 0 && <div className="fret-wire" />}

                                            {/* Note dot */}
                                            <div
                                                className={`note-dot ${inScale ? 'in-scale' : ''} ${isRoot ? 'root' : ''}`}
                                                title={`${fretData.note} (Fret ${fretData.fret})`}
                                            >
                                                {inScale && <span className="note-label">{fretData.note}</span>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Fret markers */}
                <div className="fret-markers">
                    <div className="marker-space nut-space" />
                    {Array.from({ length: numFrets }, (_, i) => {
                        const fretNum = i + 1;
                        const hasMarker = FRET_MARKERS.includes(fretNum);
                        const isDouble = DOUBLE_MARKERS.includes(fretNum);

                        return (
                            <div key={fretNum} className="marker-space">
                                {hasMarker && (
                                    <div className={`marker ${isDouble ? 'double' : ''}`}>
                                        <span className="marker-dot" />
                                        {isDouble && <span className="marker-dot" />}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default Fretboard;
