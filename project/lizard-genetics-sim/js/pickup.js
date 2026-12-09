let heldLizard = null;
const PICKUP_RADIUS = 100;

function mousePressed(event) {
    //ignore clicks on gui
    if (event.target.tagName !== 'CANVAS') return;
    drawMouseRadius();

    heldLizard = getBestTarget();
    
    if (!heldLizard) return;
    console.log(heldLizard);
    heldLizard.held = true; //mouse move logic handled in lizard act
}


/**
 * returns closest lizard in PICKUP_RADIUS
 * @returns 
 */
function getBestTarget() {
    let closest = { obj: null, dist: 99999 };
    for (const e of objArr) {
        if (!(e instanceof Lizard)) continue;

        //sets closest as current target if it tghe closest
        const distanceToCurrent = dist(mouseX, mouseY, e.pos.x, e.pos.y);
        if (distanceToCurrent > PICKUP_RADIUS) continue;
        if (distanceToCurrent < closest.dist) {
            closest = { obj: e, dist: distanceToCurrent };
        }
    }

    if (closest.obj) {
        return closest.obj
    }
}

function mouseReleased() {
    if (!heldLizard) return;
    heldLizard.held = false;
    if (heldLizard.alive) heldLizard.switchState(heldLizard.wanderState);
    heldLizard = null;
}

function drawMouseRadius() {
    push();
    noStroke();
    fill(255,0,0,60);
    ellipse(mouseX, mouseY, PICKUP_RADIUS, PICKUP_RADIUS);
    pop();
}