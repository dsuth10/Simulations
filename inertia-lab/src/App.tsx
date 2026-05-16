import { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

interface SimulationState {
  x: number;
  v: number;
  a: number;
  mass: number;
  friction: number;
  netForce: number;
}

interface DataPoint {
  time: number;
  velocity: number;
}

const MASS_OPTIONS = {
  'Empty Cart': 10,
  'Crate': 50,
  'Refrigerator': 100,
};

function App() {
  const [state, setState] = useState<SimulationState>({
    x: 100,
    v: 0,
    a: 0,
    mass: MASS_OPTIONS['Empty Cart'],
    friction: 0.1,
    netForce: 0,
  });

  const [frictionInput, setFrictionInput] = useState(0.1);
  const [selectedMass, setSelectedMass] = useState<keyof typeof MASS_OPTIONS>('Empty Cart');
  const [history, setHistory] = useState<DataPoint[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [showForceArrows, setShowForceArrows] = useState(true);
  const [feedback, setFeedback] = useState("Apply a push to see inertia in action!");
  const [challenge, setChallenge] = useState<string | null>(null);

  const requestRef = useRef<number | undefined>(undefined);
  const lastTimeRef = useRef<number | undefined>(undefined);
  const startTimeRef = useRef<number>(0);

  const applyPush = () => {
    const pushForce = 500; // Newton-seconds impulse-ish
    setState(prev => ({
      ...prev,
      v: prev.v + pushForce / prev.mass
    }));
    setIsSimulating(true);
    setFeedback("Impulse applied! Velocity changed.");
  };

  const resetSim = () => {
    setState({
      x: 100,
      v: 0,
      a: 0,
      mass: MASS_OPTIONS[selectedMass],
      friction: frictionInput,
      netForce: 0,
    });
    setHistory([]);
    setIsSimulating(false);
    setFeedback("Simulation reset.");
  };

  const animate = useCallback((time: number) => {
    if (lastTimeRef.current !== undefined) {
      const deltaTime = (time - lastTimeRef.current) / 1000;
      
      setState(prev => {
        const g = 9.8;
        const normalForce = prev.mass * g;
        const frictionForceMagnitude = prev.friction * normalForce;
        
        let netForce = 0;
        let acceleration = 0;
        
        if (Math.abs(prev.v) > 0.05) {
          const direction = prev.v > 0 ? -1 : 1;
          netForce = direction * frictionForceMagnitude;
          acceleration = netForce / prev.mass;
        } else {
          netForce = 0;
          acceleration = 0;
          if (Math.abs(prev.v) < 0.05 && prev.v !== 0) {
              return { ...prev, v: 0, a: 0, netForce: 0 };
          }
        }

        const newV = prev.v + acceleration * deltaTime;
        const newX = prev.x + prev.v * deltaTime * 150; 

        let finalX = newX;
        const containerWidth = 1000;
        if (finalX > containerWidth) finalX = -120;
        if (finalX < -120) finalX = containerWidth;

        return {
          ...prev,
          x: finalX,
          v: Math.abs(newV) < 0.05 ? 0 : newV,
          a: acceleration,
          netForce: netForce
        };
      });

      // Update history every ~50ms
      if (time - (startTimeRef.current || 0) > 50) {
          setHistory(prev => {
              const newPoint = { time: (time - (startTimeRef.current || 0)) / 1000, velocity: state.v };
              const newHistory = [...prev, newPoint];
              return newHistory.slice(-100); // Keep last 100 points
          });
          startTimeRef.current = time;
      }
    }
    
    // Feedback logic
    if (state.v > 0.1) {
        if (state.friction === 0) {
            setFeedback("Zero net force! The object maintains constant velocity forever (Newton's 1st Law).");
            if (challenge === "Make the cart move forever") {
                setFeedback("🚀 Challenge Complete! In a vacuum or on a frictionless surface, objects never stop.");
            }
        } else {
            setFeedback("Friction creates a net force that opposes motion, causing the object to slow down.");
            if (challenge === "Make it stop fastest" && state.friction >= 0.4) {
                setFeedback("🛑 Challenge Complete! High friction creates a large opposing net force.");
            }
        }
        
        if (challenge === "Compare two masses") {
            setFeedback(`Current Mass: ${state.mass}kg. Notice how ${state.mass > 50 ? 'more' : 'less'} mass affects how much velocity you get from the same push!`);
        }
    } else if (isSimulating && state.v === 0) {
        setFeedback("The object has stopped. Without a net force, it will now stay at rest.");
    }

    lastTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  }, [state.v, state.friction, state.mass, challenge, isSimulating]);

  const getGraphPoints = () => {
    if (history.length < 2) return "";
    const width = 600;
    const height = 150;
    const maxV = 60; // Max velocity for scale
    
    return history.map((d, i) => {
        const x = (i / 100) * width;
        const y = height - (d.velocity / maxV) * height;
        return `${x},${y}`;
    }).join(" ");
  };

  const renderCargo = () => {
    switch(selectedMass) {
        case 'Crate': return <div className="cargo crate">📦</div>;
        case 'Refrigerator': return <div className="cargo fridge">🧊</div>;
        default: return null;
    }
  };

  useEffect(() => {
    if (isSimulating) {
        requestRef.current = requestAnimationFrame(animate);
    } else {
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
        lastTimeRef.current = undefined;
    }
    return () => {
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isSimulating, animate]);

  useEffect(() => {
    setState(prev => ({
        ...prev,
        mass: MASS_OPTIONS[selectedMass],
        friction: frictionInput
    }));
  }, [selectedMass, frictionInput]);

  return (
    <div className="inertia-lab">
      <header>
        <h1>Inertia Lab</h1>
        <p className="subtitle">Newton's First Law: The Law of Inertia</p>
      </header>

      <main>
        <div className="feedback-bar">
          {feedback}
        </div>

        <section className="simulation-area">
          <div className="track"></div>
          <div 
            className="cart" 
            style={{ transform: `translateX(${state.x}px)` }}
          >
            {renderCargo()}
            <div className="cart-body">
              <span className="cart-label">{selectedMass === 'Empty Cart' ? 'CART' : ''}</span>
            </div>
            <div className="wheel wheel-left"></div>
            <div className="wheel wheel-right"></div>
            
            {showForceArrows && (
                <>
                {state.v !== 0 && state.netForce !== 0 && (
                    <div className="force-arrow friction-arrow" style={{ width: Math.min(Math.abs(state.netForce) * 2.5, 100) }}>
                        <span>Friction Force</span>
                    </div>
                )}
                {state.v !== 0 && (
                    <div className="velocity-arrow" style={{ width: Math.min(Math.abs(state.v) * 2.5, 100) }}>
                        <span>Velocity</span>
                    </div>
                )}
                </>
            )}
          </div>
        </section>

        <section className="controls">
          <div className="control-group">
            <label>Cargo Type</label>
            <select 
                value={selectedMass} 
                onChange={(e) => setSelectedMass(e.target.value as any)}
            >
              {Object.keys(MASS_OPTIONS).map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          <div className="control-group slider-group">
            <div className="label-row">
                <label>Friction: {state.friction === 0 ? "Zero (Frictionless)" : state.friction.toFixed(2)}</label>
            </div>
            <input 
                type="range" 
                min="0" 
                max="0.5" 
                step="0.01" 
                value={frictionInput}
                onChange={(e) => setFrictionInput(parseFloat(e.target.value))}
            />
            <div className="slider-labels">
                <span>Min</span>
                <span>Max</span>
            </div>
          </div>

          <div className="button-group">
            <button className="push-btn" onClick={applyPush}>APPLY PUSH</button>
            <button className="reset-btn" onClick={resetSim}>RESET</button>
          </div>

          <div className="toggle-group">
            <label className="toggle-switch">
                <input type="checkbox" checked={showForceArrows} onChange={e => setShowForceArrows(e.target.checked)} />
                <span className="slider round"></span>
                Show Force Vectors
            </label>
          </div>
        </section>

        <section className="data-panel">
          <div className="stats-container">
            <div className="stat-card v-card">
              <span className="stat-label">Velocity (v)</span>
              <span className="stat-value">{state.v.toFixed(1)} m/s</span>
            </div>
            <div className="stat-card a-card">
              <span className="stat-label">Acceleration (a)</span>
              <span className="stat-value">{state.a.toFixed(2)} m/s²</span>
            </div>
            <div className="stat-card f-card">
              <span className="stat-label">Net Force (ΣF)</span>
              <span className="stat-value">{state.netForce.toFixed(1)} N</span>
            </div>
          </div>

          <div className="graph-container">
            <div className="graph-header">
                <h3>Velocity vs Time</h3>
                <span className="unit-label">(m/s / s)</span>
            </div>
            <div className="graph-canvas">
                <svg width="100%" height="150" viewBox="0 0 600 150" preserveAspectRatio="none">
                    <line x1="0" y1="150" x2="600" y2="150" stroke="#cbd5e1" strokeWidth="2" />
                    <line x1="0" y1="0" x2="0" y2="150" stroke="#cbd5e1" strokeWidth="2" />
                    <polyline
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="3"
                        strokeLinejoin="round"
                        points={getGraphPoints()}
                    />
                </svg>
            </div>
          </div>
        </section>

        <section className="challenges">
            <h3>Challenges</h3>
            <div className="challenge-buttons">
                <button onClick={() => setChallenge("Make the cart move forever")}>Move Forever</button>
                <button onClick={() => setChallenge("Make it stop fastest")}>Stop Fastest</button>
                <button onClick={() => setChallenge("Compare two masses")}>Compare Masses</button>
            </div>
            {challenge && <p className="challenge-desc">Goal: {challenge}</p>}
        </section>
      </main>
    </div>
  );
}

export default App;
