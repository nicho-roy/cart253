class LizardBreedState extends LizardBaseState {
    constructor() {
        super();
        this.name = "breeding"
        this.breedTime = random(100,150);
        this.breedTimer = 0;
    }

    /**
     * to be called on the first frame of entering a state
     */
    enterState(lizard) {
        lizard.isSprinting = false;
    }

    /**
     * to be called every frame of a state
     * checks the validitiy of the breeding target and of the current lizard, 
     * if fails, the reverts to wander state
     * if succeeds, then shimmies towards the partner and runs the mating check
     */
    updateState(lizard) {
        if (!lizard.breedTarget || !lizard.breedTarget.alive || !(lizard.meetsBreedCondition()) || !(lizard.breedTarget.meetsBreedCondition())) {
            lizard.breedTarget = null;
            lizard.switchState(lizard.wanderState);
            return;
        }
        const shimmy = Util.getRandomVectorOfMag(200);
        lizard.targetVector = p5.Vector.add(lizard.breedTarget.pos, shimmy);
        this.checkBreedTarget(lizard);
    }

    /**
     * Checks if the target is in range,
     * checks if partner is ready to mate, else the timer increments
     * @param {*} lizard 
     * @returns 
     */
    checkBreedTarget(lizard) {
        const partner = lizard.breedTarget;
        const toTarget = p5.Vector.sub(partner.pos, lizard.pos);
        const distToTarget = toTarget.mag();
        if (distToTarget > lizard.eatRange) return
        
        this.breedTimer++;
        
        const partnerState = partner.currentState;;
        if (this.isReadyToBreed() && partnerState instanceof LizardBreedState && partnerState.isReadyToBreed()) {
            //initiate reproduction, the first to reach this point will initiate for the both of them
            this.initiateReproduction(lizard);
            partnerState.initiateReproduction(partner);
        }
    }

    /**
     * checks if breed time is over
     * @returns boolean
     */
    isReadyToBreed() {
        return this.breedTimer >= this.breedTime;
    }

    /**
     * initiates the reproduction for both partners (see breed() in Lizard class)
     * @param {*} lizard 
     * @returns 
     */
    initiateReproduction(lizard) {
        lizard.breed();
        // lizard.breedTarget = null;
        this.breedTimer = 0;
        lizard.switchState(lizard.wanderState);
        return;
    }

}