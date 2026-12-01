// Reference: https://www.youtube.com/watch?v=ow_Lum-Agbs&t=88s

// FAMILIAR CLASS
// Controls the behaviour of the garden familiars.
// Each familiar can have a different role, such as planting, watering, or wandering.

class Familiar {

    // CONSTRUCTOR
    // scene = the Phaser scene where the familiar appears.
    // x, y = the familiar's starting position.
    // type = determines the familiar's behaviour.
    // number = identifies which familiar sprite images to use.
    constructor(scene, x, y, type, number) {

        // Store the scene, behaviour type, and sprite number.
        this.scene = scene;
        this.type = type;
        this.number = number;

        // Create the familiars array if it does not exist yet.
        // This array keeps track of all active familiars in the garden.
        if (!this.scene.familiars) {
            this.scene.familiars = [];
        }

        // Add this familiar to the scene's familiars array.
        this.scene.familiars.push(this);

        // Create a sprite using the familiar's starting texture.
        // The texture name is built using the familiar's number.
        this.image = scene.add.sprite(x, y, this.number + "_Lsit");

        // Set the sprite's display size, depth, and interactivity.
        this.image.setDisplaySize(50, 50);
        this.image.setDepth(10);
        this.image.setInteractive();


        // MOVEMENT SETTINGS

        // Set the familiar's initial facing direction to the left.
        this.facing = "L";

        // Set the familiar's movement speed.
        this.speed = 60;

        // Store the familiar's current destination.
        this.targetX = x;
        this.targetY = y;

        // Store the familiar's current task.
        // This will contain information about the crop and plot it is assigned to.
        this.task = null;

        // Set the starting affection level.
        this.affection = 10;


        // PLAYER INTERACTION
        // Increase affection by 1 whenever the player clicks the familiar.
        this.image.on("pointerdown", () => {

            // Only increase affection if it is below the maximum value of 10.
            if (this.affection < 10)
            {
                this.increase(1);

                // Play a happy sound when affection increases.
                this.happyAudio = this.scene.sound.add('happy');
                this.happyAudio.play();

                // Remove the affection tutorial when the player pets the familiar.
                if (scene.tutorial4) {
                    scene.tutorial4.destroy();
                }

                if (scene.tutorialText5) {
                    scene.tutorialText5.destroy();
                }
            }

            // Display the familiar's current affection level in the console.
            console.log(this.type, "affection:", this.affection);
        });


        // AFFECTION TIMER
        // Each familiar has its own timer.
        // When the timer reaches 30 seconds, its affection decreases by 1.
        // The timer repeats until the familiar leaves the garden.
        this.timer = this.scene.time.addEvent({
            delay: 30000,
            callback: () => {

                // Call the lose() function when the timer reaches its delay.
                this.lose(1);

                console.log("Losing affection:", this.type, this.affection);
            },
            loop: true
        });


        // START FAMILIAR BEHAVIOUR
        // Each familiar has a different role:
        // - Planter: searches for seeds and plants them.
        // - Waterer: searches for growing crops and waters them.
        // - Wanderer: moves around the garden without completing tasks.
        if (this.type === "planter") {
            this.destination();
        }
        else if (this.type === "waterer") {
            this.wateringCrop();
        }
        else {
            this.wanderer();
        }
    }


    // AFFECTION

    // INCREASE AFFECTION
    // Increase affection by the given amount.
    // Math.min() prevents affection from going above 10.
    increase(amount) {
        this.affection = Math.min(10, this.affection + amount);
    }

    // DECREASE AFFECTION
    // Decrease affection by the given amount.
    // If affection reaches 0, the familiar leaves the garden.
    lose(amount) {

        // Check whether the familiar has enough affection to lose the requested amount.
        if (this.affection >= amount) {
            this.affection -= amount;

            // Make the familiar leave when affection reaches 0.
            if (this.affection === 0) {
                this.leave();
            }

            // Play a sad sound when the familiar's affection reaches the specified level.
            if ([9, 4, 3, 2, 1].includes(this.affection))
            {
                this.sadAudio = this.scene.sound.add('sad');
                this.sadAudio.play();
                this.sadAudio.setVolume(3);
            }

            // TUTORIAL
            // Shows the tutorial only the first time affection decreases.
            if (!this.scene.affectionTutorial)
            {
                // Mark the tutorial as shown so it does not appear again.
                this.scene.affectionTutorial = true;

                // Create the tutorial background.
                this.scene.tutorial4 = this.scene.add.image(480, 400, "Tutorial");
                this.scene.tutorial4.setDisplaySize(300, 120);
                this.scene.tutorial4.setDepth(200);

                // Display instructions reminding the player to pet their familiars.
                this.scene.tutorialText5 = this.scene.add.text(480, 400,
                    "Don't forget to pet your familiars to keep their affection up!",
                    {
                        fontSize: "20px",
                        fontFamily: "Silkscreen",
                        color: "#1A1E29",
                        align: "justify",
                        wordWrap: { width: 240 }
                    }
                ).setDepth(201).setOrigin(.5);
            }

            return true;
        }

        // Return false if the familiar does not have enough affection to lose the requested amount.
        return false;
    }

    // REMOVE FAMILIAR
    // Remove the familiar from the garden when its affection reaches 0.
    leave() {

        // Stop the affection timer so it no longer runs.
        this.timer.remove();

        // Destroy the familiar's sprite.
        this.image.destroy();

        // Remove this familiar from the scene's familiars array.
        // filter() keeps every familiar except the one leaving.
        this.scene.familiars = this.scene.familiars.filter(
            familiar => familiar !== this
        );
    }


    // MOVEMENT

    // PLANTER DESTINATION
    // Find an available seed and an unoccupied plot for the planter familiar.
    destination() {

        // Stop if this familiar is not a planter or its sprite is no longer active.
        if (this.type !== "planter" || !this.image.active) {
            return;
        }

        // Array.find() searches through the crops array and returns
        // the first crop that matches all the conditions.
        // Find a seed that:
        // - Still exists.
        // - Has not been planted.
        // - Is not already being carried.
        // - Has not been harvested.
        const crop = this.scene.crops.find(crop =>
            crop.active &&
            !crop.isPlanted &&
            !crop.isBeingCarried &&
            !crop.isHarvested
        );

        // Searches through the plots array and returns the first
        // plot that is not occupied by another crop.
        const plot = this.scene.plots.find(plot => !plot.occupied);

        // Continue only if both a seed and an available plot are found.
        if (crop && plot) {

            // Mark the seed as being carried so another familiar cannot select it.
            crop.isBeingCarried = true;

            // Store the familiar's current task.
            // The phase tracks whether it is collecting the seed or carrying it to the plot.
            this.task = {
                crop: crop,
                plot: plot,
                phase: "crop"
            };

            // Set the seed's position as the familiar's destination.
            this.targetX = crop.x;
            this.targetY = crop.y;
        }
        else {
            // If no seed or plot is available, wander around the garden instead.
            this.task = null;
            this.wanderer();
        }
    }


    // WATERING DESTINATION
    // Find a planted crop that needs watering.
    wateringCrop() {

        // Stop if this familiar is not a waterer or its sprite is no longer active.
        if (this.type !== "waterer" || !this.image.active) {
            return;
        }

        // Array.find() searches for the first crop that matches all the conditions.
        // Find a crop that:
        // - Still exists.
        // - Has been planted.
        // - Is not being carried.
        // - Has not been harvested.
        // - Is not already assigned to another waterer.
        const crop = this.scene.crops.find(crop =>
            crop.active &&
            crop.isPlanted &&
            !crop.isBeingCarried &&
            !crop.isHarvested &&
            !crop.isBeingWatered
        );

        if (crop) {

            // Store the watering task.
            this.task = {
                crop: crop,
                phase: "watering"
            };

            // Reserve the crop so another waterer does not select it.
            crop.isBeingWatered = true;

            // Set the crop's position as the familiar's destination.
            this.targetX = crop.x;
            this.targetY = crop.y;
        }
        else {
            // Wander around when there are no crops available to water.
            this.task = null;
            this.wanderer();
        }
    }


    // WANDERING BEHAVIOUR
    // Move to a random location when the familiar has no task.
    wanderer() {

        // Stop if the familiar's sprite is no longer active.
        if (!this.image.active) {
            return;
        }

        // Clear the current task.
        this.task = null;

        // Choose a random destination within the garden area.
        this.targetX = Phaser.Math.Between(50, 910);
        this.targetY = Phaser.Math.Between(50, 350);

        // delayedCall() waits before running the callback function.
        // This gives the familiar a short break before choosing
        // another random destination or returning to its assigned task.
        this.scene.time.delayedCall(
            Phaser.Math.Between(3000, 5000),
            () => {

                // Stop if the familiar has been removed during the delay.
                if (!this.image.active) {
                    return;
                }

                // Return to the familiar's normal behaviour based on its type.
                if (this.type === "planter") {
                    this.destination();
                }
                else if (this.type === "waterer") {
                    this.wateringCrop();
                }
                else {
                    this.wanderer();
                }
            }
        );
    }


    // UPDATE MOVEMENT AND TASKS
    // Called repeatedly by the Phaser scene to update the familiar.
    // delta represents the time since the previous update.
    update(time, delta) {

        // Stop updating if the familiar has been removed.
        if (!this.image.active) {
            return;
        }

        // Calculate the horizontal and vertical distance to the destination.
        const dx = this.targetX - this.image.x;
        const dy = this.targetY - this.image.y;

        // Calculate the total straight-line distance using the Pythagorean theorem.
        const distance = Math.sqrt(dx * dx + dy * dy);


        // MOVEMENT
        // Move the familiar if it is more than 3 pixels away from its destination.
        if (distance > 3) {

            // Update the direction the familiar is facing.
            if (dx < 0) {
                this.facing = "L";
            }
            else if (dx > 0) {
                this.facing = "R";
            }

            // Change to the moving sprite texture.
            // The texture name uses the familiar number and facing direction.
            this.image.setTexture(this.number + "_" + this.facing + "move");

            // Adjust movement speed based on affection.
            // At 10 affection, the familiar moves at its normal speed.
            // Lower affection means the familiar moves more slowly.
            const currentSpeed = this.speed * (this.affection / 10);

            // Calculate how far the familiar can move during this update.
            // Dividing delta by 1000 converts milliseconds into seconds.
            const step = currentSpeed * (delta / 1000);

            // If the familiar can reach its destination in one step, place it directly there.
            if (step >= distance) {
                this.image.setPosition(this.targetX, this.targetY);
            }
            else {
                // Otherwise, move the familiar towards its destination.
                // dx / distance and dy / distance determine the movement direction.
                this.image.x += (dx / distance) * step;
                this.image.y += (dy / distance) * step;
            }
        }
        else {
            // Change to the sitting sprite when the familiar reaches its destination.
            this.image.setTexture(this.number + "_" + this.facing + "sit");
        }


        // WATERING FAMILIARS

        // Only run this section for waterer familiars.
        if (this.type === "waterer") {

            // Stop if the familiar does not currently have a watering task.
            if (!this.task) {
                return;
            }

            // Get the crop assigned to this familiar.
            const crop = this.task.crop;

            // Check whether the assigned crop is still available.
            if (!crop || !crop.active || !crop.isPlanted || crop.isHarvested) {

                // Release the crop if it still exists.
                if (crop && crop.active) {
                    crop.isBeingWatered = false;
                }

                // Clear the old task and search for another crop.
                this.task = null;
                this.wateringCrop();
                return;
            }

            // Calculate the distance between the familiar and its assigned crop.
            const cropDistance = Phaser.Math.Distance.Between(
                this.image.x,
                this.image.y,
                crop.x,
                crop.y
            );

            // The familiar must be within 30 pixels of the crop
            // before it can interact with it.
            if (cropDistance <= 30) {

                // If the crop is fully grown, harvest it instead of watering it.
                if (crop.isFullyGrown) {
                    crop.harvestCrop();
                    console.log("Waterer harvested a crop!");
                }
                else {
                    // Try to water the crop.
                    const watered = crop.waterCrop();

                    if (watered) {
                        console.log("Waterer watered a crop!");

                        // Play a watering sound when the familiar waters a crop.
                        this.water = this.scene.sound.add('drip');
                        this.water.play();
                    }
                    else {
                        // Release the crop if it cannot be watered.
                        crop.isBeingWatered = false;
                        this.task = null;

                        // Wait briefly before looking for another crop.
                        this.scene.time.delayedCall(500, () => {
                            if (this.image.active) {
                                this.wateringCrop();
                            }
                        });

                        return;
                    }
                }

                // Release the crop after completing the task.
                crop.isBeingWatered = false;
                this.task = null;

                // Wait before searching for another crop.
                this.scene.time.delayedCall(2200, () => {
                    if (this.image.active) {
                        this.wateringCrop();
                    }
                });
            }

            // Stop here so the planter behaviour below does not run for a waterer.
            return;
        }


        // PLANTING FAMILIARS

        // Only planter familiars with an active task can continue.
        if (this.type !== "planter" || !this.task) {
            return;
        }

        // The planter has two task phases:
        // 1. "crop": Move towards the selected seed.
        // 2. "plot": Carry the seed towards the selected garden plot.
        // Check whether the familiar has reached its assigned seed.
        if (this.task.phase === "crop" && distance <= 3) {

            // Change the task phase to indicate that the familiar is carrying the seed.
            this.task.phase = "plot";

            // Change the destination to the assigned plot.
            this.targetX = this.task.plot.x;
            this.targetY = this.task.plot.y;
        }

        // CARRY SEED TO PLOT
        if (this.task.phase === "plot") {

            // Updates the seed's position while the familiar carries it.
            // This makes the seed appear to follow the familiar.
            this.task.crop.setPosition(this.image.x + 25, this.image.y);

            // Calculate the distance between the familiar and its assigned plot.
            const plotDistance = Phaser.Math.Distance.Between(
                this.image.x,
                this.image.y,
                this.targetX,
                this.targetY
            );

            // Plant the seed when the familiar reaches the plot.
            if (plotDistance <= 3) {

                // Store the assigned crop and plot before clearing the task.
                const crop = this.task.crop;
                const plot = this.task.plot;

                // The crop is no longer being carried.
                crop.isBeingCarried = false;

                // Attempt to plant the crop in the assigned plot.
                if (crop.plantInPlot(plot)) {
                    console.log("Familiar planted a crop!");

                    // Play a planting sound when the familiar plants a seed.
                    this.plantAudio = this.scene.sound.add('fill');
                    this.plantAudio.play();
                }
                else {
                    console.log("Could not plant crop.");
                }

                // Clear the completed task and search for another seed.
                this.task = null;
                this.destination();
            }
        }
    }
}


// Make the Familiar class accessible through the global window object.
window.Familiar = Familiar;