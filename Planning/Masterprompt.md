Create a polished, single-file HTML5 interactive science simulation using only HTML, CSS, and vanilla JavaScript. Do not use build tools, frameworks, external libraries, CDNs, or backend services. The simulation must run entirely in the browser and be suitable for use in a primary or middle-school classroom.

The simulation should feel like a modern educational interactive: visually engaging, clear, responsive, and exploratory. Use Canvas or SVG for the main animation area. Include a clean layout with:

- A large central simulation area
- A clearly labelled control panel
- Live numerical readouts
- A student task/challenge panel
- A misconception warning or explanation box
- Reset, pause/play, and step-through controls
- Optional visual overlays such as force arrows, motion trails, graphs, and labels

Design requirements:
- Use a bright but professional classroom-friendly style.
- Use clear icons, visual metaphors, and friendly animations.
- Avoid clutter and avoid game-like chaos.
- Make all controls large enough for classroom touchscreens.
- Ensure the interface works on laptops, tablets, and interactive whiteboards.
- Use Australian English spelling.

Accessibility requirements:
- All controls must be keyboard accessible.
- Include visible focus states.
- Use high-contrast readable text.
- Avoid relying on colour alone to communicate meaning.
- Respect reduced-motion preferences where possible.
- Include ARIA labels where appropriate.

Physics requirements:
- The physics may be simplified, but it must be internally consistent and conceptually accurate.
- Use SI units: newtons, kilograms, metres per second, metres per second squared, seconds.
- Show the relationship between variables clearly.
- Include teacher-friendly comments in the JavaScript explaining the physics model.
- Do not create misleading behaviour that reinforces common misconceptions.

Learning design requirements:
- The simulation should encourage prediction, testing, observation, and explanation.
- Include at least three guided challenge tasks.
- Include feedback messages that explain what is happening in student-friendly language.
- Include at least one “Try this” investigation prompt.
- Include a “What did you notice?” reflection question.
- Include a misconception alert that directly addresses a common misunderstanding.

The final output must be a complete working HTML file containing all CSS and JavaScript in the same file.