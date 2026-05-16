Create a single-file HTML5, CSS, and JavaScript simulation called “Inertia Lab” that teaches Newton’s First Law of Motion.

The simulation should show a horizontal track with a cart that can carry different objects. The key idea is that an object’s motion does not change unless acted on by a net external force.

Main visual scene:
- Show a side-view track across the screen.
- Place a cart on the track.
- Allow the cart to carry different loads, such as:
  - Empty cart
  - School bag
  - Crate of books
  - Refrigerator
  - Space cargo container
- Give each load a distinct visual appearance.
- Add a light humorous classroom-friendly style, such as a warehouse testing lab or space cargo bay.
- Include optional motion trails behind the cart.
- Include a simple free-body diagram overlay showing gravity, normal force, friction, applied force, and net force.

Controls:
- Mass selector: choose different cart loads.
- Friction slider: from 0 to high friction.
- Push strength slider: small, medium, large, or numerical force in newtons.
- Push button: applies a short impulse to the cart.
- Pause/play button.
- Reset button.
- Toggle buttons for:
  - Force arrows
  - Motion trail
  - Free-body diagram
  - Graph view

Physics behaviour:
- When friction is zero and the cart receives a push, it should continue moving at constant velocity.
- When friction is added, the cart should gradually slow down.
- A heavier cart should respond less dramatically to the same push.
- The simulation must not imply that a continuous force is needed to keep an object moving.
- Net force should be zero when there is no applied force and no friction acting horizontally.
- Acceleration should only occur when there is a non-zero net force.

Live readouts:
- Mass in kilograms
- Applied force in newtons
- Friction force in newtons
- Net force in newtons
- Velocity in metres per second
- Acceleration in metres per second squared
- Time in seconds

Graph:
- Include a live graph plotting velocity over time.
- Optionally include acceleration over time.
- The graph should visually show constant velocity when friction is zero.
- When friction is present, the graph should show velocity decreasing over time.

Student challenge panel:
Include three challenge cards:
1. “Make the cart keep moving for as long as possible.”
2. “Make the cart stop in the shortest time.”
3. “Compare two different masses using the same push. What changes?”

Feedback messages:
- When friction is zero after the push: “No net force is acting horizontally, so the cart keeps moving at a steady speed.”
- When friction slows the cart: “Friction creates a force opposite the motion, so the cart slows down.”
- When a heavy load accelerates less: “The same push has less effect on a larger mass.”

Misconception alert:
Include a visible box that says:
“Motion does not need a continuous force. A force is needed to change motion.”

Teacher notes:
Add short teacher-friendly comments in the JavaScript explaining how the impulse, friction, velocity, and acceleration are calculated.

The final result should feel like a hands-on classroom investigation rather than a passive animation.