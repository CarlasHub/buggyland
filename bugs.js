const issue = (text, demo) => ({ text, demo });
const b = (id, title, level, principle, issues) => ({
  id,
  title,
  level,
  principle,
  issues,
});

const BUGS = [
  // Perceivable A + AA
  b("1.1.1", "Non-text Content", "A", "Perceivable", [
    issue(
      "Informative chart image has no text alternative.",
      `<img src="informative-chart.svg">`
    ),
    issue(
      "Icon-only button has no accessible name or label.",
      `<button><img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=80&q=80"></button>`
    ),
  ]),
  b("1.2.1", "Audio-only (Prerecorded)", "A", "Perceivable", [
    issue(
      "Podcast audio is provided without any transcript or text alternative.",
      `<audio controls muted src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"></audio>`
    ),
    issue(
      "Briefing audio is provided with no transcript or summary.",
      `<audio controls muted src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"></audio>`
    ),
  ]),
  b("1.2.2", "Captions (Prerecorded)", "A", "Perceivable", [
    issue(
      "Prerecorded video plays without captions or subtitle track.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"></video>`
    ),
    issue(
      "Tutorial video has no captions available for speech.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"></video>`
    ),
  ]),
  b("1.2.3", "Audio Description or Media Alternative", "A", "Perceivable", [
    issue(
      "Key visual actions are never described in audio or text.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"></video>`
    ),
    issue(
      "Animated graphic has no text alternative describing the visuals.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"></video>`
    ),
  ]),
  b("1.2.4", "Captions (Live)", "AA", "Perceivable", [
    issue(
      "Live stream provides no real-time captions.",
      `<video controls muted aria-label="Live stream player (no captions)" src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"></video>`
    ),
    issue(
      "Webinar player lacks any live captioning controls.",
      `<video controls muted aria-label="Live webinar player (captions unavailable)" src="https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"></video>`
    ),
  ]),
  b("1.2.5", "Audio Description (Prerecorded)", "AA", "Perceivable", [
    issue(
      "Prerecorded video has no audio description track.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"></video>`
    ),
    issue(
      "Training video references on-screen charts without narration.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"></video>`
    ),
  ]),
  b("1.3.1", "Info and Relationships", "A", "Perceivable", [
    issue(
      "Visual list uses line breaks instead of semantic list markup.",
      `<div>Feature A<br>Feature B<br>Feature C</div>`
    ),
    issue(
      "Data table is built from plain divs with no headers or structure.",
      `<div><div>Plan</div><div>Price</div><div>Starter</div><div>$12</div></div>`
    ),
  ]),
  b("1.3.2", "Meaningful Sequence", "A", "Perceivable", [
    issue(
      "DOM order does not match the visual reading order.",
      `<div class="sequence"><span class="first">Step 3</span><span class="second">Step 1</span><span class="third">Step 2</span></div>`
    ),
    issue(
      "Form fields are visually reversed with CSS order, confusing screen readers.",
      `<div style="display:flex; flex-direction:row-reverse; gap:6px;"><input placeholder="Last name"><input placeholder="First name"></div>`
    ),
  ]),
  b("1.3.3", "Sensory Characteristics", "A", "Perceivable", [
    issue(
      "Instructions rely only on position and color to identify a control.",
      `<div><button>Left</button> <button style="background: orange;">Right</button><div>Click the orange button on the right.</div></div>`
    ),
    issue(
      "Directions reference shape and location instead of text labels.",
      `<div><span style="display:inline-block;width:14px;height:14px;background:#6ee7ff;border-radius:3px;"></span> Select the square above.</div>`
    ),
  ]),
  b("1.3.4", "Orientation", "AA", "Perceivable", [
    issue(
      "Content disappears in portrait orientation.",
      `<div class="orientation-lock">Rotate to landscape to see this content.</div>`
    ),
    issue(
      "Checkout is locked to landscape with no alternative layout.",
      `<div class="status-banner">This form only works in landscape.</div>`
    ),
  ]),
  b("1.3.5", "Identify Input Purpose", "AA", "Perceivable", [
    issue(
      "Personal information fields omit autocomplete purpose tokens.",
      `<div><input type="text" placeholder="Full name"><input type="text" placeholder="Email"></div>`
    ),
    issue(
      "Address inputs lack programmatic purpose hints.",
      `<div><input type="text" placeholder="Street"><input type="text" placeholder="Postal code"></div>`
    ),
  ]),
  b("1.4.1", "Use of Color", "A", "Perceivable", [
    issue(
      "Required fields are indicated only by a red border.",
      `<div><input style="border: 2px solid red" placeholder="Full name"><input placeholder="Nickname"></div>`
    ),
    issue(
      "Chart relies only on color to show pass or fail status.",
      `<div class="color-only-chart"><span class="status-dot pass"></span><span class="status-dot fail"></span></div>`
    ),
  ]),
  b("1.4.2", "Audio Control", "A", "Perceivable", [
    issue(
      "Autoplaying audio runs longer than 3 seconds with no pause or stop control.",
      `<audio autoplay loop muted src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"></audio>`
    ),
    issue(
      "Background audio autoplays with no control to stop or mute it.",
      `<audio autoplay loop muted src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"></audio>`
    ),
  ]),
  b("1.4.3", "Contrast (Minimum)", "AA", "Perceivable", [
    issue(
      "Body text blends into the background with low contrast.",
      `<div class="low-contrast-bg">Low contrast text on light background.</div>`
    ),
    issue(
      "Button label is too faint to read against the button color.",
      `<button style="background:#2a2f3c;color:#5a6072;">Continue</button>`
    ),
  ]),
  b("1.4.4", "Resize Text", "AA", "Perceivable", [
    issue(
      "Fixed-height container clips text when zoomed.",
      `<div class="clipped" style="font-size:24px; line-height:1.2;">Zoomed text is clipped here.</div>`
    ),
    issue(
      "Large text overlaps because the card height is locked.",
      `<div style="height:32px; overflow:hidden; font-size:24px; line-height:1.2;">This heading becomes clipped when zoomed.</div>`
    ),
  ]),
  b("1.4.5", "Images of Text", "AA", "Perceivable", [
    issue(
      "Important message is only provided as an image of text.",
      `<img src="image-text-offer.svg" alt="Limited offer. Launch week only.">`
    ),
    issue(
      "Promotional headline is baked into an image instead of real text.",
      `<img src="image-text-promo.svg" alt="Subscribe now. No text alternative.">`
    ),
  ]),
  b("1.4.10", "Reflow", "AA", "Perceivable", [
    issue(
      "Fixed-width region forces horizontal scrolling on small screens.",
      `<div class="fixed-width">This block forces a minimum width of 900px.</div>`
    ),
    issue(
      "Wide data table does not reflow and causes sideways scrolling.",
      `<div class="fixed-width">Metrics table overflows on mobile.</div>`
    ),
  ]),
  b("1.4.11", "Non-text Contrast", "AA", "Perceivable", [
    issue(
      "Input borders are too faint to perceive against the background.",
      `<input style="border: 1px solid #d7dbea; background: #e9ecf7; color: #6b7280;" placeholder="Low contrast border">`
    ),
    issue(
      "Toggle control uses subtle colors that are hard to distinguish.",
      `<div style="width:44px;height:22px;border-radius:999px;background:#1b1f2c;border:1px solid #242836;"></div>`
    ),
  ]),
  b("1.4.12", "Text Spacing", "AA", "Perceivable", [
    issue(
      "Fixed container height causes clipping when line or word spacing is increased.",
      `<div class="text-spacing-break">Increase spacing on this sentence and the last words disappear.</div>`
    ),
    issue(
      "Line height is locked in pixels, so increased spacing overlaps and clips text.",
      `<div style="line-height:16px;height:32px;overflow:hidden;">This paragraph clips when spacing is increased.</div>`
    ),
  ]),
  b("1.4.13", "Content on Hover or Focus", "AA", "Perceivable", [
    issue(
      "Tooltip only appears on hover and cannot be dismissed by keyboard.",
      `<div class="hover-reveal"><span>Hover for tips</span><div class="tooltip">Tooltip vanishes on mouse out.</div></div>`
    ),
    issue(
      "Menu appears only on hover and disappears when focus moves.",
      `<div class="hover-reveal"><span>Account</span><div class="tooltip">Profile Settings Billing</div></div>`
    ),
  ]),

  // Operable A + AA
  b("2.1.1", "Keyboard", "A", "Operable", [
    issue(
      "Clickable control is not keyboard operable.",
      `<div class="fake-button" onclick="alert('Clicked')">Looks like a button</div>`
    ),
    issue(
      "Custom slider cannot be adjusted with the keyboard.",
      `<div role="slider" aria-valuemin="0" aria-valuemax="100" style="height:12px;background:#2f3f77;border-radius:999px;"></div>`
    ),
  ]),
  b("2.1.2", "No Keyboard Trap", "A", "Operable", [
    issue(
      "Tab key gets trapped in a field.",
      `<input data-trap placeholder="Tab key will not escape">`
    ),
    issue(
      "Text area traps focus with no way to exit.",
      `<textarea data-trap placeholder="Focus cannot leave this area"></textarea>`
    ),
  ]),
  b("2.1.4", "Character Key Shortcuts", "A", "Operable", [
    issue(
      "Single-key shortcut cannot be turned off or remapped.",
      `<div data-shortcut-panel class="status-banner">Press any letter to open hidden panel.</div>`
    ),
    issue(
      "Typing a single letter triggers actions without a modifier key.",
      `<div data-shortcut-panel class="status-banner">Pressing any letter triggers navigation.</div>`
    ),
  ]),
  b("2.2.1", "Timing Adjustable", "A", "Operable", [
    issue(
      "Countdown runs with no option to extend or pause.",
      `<div data-countdown data-start="10" class="status-banner">Session expires soon.</div>`
    ),
    issue(
      "Checkout timer forces completion with no extension.",
      `<div data-countdown data-start="15" class="status-banner">Checkout expires in seconds.</div>`
    ),
  ]),
  b("2.2.2", "Pause, Stop, Hide", "A", "Operable", [
    issue(
      "Auto-advancing carousel has no pause controls.",
      `<div class="carousel"><div class="carousel-track" data-carousel><div class="carousel-slide">Slide One</div><div class="carousel-slide">Slide Two</div><div class="carousel-slide">Slide Three</div></div></div>`
    ),
    issue(
      "Auto-rotating alerts cannot be paused or stopped.",
      `<div class="ticker">Breaking news updates scroll endlessly.</div>`
    ),
  ]),
  b("2.3.1", "Three Flashes or Below Threshold", "A", "Operable", [
    issue(
      "Flashing region exceeds safe thresholds.",
      `<div class="flash"></div>`
    ),
    issue(
      "Promotional banner flashes rapidly.",
      `<div class="flash-alt"></div>`
    ),
  ]),
  b("2.4.1", "Bypass Blocks", "A", "Operable", [
    issue(
      "No skip link to bypass repeated navigation.",
      `<nav aria-label="Primary"><a href="#">Home</a> <a href="#">Reports</a> <a href="#">Team</a> <a href="#">Pricing</a> <a href="#">Support</a> <a href="#">Contact</a></nav><main><h4>Dashboard</h4><p>Main content starts here.</p></main>`
    ),
    issue(
      "Long filter list appears before main content with no bypass.",
      `<div class="status-banner">Filters: Type, Status, Owner, Date, Region, Tag, Priority, Department, Channel</div><main><p>Report results appear below the filters.</p></main>`
    ),
  ]),
  b("2.4.2", "Page Titled", "A", "Operable", [
    issue(
      "Page title is generic and does not describe the content.",
      `<div class="status-banner">Browser tab shows only "BuggyLand".</div>`
    ),
    issue(
      "Multiple pages reuse the same title with no context.",
      `<div class="status-banner">All sections share the identical title.</div>`
    ),
  ]),
  b("2.4.3", "Focus Order", "A", "Operable", [
    issue(
      "Tab order jumps around due to custom tabindex values.",
      `<div><button tabindex="3">Third</button> <button tabindex="1">First</button> <button tabindex="2">Second</button></div>`
    ),
    issue(
      "Visual order differs from keyboard order because of CSS ordering.",
      `<div style="display:flex;flex-direction:column-reverse;gap:6px;"><button>Save</button><button>Cancel</button></div>`
    ),
  ]),
  b("2.4.4", "Link Purpose (In Context)", "A", "Operable", [
    issue(
      "Link text is ambiguous without context.",
      `<a href="page2.html">Click here</a>`
    ),
    issue(
      "Multiple links say the same thing with no extra context.",
      `<div><a href="#">Read more</a> <a href="#">Read more</a></div>`
    ),
  ]),
  b("2.4.5", "Multiple Ways", "AA", "Operable", [
    issue(
      "Only one way is provided to find content.",
      `<nav aria-label="Primary"><a href="#">Reports</a> <a href="#">Billing</a> <a href="#">Settings</a></nav>`
    ),
    issue(
      "No search or sitemap exists to locate content.",
      `<div><input aria-label="Search" placeholder="Search (disabled)" disabled><div class="status-banner">No sitemap available.</div></div>`
    ),
  ]),
  b("2.4.6", "Headings and Labels", "AA", "Operable", [
    issue(
      "Headings are vague and not descriptive.",
      `<div><h4>Stuff</h4><button>Go</button></div>`
    ),
    issue(
      "Form labels are too generic to explain what is required.",
      `<div><label>Field</label><input placeholder="Enter value"></div>`
    ),
  ]),
  b("2.4.7", "Focus Visible", "AA", "Operable", [
    issue(
      "Focus indicator is removed on this control.",
      `<button class="no-focus">Tab to this button</button>`
    ),
    issue(
      "Focus indicator is too faint to notice.",
      `<button class="thin-focus">Barely visible focus</button>`
    ),
  ]),
  b("2.4.11", "Focus Not Obscured (Minimum)", "AA", "Operable", [
    issue(
      "Sticky header hides the focused element.",
      `<div class="obscured-wrap"><div class="obscured-header">Sticky header</div><div class="obscured-body"><button>Focus me</button><button>Focus me</button><button>Focus me</button></div></div>`
    ),
    issue(
      "Floating toolbar covers focused controls.",
      `<div class="obscured-wrap"><div class="obscured-header">Floating toolbar</div><div class="obscured-body"><button>Save</button><button>Export</button></div></div>`
    ),
  ]),
  b("2.5.1", "Pointer Gestures", "A", "Operable", [
    issue(
      "Control requires dragging with no single-point alternative.",
      `<div style="height: 12px; background: #2f3f77; border-radius: 999px; position: relative;"><div style="width: 26px; height: 26px; border-radius: 50%; background: #ff7b54; position: absolute; top: -7px; left: 40%;"></div></div>`
    ),
    issue(
      "Map requires pinch-to-zoom with no buttons.",
      `<div class="status-banner">Pinch to zoom. No plus or minus buttons.</div>`
    ),
  ]),
  b("2.5.2", "Pointer Cancellation", "A", "Operable", [
    issue(
      "Action fires on pointer down with no cancellation.",
      `<button data-danger>Delete account now</button>`
    ),
    issue(
      "Swipe delete triggers immediately on touch start.",
      `<button data-danger>Swipe to delete</button>`
    ),
  ]),
  b("2.5.3", "Label in Name", "A", "Operable", [
    issue(
      "Visible label says " + '"Search"' + " but accessible name says " + '"Find"' + ".",
      `<label>Search</label><input aria-label="Find">`
    ),
    issue(
      "Visible label says " + '"Save"' + " but accessible name says " + '"Submit"' + ".",
      `<label>Save</label><input aria-label="Submit">`
    ),
  ]),
  b("2.5.4", "Motion Actuation", "A", "Operable", [
    issue(
      "Feature requires device motion with no alternative.",
      `<div data-motion-only class="status-banner">Shake your device to undo.</div>`
    ),
    issue(
      "Tilt controls are the only way to navigate.",
      `<div data-tilt-only class="status-banner">Tilt device to move selection.</div>`
    ),
  ]),
  b("2.5.7", "Dragging Movements", "AA", "Operable", [
    issue(
      "Items can only be reordered by dragging.",
      `<div><div class="status-banner" draggable="true">Drag Task A</div><div class="status-banner" draggable="true">Drag Task B</div></div>`
    ),
    issue(
      "List items require drag and drop with no buttons.",
      `<div><div class="status-banner" draggable="true">Drag File 1</div><div class="status-banner" draggable="true">Drag File 2</div></div>`
    ),
  ]),
  b("2.5.8", "Target Size (Minimum)", "AA", "Operable", [
    issue(
      "Tap target is far smaller than recommended.",
      `<span class="tiny-target"></span>`
    ),
    issue(
      "Close icon is tiny and difficult to tap.",
      `<button style="width:16px;height:16px;">X</button>`
    ),
  ]),

  // Understandable A + AA
  b("3.1.1", "Language of Page", "A", "Understandable", [
    issue(
      "Page language is missing from the HTML element.",
      `<div class="status-banner">Language metadata is not declared.</div>`
    ),
    issue(
      "Page language is set incorrectly for the content.",
      `<p lang="en">Hola, este contenido está en español.</p>`
    ),
  ]),
  b("3.1.2", "Language of Parts", "AA", "Understandable", [
    issue(
      "Foreign language phrase is not programmatically identified.",
      `<div>English text with Hola amigo.</div>`
    ),
    issue(
      "Quote in French is not marked with language metadata.",
      `<div>Quote: C est la vie.</div>`
    ),
  ]),
  b("3.2.1", "On Focus", "A", "Understandable", [
    issue(
      "Focusing a control changes context automatically.",
      `<a href="page2.html" data-redirect="page2.html">Focus me to jump away</a>`
    ),
    issue(
      "Focus opens a new screen without warning.",
      `<button data-redirect="page2.html">Focus triggers navigation</button>`
    ),
  ]),
  b("3.2.2", "On Input", "A", "Understandable", [
    issue(
      "Typing in a field automatically submits the form.",
      `<form data-autosubmit action="page2.html"><input data-autosubmit-input placeholder="Typing submits"></form>`
    ),
    issue(
      "Selecting a dropdown option immediately redirects.",
      `<select data-change-request><option>Choose report</option><option>Quarterly</option><option>Annual</option></select>`
    ),
  ]),
  b("3.2.3", "Consistent Navigation", "AA", "Understandable", [
    issue(
      "Navigation order changes between pages.",
      `<div><nav aria-label="Page A"><a href="#">Home</a> <a href="#">Reports</a> <a href="#">Support</a></nav><nav aria-label="Page B"><a href="#">Support</a> <a href="#">Home</a> <a href="#">Reports</a></nav></div>`
    ),
    issue(
      "Navigation labels are different across similar pages.",
      `<div><nav aria-label="Page A"><a href="#">Support</a></nav><nav aria-label="Page B"><a href="#">Help</a></nav></div>`
    ),
  ]),
  b("3.2.4", "Consistent Identification", "AA", "Understandable", [
    issue(
      "Same icon is used for two different actions.",
      `<div class="icon-row"><span>!</span><span>!</span><div>Left icon = Delete, right icon = Save.</div></div>`
    ),
    issue(
      "Same action uses different labels in similar contexts.",
      `<div><button>Send</button> <button>Submit</button></div>`
    ),
  ]),
  b("3.2.6", "Consistent Help", "A", "Understandable", [
    issue(
      "Help link appears in one flow but not in similar screens.",
      `<div><div class="status-banner">Checkout step 1 <a href="#">Help</a></div><div class="status-banner">Checkout step 2</div></div>`
    ),
    issue(
      "Contact support is missing on related forms.",
      `<div><div class="status-banner">Profile form <a href="#">Contact support</a></div><div class="status-banner">Billing form</div></div>`
    ),
  ]),
  b("3.3.1", "Error Identification", "A", "Understandable", [
    issue(
      "Errors are indicated only by color.",
      `<input style="border: 2px solid red" placeholder="Email">`
    ),
    issue(
      "Error state is shown only with an icon and no text.",
      `<div><span>!</span> <input placeholder="Username"></div>`
    ),
  ]),
  b("3.3.2", "Labels or Instructions", "A", "Understandable", [
    issue(
      "Inputs rely only on placeholder text.",
      `<div><input placeholder="Card number"><input placeholder="MM / YY"></div>`
    ),
    issue(
      "Phone field has no format instructions.",
      `<input placeholder="Phone">`
    ),
  ]),
  b("3.3.3", "Error Suggestion", "AA", "Understandable", [
    issue(
      "Error message provides no fix guidance.",
      `<div class="status-banner">Invalid input.</div>`
    ),
    issue(
      "Password error does not explain the requirements.",
      `<div class="status-banner">Password is weak.</div>`
    ),
  ]),
  b("3.3.4", "Error Prevention (Legal, Financial, Data)", "AA", "Understandable", [
    issue(
      "Destructive action happens without confirmation.",
      `<button onclick="alert('Deleted without confirmation.')">Delete payment method</button>`
    ),
    issue(
      "Purchase is submitted immediately with no review step.",
      `<button onclick="alert('Order placed without review.')">Place order now</button>`
    ),
  ]),
  b("3.3.7", "Redundant Entry", "A", "Understandable", [
    issue(
      "User must re-enter information already provided.",
      `<div><input placeholder="Email"><input placeholder="Re-enter email"></div>`
    ),
    issue(
      "Shipping address must be typed again on the next step.",
      `<div><input placeholder="Address"><input placeholder="Re-enter address"></div>`
    ),
  ]),
  b("3.3.8", "Accessible Authentication (Minimum)", "AA", "Understandable", [
    issue(
      "Login relies on a memory puzzle with no alternative.",
      `<div class="status-banner">Solve the pattern puzzle to log in.</div>`
    ),
    issue(
      "CAPTCHA requires visual recognition with no non-visual option.",
      `<div class="status-banner">Select all images with traffic lights.</div>`
    ),
  ]),

  // Robust A + AA
  b("4.1.2", "Name, Role, Value", "A", "Robust", [
    issue(
      "Custom control has no accessible name or state.",
      `<div role="checkbox" class="fake-toggle"></div>`
    ),
    issue(
      "Slider lacks a value, so assistive tech cannot report it.",
      `<div role="slider" aria-valuemin="0" aria-valuemax="100" style="height:10px;background:#2f3f77;border-radius:999px;"></div>`
    ),
  ]),
  b("4.1.3", "Status Messages", "AA", "Robust", [
    issue(
      "Status updates are not announced to assistive tech.",
      `<button data-status-trigger data-status-target="status-1">Update status</button><div id="status-1" class="status-banner">Status: Waiting</div>`
    ),
    issue(
      "Toast message appears visually with no programmatic announcement.",
      `<button data-toast-trigger data-toast-target="toast-1">Save changes</button><div id="toast-1" class="status-banner" hidden>Saved successfully.</div>`
    ),
  ]),

  // Perceivable AAA
  b("1.2.6", "Sign Language (Prerecorded)", "AAA", "Perceivable", [
    issue(
      "Prerecorded video lacks sign-language interpretation.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"></video>`
    ),
    issue(
      "Town hall recording has no sign-language inset.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"></video>`
    ),
  ]),
  b("1.2.7", "Extended Audio Description", "AAA", "Perceivable", [
    issue(
      "Extended audio description is not provided for complex scenes.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"></video>`
    ),
    issue(
      "Documentary requires extended description but none is available.",
      `<video autoplay loop muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"></video>`
    ),
  ]),
  b("1.2.8", "Media Alternative (Prerecorded)", "AAA", "Perceivable", [
    issue(
      "Full text alternative for video is missing.",
      `<video controls muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"></video>`
    ),
    issue(
      "Only a short summary is provided instead of full text alternative.",
      `<div class="status-banner">Summary: Highlights from the keynote.</div><video controls muted src="https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"></video>`
    ),
  ]),
  b("1.2.9", "Audio-only (Live)", "AAA", "Perceivable", [
    issue(
      "Live audio stream has no text alternative.",
      `<audio controls muted aria-label="Live audio stream (no text alternative)" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"></audio>`
    ),
    issue(
      "Live conference call lacks real-time text updates.",
      `<audio controls muted aria-label="Live call audio (no text updates)" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"></audio>`
    ),
  ]),
  b("1.3.6", "Identify Purpose", "AAA", "Perceivable", [
    issue(
      "Input purpose is not programmatically identified.",
      `<div><input placeholder="1234"><input placeholder="09/27"></div>`
    ),
    issue(
      "Icon-only actions have no programmatic purpose.",
      `<button><img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=60&q=80"></button>`
    ),
  ]),
  b("1.4.6", "Contrast (Enhanced)", "AAA", "Perceivable", [
    issue(
      "Text contrast falls far below enhanced requirements.",
      `<div class="low-contrast">Barely visible text on dark background.</div>`
    ),
    issue(
      "Secondary labels are too faint for enhanced contrast.",
      `<div style="color:#616779;">Muted label with insufficient contrast.</div>`
    ),
  ]),
  b("1.4.7", "Low or No Background Audio", "AAA", "Perceivable", [
    issue(
      "Speech recording mixes loud background music with the voice and provides no low-background alternative.",
      `<audio controls muted aria-label="Interview with loud background music and no speech-only alternative" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"></audio>`
    ),
    issue(
      "Podcast narration competes with continuous sound effects and provides no control to remove the background audio.",
      `<audio controls muted aria-label="Podcast with competing background audio and no isolation control" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"></audio>`
    ),
  ]),
  b("1.4.8", "Visual Presentation", "AAA", "Perceivable", [
    issue(
      "User cannot adjust line length, spacing, or alignment.",
      `<div class="visual-presentation">Justified text in a narrow column with tight spacing and no way to change it.</div><fieldset disabled style="margin-top:8px;"><legend>Text settings</legend><label><input type="checkbox"> Allow alignment changes</label></fieldset>`
    ),
    issue(
      "Text is forced into a narrow column with no spacing controls.",
      `<div class="visual-presentation">Narrow column with fixed spacing and no controls.</div><fieldset disabled style="margin-top:8px;"><legend>Spacing</legend><label><input type="checkbox"> Increase line height</label></fieldset>`
    ),
  ]),
  b("1.4.9", "Images of Text (No Exception)", "AAA", "Perceivable", [
    issue(
      "Text is baked into imagery even when avoidable.",
      `<img src="image-text-offer.svg" alt="Limited offer. Launch week only.">`
    ),
    issue(
      "Call-to-action copy is embedded in a banner image.",
      `<img src="image-text-promo.svg" alt="Subscribe now. No text alternative.">`
    ),
  ]),

  // Operable AAA
  b("2.1.3", "Keyboard (No Exception)", "AAA", "Operable", [
    issue(
      "Map can only be panned with a mouse drag.",
      `<div data-mouse-only class="status-banner">Drag-only map with no keyboard alternative.</div>`
    ),
    issue(
      "Signature pad requires a mouse or touch with no keyboard input.",
      `<div data-mouse-only class="status-banner">Sign with your finger or mouse only.</div>`
    ),
  ]),
  b("2.2.3", "No Timing", "AAA", "Operable", [
    issue(
      "Timed quiz cannot be turned off.",
      `<div data-quiz-timer data-start="5" class="status-banner">Timed quiz: answer within 5 seconds.</div>`
    ),
    issue(
      "Timed kiosk session forces logout with no override.",
      `<div data-kiosk-timer data-start="6" class="status-banner">Kiosk session ends in 6 seconds.</div>`
    ),
  ]),
  b("2.2.4", "Interruptions", "AAA", "Operable", [
    issue(
      "System interrupts users without deferring or canceling.",
      `<div data-interrupt class="status-banner">System alert will appear automatically.</div>`
    ),
    issue(
      "Chat popups appear without a way to postpone them.",
      `<div class="status-banner">Chat widget interrupts every 10 seconds.</div>`
    ),
  ]),
  b("2.2.5", "Re-authenticating", "AAA", "Operable", [
    issue(
      "Re-authentication loses user data and progress.",
      `<form data-clear-on-timeout><input placeholder="Draft title"><textarea placeholder="Draft notes"></textarea></form>`
    ),
    issue(
      "Re-login clears the shopping cart with no recovery.",
      `<div data-clear-cart class="status-banner">Cart: 3 items</div>`
    ),
  ]),
  b("2.2.6", "Timeouts", "AAA", "Operable", [
    issue(
      "Users are logged out after inactivity without warning.",
      `<div data-timeout-logout class="status-banner">Session active.</div>`
    ),
    issue(
      "Payment session expires without notice.",
      `<div data-timeout-payment class="status-banner">Payment session active.</div>`
    ),
  ]),
  b("2.3.2", "Three Flashes", "AAA", "Operable", [
    issue(
      "Rapid flashing exceeds AAA thresholds.",
      `<div class="flash-intense"></div>`
    ),
    issue(
      "Animated alert strobes too rapidly for safety.",
      `<div class="flash-intense"></div>`
    ),
  ]),
  b("2.3.3", "Animation from Interactions", "AAA", "Operable", [
    issue(
      "Motion starts on hover with no reduced-motion option.",
      `<div class="motion-block">Hover to trigger motion.</div>`
    ),
    issue(
      "Interaction-triggered animation cannot be disabled.",
      `<div class="motion-block">Hover to animate cards.</div>`
    ),
  ]),
  b("2.4.8", "Location", "AAA", "Operable", [
    issue(
      "Users cannot locate themselves within the site hierarchy.",
      `<div><div class="status-banner">Current page: Reports (not indicated below).</div><nav aria-label="Site"><a href="#">Home</a> <a href="#">Reports</a> <a href="#">Settings</a></nav></div>`
    ),
    issue(
      "Navigation does not indicate the current section.",
      `<nav aria-label="Primary"><a href="#">Overview</a> <a href="#">Invoices</a> <a href="#">Team</a></nav>`
    ),
  ]),
  b("2.4.9", "Link Purpose (Link Only)", "AAA", "Operable", [
    issue(
      "Multiple links with identical text provide no context.",
      `<div><a href="#">Learn more</a> · <a href="#">Learn more</a> · <a href="#">Learn more</a></div>`
    ),
    issue(
      "Standalone links are ambiguous without surrounding text.",
      `<div><a href="#">Details</a> <a href="#">Details</a></div>`
    ),
  ]),
  b("2.4.10", "Section Headings", "AAA", "Operable", [
    issue(
      "Large content blocks lack section headings.",
      `<div><p>This is a long uninterrupted block of content with multiple topics mixed together. There are no headings to help users scan or navigate the sections.</p><p>The second paragraph continues without any structural heading to separate ideas.</p></div>`
    ),
    issue(
      "Form sections are not grouped with headings.",
      `<form><div>Billing name <input placeholder="Name"></div><div>Shipping address <input placeholder="Address"></div></form>`
    ),
  ]),
  b("2.4.12", "Focus Not Obscured (Enhanced)", "AAA", "Operable", [
    issue(
      "Fixed overlay hides focused items entirely.",
      `<div class="obscured-wrap enhanced"><div class="obscured-header">Sticky overlay</div><div class="obscured-body"><button>Focus me</button><button>Focus me</button><button>Focus me</button></div></div>`
    ),
    issue(
      "Full-screen banner covers the focused element.",
      `<div class="obscured-wrap enhanced"><div class="obscured-header">Banner overlay</div><div class="obscured-body"><button>Continue</button><button>Cancel</button></div></div>`
    ),
  ]),
  b("2.4.13", "Focus Appearance", "AAA", "Operable", [
    issue(
      "Focus indicator is too faint and thin to see.",
      `<button class="focus-appearance">Barely visible focus</button>`
    ),
    issue(
      "Focus outline blends into the background color.",
      `<button class="focus-appearance">Low contrast focus ring</button>`
    ),
  ]),
  b("2.5.5", "Target Size (Enhanced)", "AAA", "Operable", [
    issue(
      "Targets are far smaller than enhanced minimums.",
      `<span class="tiny-target"></span>`
    ),
    issue(
      "Icon-only buttons are too small for precise input.",
      `<button style="width:18px;height:18px;">?</button>`
    ),
  ]),
  b("2.5.6", "Concurrent Input Mechanisms", "AAA", "Operable", [
    issue(
      "Interaction works only with a mouse, not with touch or keyboard.",
      `<div data-mouse-only class="status-banner">Mouse-only drag surface.</div>`
    ),
    issue(
      "Touch-only swipe actions cannot be performed by keyboard.",
      `<div data-swipe-only class="status-banner">Swipe right to accept. No keyboard control.</div>`
    ),
  ]),

  // Understandable AAA
  b("3.1.3", "Unusual Words", "AAA", "Understandable", [
    issue(
      "Jargon is used with no definitions.",
      `<div>Deploy the monolith after the canary bake-off to reduce MTTR.</div>`
    ),
    issue(
      "Technical slang appears without explanation.",
      `<div>Spin up a new shard and repoint the ingress.</div>`
    ),
  ]),
  b("3.1.4", "Abbreviations", "AAA", "Understandable", [
    issue(
      "Abbreviations appear without expansions.",
      `<div>ETA is tied to SLA and KPI updates.</div>`
    ),
    issue(
      "Acronyms are used without definition.",
      `<div>Review the SOC2 report and update the OKR.</div>`
    ),
  ]),
  b("3.1.5", "Reading Level", "AAA", "Understandable", [
    issue(
      "Content is overly complex with no simpler alternative.",
      `<div>Herein the aforementioned stipulations require comprehensive perusal without abridgment.</div>`
    ),
    issue(
      "Legal language is presented with no plain-language summary.",
      `<div>Pursuant to the foregoing, indemnification shall be construed per the instrument.</div>`
    ),
  ]),
  b("3.1.6", "Pronunciation", "AAA", "Understandable", [
    issue(
      "Meaning depends on pronunciation that is not indicated.",
      `<div>The bass was hard to hear.</div>`
    ),
    issue(
      "Ambiguous pronunciation changes meaning.",
      `<div>He will lead the team.</div>`
    ),
  ]),
  b("3.2.5", "Change on Request", "AAA", "Understandable", [
    issue(
      "Changing a setting triggers unexpected navigation.",
      `<select data-change-request><option>Choose report</option><option>Quarterly</option><option>Annual</option></select>`
    ),
    issue(
      "Toggling a setting immediately changes context.",
      `<label><input type="checkbox" data-change-request> Apply changes instantly</label>`
    ),
  ]),
  b("3.3.5", "Help", "AAA", "Understandable", [
    issue(
      "Complex form has no help or instructions.",
      `<div><input placeholder="Tax ID"><input placeholder="Business type"></div>`
    ),
    issue(
      "No inline help is provided for critical fields.",
      `<div><input placeholder="Legal entity ID"></div>`
    ),
  ]),
  b("3.3.6", "Error Prevention (All)", "AAA", "Understandable", [
    issue(
      "No review step before final submission.",
      `<button onclick="alert('Submitted without review.')">Submit final order</button>`
    ),
    issue(
      "Irreversible action has no confirmation or undo.",
      `<button onclick="alert('Action completed with no undo.')">Finalize contract</button>`
    ),
  ]),
  b("3.3.9", "Accessible Authentication (Enhanced)", "AAA", "Understandable", [
    issue(
      "Authentication relies on a cognitive puzzle with no alternatives.",
      `<div class="status-banner">Solve the puzzle to proceed.</div>`
    ),
    issue(
      "Logic riddle is required to log in.",
      `<div class="status-banner">Answer the riddle to continue.</div>`
    ),
  ]),
];

window.BUGS = BUGS;
