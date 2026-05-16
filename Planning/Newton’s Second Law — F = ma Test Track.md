Create a single-file HTML5, CSS, and JavaScript simulation called “F = ma Test Track” that teaches Newton’s Second Law of Motion.

The simulation should help students investigate how force, mass, and acceleration are related. The central idea is that acceleration increases when force increases and decreases when mass increases.

Main visual scene:
- Show a test track with one or two carts.
- The cart should move horizontally when a force is applied.
- Include a clear force arrow pointing in the direction of the applied force.
- Include optional friction arrows if friction is enabled.
- Include a clean laboratory, racetrack, or science-testing visual theme.
- Use smooth, believable motion.

Modes:
Include two modes:
1. Single Cart Mode
   - Students adjust force, mass, and friction, then observe acceleration.
2. Compare Mode
   - Students run two carts side by side.
   - Allow comparisons such as:
     - Same force, different mass
     - Same mass, different force
     - Same force and mass, different friction

Controls:
- Applied force slider in newtons
- Mass slider or selector in kilograms
- Friction slider
- Start test button
- Reset test button
- Pause/play button
- Compare mode toggle
- Collect data button
- Clear data button

Physics behaviour:
- Acceleration should be calculated using the simplified relationship:
  net force = applied force - friction force
  acceleration = net force / mass
- If friction is zero, acceleration should clearly follow F = ma.
- If friction is added, the net force should be reduced.
- A larger force should create larger acceleration when mass is constant.
- A larger mass should create smaller acceleration when force is constant.
- The simulation should avoid unrealistic speeds by using sensible scaling for screen motion.

Live readouts:
- Applied force in newtons
- Friction force in newtons
- Net force in newtons
- Mass in kilograms
- Acceleration in metres per second squared
- Velocity in metres per second
- Distance travelled in metres
- Time in seconds

Graphs:
Include graph panels for:
1. Acceleration versus force
2. Acceleration versus mass
3. Optional velocity over time graph

Data table:
Include a “collect data” feature that records each trial with:
- Trial number
- Force
- Mass
- Friction
- Net force
- Acceleration
- Observation note

Pattern detection:
After multiple trials, automatically show student-friendly pattern messages such as:
- “When mass stayed the same and force increased, acceleration increased.”
- “When force stayed the same and mass increased, acceleration decreased.”
- “Doubling the force approximately doubled the acceleration.”
- “Doubling the mass approximately halved the acceleration.”

Challenge panel:
Include at least four challenge cards:
1. “Create an acceleration close to 2 m/s².”
2. “Double the force but keep the mass the same. What happens?”
3. “Double the mass but keep the force the same. What happens?”
4. “Make two carts finish with different accelerations. Explain why.”

Misconception alert:
Include a visible box that says:
“Bigger force does not always mean faster motion immediately. Force changes acceleration. Acceleration changes velocity over time.”

Student reflection:
Include a short prompt:
“What evidence from your trials shows that force, mass, and acceleration are connected?”

Teacher notes:
Add comments in the JavaScript explaining the F = ma calculation, net force, friction adjustment, and data collection logic.

The final simulation should feel like a digital science investigation where students can run fair tests, collect data, and explain patterns.