import { useState, useEffect } from 'react';
import { NOTES, SCALES, INSTRUMENTS, getAvailableTunings, getTuning, getDefaultTuningArray } from '../utils/musicTheory';
import './Controls.css';

function Controls({
    root, setRoot,
    scale, setScale,
    instrument, setInstrument,
    stringCount, setStringCount,
    tuningName, setTuningName,
    customTuning, setCustomTuning
}) {
    const scaleNames = Object.keys(SCALES);
    const instrumentKeys = Object.keys(INSTRUMENTS);
    const currentInstrument = INSTRUMENTS[instrument];
    const availableTunings = getAvailableTunings(instrument, stringCount);

    const handleInstrumentChange = (newInstrument) => {
        const newStrings = INSTRUMENTS[newInstrument].defaultStrings;
        setInstrument(newInstrument);
        setStringCount(newStrings);
        setTuningName('Standard');
        setCustomTuning(getDefaultTuningArray(newInstrument, newStrings));
    };

    const handleStringCountChange = (newCount) => {
        setStringCount(newCount);
        setTuningName('Standard');
        setCustomTuning(getDefaultTuningArray(instrument, newCount));
    };

    const handleTuningChange = (newTuning) => {
        setTuningName(newTuning);
        if (newTuning !== 'Custom') {
            const tuningArray = getTuning(instrument, stringCount, newTuning);
            setCustomTuning(tuningArray);
        }
    };

    const handleCustomStringChange = (stringIndex, newNote) => {
        const newTuning = [...customTuning];
        newTuning[stringIndex] = newNote;
        setCustomTuning(newTuning);
    };

    return (
        <div className="controls">
            <div className="controls-header">
                <h2>Settings</h2>
            </div>

            <div className="controls-grid">
                {/* Instrument Selector */}
                <div className="control-group instrument-toggle">
                    <label>Instrument</label>
                    <div className="toggle-container">
                        {instrumentKeys.map((key) => (
                            <button
                                key={key}
                                className={`toggle-btn ${instrument === key ? 'active' : ''}`}
                                onClick={() => handleInstrumentChange(key)}
                            >
                                {INSTRUMENTS[key].name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* String Count Toggle */}
                <div className="control-group string-toggle">
                    <label>Strings</label>
                    <div className="toggle-container">
                        {currentInstrument.stringOptions.map((count) => (
                            <button
                                key={count}
                                className={`toggle-btn ${stringCount === count ? 'active' : ''}`}
                                onClick={() => handleStringCountChange(count)}
                            >
                                {count}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tuning Selector */}
                <div className="control-group">
                    <label htmlFor="tuning-select">Tuning</label>
                    <select
                        id="tuning-select"
                        value={tuningName}
                        onChange={(e) => handleTuningChange(e.target.value)}
                    >
                        {availableTunings.map((name) => (
                            <option key={name} value={name}>
                                {name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Root Note Selector */}
                <div className="control-group">
                    <label htmlFor="root-select">Root Note</label>
                    <select
                        id="root-select"
                        value={root}
                        onChange={(e) => setRoot(e.target.value)}
                    >
                        {NOTES.map((note) => (
                            <option key={note} value={note}>
                                {note}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Scale/Mode Selector */}
                <div className="control-group">
                    <label htmlFor="scale-select">Scale / Mode</label>
                    <select
                        id="scale-select"
                        value={scale}
                        onChange={(e) => setScale(e.target.value)}
                    >
                        {scaleNames.map((scaleName) => (
                            <option key={scaleName} value={scaleName}>
                                {scaleName}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Custom Tuning Editor */}
            {tuningName === 'Custom' && (
                <div className="custom-tuning">
                    <label>Custom Tuning (low → high)</label>
                    <div className="custom-tuning-grid">
                        {customTuning.map((note, idx) => (
                            <div key={idx} className="custom-string">
                                <span className="string-num">{idx + 1}</span>
                                <select
                                    value={note}
                                    onChange={(e) => handleCustomStringChange(idx, e.target.value)}
                                >
                                    {NOTES.map((n) => (
                                        <option key={n} value={n}>{n}</option>
                                    ))}
                                </select>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Current Scale Display */}
            <div className="scale-display">
                <span className="scale-name">{root} {scale}</span>
                <span className="instrument-info">
                    {currentInstrument.name} • {stringCount} String • {tuningName === 'Custom' ? customTuning.join('-') : tuningName}
                </span>
            </div>
        </div>
    );
}

export default Controls;
