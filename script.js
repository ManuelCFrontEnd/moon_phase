class Moon {
    constructor() {
        this.synodicMonth = 29.53058867; // Length of a lunar month in days
        this.referenceDate = new Date('2000-01-06T18:14:00'); // Known New Moon
    }

    getPhase(date) {
        // Calculate days since reference new moon
        const diffTime = date.getTime() - this.referenceDate.getTime();
        const diffDays = diffTime / (1000 * 60 * 60 * 24);
        
        // Calculate current cycle position (0 to 1)
        let cycle = (diffDays % this.synodicMonth) / this.synodicMonth;
        
        if (cycle < 0) cycle += 1;
        
        const age = cycle * this.synodicMonth;
        
        // Calculate illumination (0 to 100%)
        // 0.5 is full moon (100%), 0 and 1 are new moon (0%)
        // Cosine curve: -cos(cycle * 2pi) mapped to 0-1
        const illumination = (1 - Math.cos(cycle * 2 * Math.PI)) / 2 * 100;

        // Determine phase name
        let phaseName = '';
        if (age < 1) phaseName = 'New Moon';
        else if (age < 7.4) phaseName = 'Waxing Crescent';
        else if (age < 8.4) phaseName = 'First Quarter';
        else if (age < 14) phaseName = 'Waxing Gibbous';
        else if (age < 15.8) phaseName = 'Full Moon';
        else if (age < 22.1) phaseName = 'Waning Gibbous';
        else if (age < 23.1) phaseName = 'Last Quarter';
        else if (age < 28.5) phaseName = 'Waning Crescent';
        else phaseName = 'New Moon';

        // Approximate distance (simple sinusoidal model for demo purposes, real calc is complex)
        // Perigee ~363,300km, Apogee ~405,500km
        const distanceCycle = (diffDays % 27.55455) / 27.55455; // Anomalistic month
        const distance = 384400 + 21000 * Math.cos(distanceCycle * 2 * Math.PI);

        // Next Full Moon
        const daysToFull = (0.5 - cycle + 1) % 1 * this.synodicMonth;
        const nextFullDate = new Date(date.getTime() + daysToFull * 24 * 60 * 60 * 1000);

        return {
            cycle: cycle, // 0 to 1
            age: age.toFixed(1),
            illumination: illumination.toFixed(1),
            name: phaseName,
            distance: Math.round(distance),
            nextFull: nextFullDate.toLocaleDateString()
        };
    }
}

const moon = new Moon();
const datePicker = document.getElementById('date-picker');
const todayBtn = document.getElementById('today-btn');

// UI Elements
const phaseNameEl = document.getElementById('phase-name');
const illuminationEl = document.getElementById('illumination');
const ageEl = document.getElementById('moon-age');
const distanceEl = document.getElementById('distance');
const nextFullEl = document.getElementById('next-full');
const shadowEl = document.querySelector('.shadow');

function updateUI(date) {
    const data = moon.getPhase(date);

    // Update Text
    phaseNameEl.textContent = data.name;
    illuminationEl.textContent = `${data.illumination}%`;
    ageEl.textContent = `${data.age} days`;
    distanceEl.textContent = `${data.distance.toLocaleString()} km`;
    nextFullEl.textContent = data.nextFull;

    // Update Visuals
    renderMoonShadow(data.cycle);
}

function renderMoonShadow(cycle) {
    // Cycle goes 0 (New) -> 0.5 (Full) -> 1 (New)
    
    // We can use a gradient or box-shadow trick. 
    // For a realistic look, we need to simulate the terminator line.
    // A simple way is using a linear-gradient on the shadow element 
    // combined with mix-blend-mode: multiply (which we set in CSS).
    
    // However, a more accurate 2D projection of a sphere phase involves elliptical curves.
    // Let's try a CSS trick using inset box-shadow or background gradients.
    
    // Better approach for "High Quality" without WebGL:
    // Use the 'shadow' div to cover the dark part.
    
    // 0.0 - 0.5: Waxing (Shadow moves right to left? No, light comes from right usually in standard view? 
    // Actually, Waxing Crescent: Light on right. Shadow on left.
    // Wait, standard representation:
    // New: All dark.
    // Waxing: Light grows from right side.
    // Full: All light.
    // Waning: Shadow grows from right side.
    
    // Let's assume standard view (Northern Hemisphere).
    
    // We can use a conic-gradient or just simple logic with two halves.
    // But to get the curve, we need `border-radius`.
    
    // Let's use the standard "Moon Phase CSS" technique:
    // We have a base circle (the moon texture).
    // We overlay a shadow.
    
    // Actually, a very robust way is to use `background-image` with radial gradients, but that's hard to animate smoothly.
    // Let's use the "hemisphere" method.
    
    // Reset styles
    shadowEl.style.background = 'transparent';
    shadowEl.style.boxShadow = 'none';
    shadowEl.style.borderRadius = '50%';
    
    // Calculate angle for a simple directional light? No, we need the phase shape.
    
    // Let's use a simpler visual approximation that looks good:
    // We manipulate the 'shadow' element to be a semi-transparent black overlay.
    // But for the crescent shape, we need a mask.
    
    // Alternative: Use 2 halves.
    // Let's try a clever CSS gradient approach.
    
    const percent = cycle * 100;
    let shadowStyle = '';
    
    // This is a simplified visualizer. For "High Quality" perfectly accurate shapes, 
    // we'd need an SVG mask or Canvas. 
    // Let's try to approximate with a linear gradient which is "good enough" for a flat app,
    // or use the 'inset' box shadow for a soft look.
    
    // Let's use a dynamic conic gradient for the shadow position?
    // No, the terminator is an arc.
    
    // Let's use the standard algorithm for CSS moon phases:
    // We need another element for the "light" or "shadow".
    // Since we have a texture, we want to darken the part that is not lit.
    
    // Let's use a `mask-image` if supported, or just `background`.
    // Actually, let's use a simpler approach: 
    // We can simulate the phase by overlaying a black circle that moves? No.
    
    // Let's go with a known CSS trick for phases using `mix-blend-mode: multiply` on the shadow.
    // We will draw the shadow using a gradient.
    
    // 0 (New) -> Shadow is full black.
    // 0.25 (First Q) -> Shadow is left half.
    // 0.5 (Full) -> Shadow is gone.
    // 0.75 (Last Q) -> Shadow is right half.
    
    // We can construct this with a linear gradient and a radial gradient?
    // Actually, we can use `backdrop-filter` or just opacity.
    
    // Let's try this:
    // We calculate the position of the terminator.
    // We can use a radial gradient that shifts?
    
    // Let's stick to a simple but effective visual:
    // We will use `box-shadow: inset` to create the crescent.
    // This is the easiest way to make it look "3D" and smooth.
    
    // 0 -> 0.5 (Waxing)
    // Light is growing from the right. Shadow is on the left.
    // We can use an inset shadow on the LEFT.
    
    // 0.5 -> 1.0 (Waning)
    // Light is shrinking to the left. Shadow is on the right.
    // We can use an inset shadow on the RIGHT.
    
    // The "size" of the shadow depends on the phase.
    // At 0 (New), shadow covers everything (inset 300px).
    // At 0.5 (Full), shadow is 0.
    
    // This is an approximation but looks very smooth and "glassy".
    
    const size = 300; // Moon size in px
    const maxShadow = size * 1.5; // Enough to cover
    
    // Calculate intensity based on cycle
    // New Moon (0): Full shadow
    // Full Moon (0.5): No shadow
    
    let xOffset = 0;
    let blur = 20;
    let color = 'rgba(0,0,0,0.9)';
    
    // We need to simulate the curve. A simple inset shadow is always circular/crescent.
    // It doesn't do Gibbous shapes well (convex).
    // Gibbous means the shadow is bulging OUTWARDS? No, the light is bulging.
    
    // Okay, for a TRULY high quality look, I will use a CSS trick involving 2 halves.
    // But since I only have one 'shadow' div, let's try to be smart.
    
    // Let's use the `mask` property with a generated SVG data URI? Too complex.
    
    // Let's go with the `inset box-shadow` for the "dark side".
    // It works perfectly for Crescents.
    // For Gibbous, we need the shadow to be "convex". Inset shadow is always concave.
    
    // WAIT! We can just use the `mix-blend-mode: multiply` black circle and move it?
    // No, that's an eclipse.
    
    // Let's use the "Sphere" shading trick.
    // Actually, simply adjusting the `opacity` of a full black overlay is boring.
    
    // Let's try a sophisticated gradient.
    // We can set the background of the .shadow element to a gradient.
    
    // Waxing (0 to 0.5):
    // Light comes from right.
    // Shadow is on the left.
    // Gradient from Black (left) to Transparent (right).
    // Position of the stop moves.
    
    // Waning (0.5 to 1):
    // Light on left.
    // Shadow on right.
    // Gradient from Transparent (left) to Black (right).
    
    // This gives a "fuzzy" terminator which is realistic enough for a visualizer.
    
    let gradient = '';
    
    if (cycle <= 0.5) {
        // Waxing
        // 0.0: Black 100% -> Transp 100% (Full Black)
        // 0.25: Black 50% -> Transp 50%
        // 0.5: Black 0% -> Transp 0% (Full Light)
        
        // We need to map cycle 0->0.5 to Percentage 100%->0%
        // Actually, for a sharp terminator, we want a hard stop or small blur.
        // Let's use a small blur for realism.
        
        const percentage = (1 - (cycle * 2)) * 100;
        gradient = `linear-gradient(to right, rgba(0,0,0,0.95) ${percentage - 10}%, transparent ${percentage + 10}%)`;
    } else {
        // Waning
        // 0.5: Transp 0% -> Black 0% (Full Light)
        // 0.75: Transp 50% -> Black 50%
        // 1.0: Transp 100% -> Black 100% (Full Black)
        
        // Map cycle 0.5->1.0 to Percentage 0%->100%
        const percentage = ((cycle - 0.5) * 2) * 100;
        gradient = `linear-gradient(to right, transparent ${100 - percentage - 10}%, rgba(0,0,0,0.95) ${100 - percentage + 10}%)`;
    }
    
    shadowEl.style.background = gradient;
}

// Init
const today = new Date();
datePicker.valueAsDate = today;
updateUI(today);

// Events
datePicker.addEventListener('change', (e) => {
    if(e.target.value) {
        updateUI(new Date(e.target.value));
    }
});

todayBtn.addEventListener('click', () => {
    const now = new Date();
    datePicker.valueAsDate = now;
    updateUI(now);
});
