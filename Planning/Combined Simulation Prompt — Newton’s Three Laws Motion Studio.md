Create a complete single-file HTML5, CSS, and JavaScript interactive called “Newton’s Three Laws Motion Studio”.

The interactive should include three tabs:
1. Inertia Lab
2. F = ma Test Track
3. Action-Reaction Arena

The goal is to create a polished classroom-ready digital simulation suite that teaches Newton’s three laws through hands-on investigation, prediction, testing, and reflection.

General requirements:
- Use only HTML, CSS, and vanilla JavaScript.
- No external libraries, frameworks, CDNs, build tools, or backend services.
- The final answer must be one complete working HTML file.
- Use Canvas or SVG for the animation areas.
- The design should be visually consistent across all three tabs.
- Use Australian English spelling.
- Make the layout responsive for laptops, tablets, and classroom touchscreens.

Shared interface:
Each tab should include:
- A large simulation area
- A control panel
- Live numerical readouts
- Reset button
- Pause/play button
- Optional step-through button
- Toggleable force arrows
- Toggleable motion trails
- Short student challenge cards
- Misconception warning box
- Reflection question
- Teacher notes section

Visual style:
- Use a modern science lab / classroom investigation theme.
- Make it bright, clean, and engaging.
- Include playful but not distracting details.
- Use clear labels and icons.
- Make force arrows, motion trails, and graphs visually easy to interpret.
- Avoid clutter.

Tab 1: Inertia Lab
Build a cart-on-track simulation for Newton’s First Law.
Students should adjust mass, friction, and push strength.
The cart should continue at constant velocity when friction is zero.
The cart should slow down when friction is present.
Include live readouts for mass, force, net force, velocity, acceleration, and time.
Include a velocity-time graph.
Include challenges about keeping the cart moving, stopping it quickly, and comparing masses.

Tab 2: F = ma Test Track
Build a force, mass, and acceleration investigation.
Students should adjust force, mass, and friction.
Include a single cart mode and a two-cart comparison mode.
Include live readouts for force, mass, net force, acceleration, velocity, distance, and time.
Include graphs for acceleration versus force and acceleration versus mass.
Include a collect-data button that records trials in a table.
Include pattern feedback that identifies relationships such as:
- Increasing force increases acceleration when mass is constant.
- Increasing mass decreases acceleration when force is constant.
- Doubling force approximately doubles acceleration.
- Doubling mass approximately halves acceleration.

Tab 3: Action-Reaction Arena
Build a Newton’s Third Law simulation with three selectable scenarios:
1. Two skaters pushing apart
2. A balloon rocket on a string
3. Two carts released by a compressed spring

In every scenario, show equal and opposite force arrows.
Allow students to change the masses of the objects.
Show that equal forces can create different accelerations when masses differ.
Include slow-motion replay.
Include a split-screen diagram labelled:
- Force on A by B
- Force on B by A
Include a misconception warning explaining that action-reaction forces act on different objects and do not cancel each other out.

Progress system:
Include a simple progress tracker where students can complete one challenge in each tab.
When all three are completed, show a badge or message:
“Motion Investigator Complete”.

Export feature:
Include a CSV export button for data collected in the F = ma tab.
The CSV should include trial number, force, mass, friction, net force, acceleration, velocity, and observation.

Physics model:
The physics may be simplified, but it must be consistent and conceptually accurate.
Use SI units throughout.
Include teacher-friendly comments in the JavaScript explaining each physics calculation.
Avoid behaviours that reinforce misconceptions.

Accessibility:
- Keyboard operable controls
- Visible focus states
- High contrast labels
- Clear text
- Reduced-motion support
- Do not communicate meaning with colour alone
- Add ARIA labels where helpful

Success criteria:
The finished simulation should:
- Be visually engaging enough for a classroom display
- Be simple enough for students to use independently
- Make invisible forces visible
- Encourage fair testing and prediction
- Provide clear feedback
- Address common misconceptions
- Run entirely from a single HTML file