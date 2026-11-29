// L-systems are used to create and animate plant growth.
// References:
// https://www.youtube.com/watch?v=TOPxa1xIG5Q
// https://www.youtube.com/watch?v=3Mu0--aGfqg
// https://www.houdinikitchen.net/wp-content/uploads/2019/12/L-systems.pdf

export default class LSystem {

    // CONSTRUCTOR
    // Creates a new plant using its position and growth settings.
    constructor(scene, x, y, options = {})
    {
        // Store the Phaser scene and the plant's starting position.
        this.scene = scene;
        this.x = x;
        this.y = y;

        // Set the length of each stem segment.
        // Use the provided value, or default to 2.
        if (options.len !== undefined)
        {
            this.len = options.len;
        }
        else
        {
            this.len = 2;
        }

        // Set the angle used when drawing branches.
        // Use the provided value, or default to 25 degrees.
        if (options.ang !== undefined)
        {
            this.ang = options.ang;
        }
        else
        {
            this.ang = 25;
        }

        // Set the maximum number of generations the plant can grow through.
        if (options.maxGen !== undefined)
        {
            this.maxGen = options.maxGen;
        }
        else
        {
            this.maxGen = 4;
        }

        // Controls how quickly each generation grows.
        if (options.growthRate !== undefined)
        {
            this.growthRate = options.growthRate;
        }
        else
        {
            this.growthRate = 1;
        }

        // X is the starting symbol of the L-system.
        // It will be replaced by the crop's growth rules.
        this.word = "X";

        // Keep track of the current generation and animation progress.
        this.currGen = 0;
        this.growthPercent = 0;

        // Prevent the fully grown callback from being triggered repeatedly.
        this.fullyGrown = false;

        // Create a Phaser Graphics object to draw the plant.
        this.graphics = scene.add.graphics();
        this.graphics.setDepth(3);

        // Create an invisible interactive area around the plant.
        // This allows the player to click the plant to grow or harvest it.
        this.clickZone = scene.add.zone(x, y - 40, 80, 120);
        this.clickZone.setInteractive();
        this.clickZone.setDepth(10);

        // Check what should happen when the player clicks the plant.
        this.clickZone.on("pointerdown", () => {

            // Only generate the next generation if the current one
            // has finished growing and the plant has not reached its maximum.
            if (this.growthPercent >= 1 && this.currGen < this.maxGen)
            {
                // Generate and start growing the next generation.
                this.grow();

                // Play the watering sound when the crop grows.
                this.water = this.scene.sound.add('drip');
                this.water.play();

                // Remove the watering tutorial after the player clicks a crop.
                if (scene.tutorial2) {
                    scene.tutorial2.destroy();
                }

                if (scene.tutorialText3) {
                    scene.tutorialText3.destroy();
                }
            }
            // Harvest the crop once it reaches its maximum generation.
            else if (this.currGen >= this.maxGen && this.growthPercent >= 1 && this.onHarvest)
            {
                // Call the harvest function provided by the Garden scene.
                this.onHarvest();
            }
        });

        // Select which type of crop to create.
        this.type = options.type || 1;

        // L-system crop rules:
        // X represents a plant structure that can be expanded.
        // F represents a stem segment.
        // + and - rotate the drawing direction.
        // [ and ] save and restore the drawing position.
        // C, D and B represent different flower types.
        //
        // Parentheses mark the instructions that should be animated
        // during the current growth stage.
        const cropRules =
        {
            // Sage
            1: {
                ang: 25,
                rules: {
                    X: "(F[+X][-X]FX)",
                    F: "F(F)"
                }
            },

            // Thyme
            2: {
                ang: 25,
                rules: {
                    X: "(F[+X][-X]F[+X][-X]FX)",
                    F: "F(F)"
                }
            },

            // Mugwort
            3: {
                ang: 20,
                rules: {
                    X: "(F[+X]F[-X]F[+X][-X]FX)",
                    F: "F(F)"
                }
            },

            // Hemlock
            4: {
                ang: 30,
                rules: {
                    X: "(F[-X]F[-X][+X]XC)",
                    F: "F(F)"
                }
            },

            // Yarrow
            5: {
                ang: 30,
                rules: {
                    X: "(F[+X]F[[-X][+X]]FB)",
                    F: "F(F)"
                }
            },

            // Fairy cup
            6: {
                ang: 30,
                rules: {
                    X: "(F[+FD][-FD]F[++FD][-FD]+F[+FD][-FD]F)",
                    F: "F(F)"
                }
            }
        };

        // Get the rules for the selected crop.
        // If the crop type is invalid, use Sage as the default.
        const selectCrop = cropRules[this.type] || cropRules[1];

        // Apply the selected crop's branch angle and L-system rules.
        this.ang = selectCrop.ang;

        this.rules = {
            X: selectCrop.rules.X,
            F: selectCrop.rules.F
        };

        // Draw the plant in its initial state.
        this.draw();
    }


    // GENERATE A NEW L-SYSTEM GENERATION
    generate()
    {
        // Store the instructions for the next generation.
        let next = "";

        // Read each character in the current L-system string.
        for (let i = 0; i < this.word.length; i++)
        {
            const c = this.word[i];

            // If the character has a rule, replace it with that rule.
            // For example, X is replaced with a series of new instructions.
            if (c in this.rules)
            {
                next += this.rules[c];
            }
            // Keep other drawing instructions, but remove parentheses.
            // Parentheses identify which instructions should animate.
            else if (c !== "(" && c !== ")")
            {
                next += c;
            }
        }

        // Replace the old instructions with the newly generated string.
        this.word = next;
    }


    // GENERATE THE NEXT L-SYSTEM GENERATION
    grow()
    {
        // Stop generating new instructions if the plant reaches its maximum generation.
        if (this.currGen >= this.maxGen)
        {
            return;
        }

        // Apply the L-system rules to create the next generation.
        this.generate();

        // Increase the generation counter.
        this.currGen++;

        // Reset the growth animation so the new generation starts at 0%.
        this.growthPercent = 0;

        // Allow the fully grown callback to run again for the new generation.
        this.fullyGrown = false;
    }


    // UPDATE THE GROWTH ANIMATION
    // Called by the Garden scene to update the plant's growth.
    update(delta)
    {
        // Check if the current generation is still growing.
        if (this.growthPercent < 1)
        {
            // Make later generations grow more slowly.
            // currGen increases as the plant develops.
            const mod = this.currGen + this.growthPercent;

            // Increase growth based on the time passed since the previous frame.
            // delta is measured in milliseconds, so divide by 1000.
            this.growthPercent += this.growthRate * (delta / 1000) / mod;

            // Keep the growth percentage between 0 and 1.
            this.growthPercent = Phaser.Math.Clamp(this.growthPercent, 0, 1);
        }
        else
        {
            // Once the maximum generation has finished growing,
            // notify the rest of the game that the crop is fully grown.
            if (this.currGen >= this.maxGen && this.onFullyGrown && !this.fullyGrown)
            {
                // Call the fully grown function.
                this.onFullyGrown();

                // Remember that the callback has already been triggered.
                this.fullyGrown = true;
            }
        }

        // Redraw the plant every frame to display its current growth progress.
        this.draw();
    }


    // DRAW THE PLANT USING ITS L-SYSTEM INSTRUCTIONS
    draw()
    {
        // Clear the previous drawing before drawing the updated plant.
        this.graphics.clear();

        // Keep the growth percentage between 0 and 1.
        // 0 means no growth, while 1 means the growth is complete.
        const t = Phaser.Math.Clamp(this.growthPercent, 0, 1);

        // Starting position and direction of the plant.
        let x = this.x;
        let y = this.y;
        let d = -90; // Start by drawing upwards.

        // Stack used to remember the drawing position and direction.
        // This allows branches to return to their starting point.
        const stack = [];

        // Track whether the current instruction should be animated.
        let lerpOn = false;

        // Read each character in the L-system string one at a time.
        for (let i = 0; i < this.word.length; i++)
        {
            const c = this.word[i]; // Current drawing instruction.

            // Start animating the instructions inside parentheses.
            if (c === "(")
            {
                lerpOn = true;
                continue;
            }

            // Stop animating when the closing parenthesis is reached.
            if (c === ")")
            {
                lerpOn = false;
                continue;
            }

            // Instructions inside parentheses use the current growth percentage.
            // Instructions outside parentheses are drawn completely.
            let lerpT = t;

            // If lerpOn is false, draw the instruction at full size.
            // This keeps the existing plant structure fully visible.
            if (!lerpOn)
            {
                lerpT = 1;
            }

            // F draws a stem segment.
            if (c === "F")
            {
                // Interpolate the stem length from 0 to its full length.
                // As lerpT increases, the stem gradually becomes longer.
                const currentLength = Phaser.Math.Linear(0, this.len, lerpT);

                // Convert the current direction from degrees to radians.
                // Math.sin() and Math.cos() use radians.
                const radians = Phaser.Math.DegToRad(d);

                // Calculate the endpoint of the stem using its direction and length.
                const newX = x + Math.cos(radians) * currentLength;
                const newY = y + Math.sin(radians) * currentLength;

                // Draw a line from the current position to the new endpoint.
                this.graphics.lineStyle(2, 0x586661, 1);
                this.graphics.lineBetween(x, y, newX, newY);

                // Move the drawing position to the end of the stem.
                // The next instruction will continue drawing from here.
                x = newX;
                y = newY;
            }
            // + rotates the drawing direction.
            else if (c === "+")
            {
                // Rotate the branch by the crop's angle.
                // lerpT controls how much of the rotation is applied during growth.
                d -= this.ang * lerpT;
            }
            // - rotates the drawing direction in the opposite direction.
            else if (c === "-")
            {
                // Rotate the branch in the opposite direction.
                d += this.ang * lerpT;
            }
            // [ saves the current drawing position and direction.
            else if (c === "[")
            {
                // Save the current coordinates and angle on the stack.
                stack.push({ x: x, y: y, d: d });
            }
            // ] returns to the most recently saved drawing position and direction.
            else if (c === "]")
            {
                // Remove the most recently saved position from the stack.
                const previous = stack.pop();

                // Restore the saved position if one exists.
                if (previous)
                {
                    x = previous.x;
                    y = previous.y;
                    d = previous.d;
                }
            }
            // C draws a flower at the current drawing position.
            else if (c === "C")
            {
                // Set the flower's colour.
                this.graphics.fillStyle(0xe3e1dc, 1);

                // Interpolate the flower size so it grows with the animation.
                const flowerSize = this.len * 0.7 * lerpT;

                // Draw the flower.
                this.graphics.fillCircle(x, y, flowerSize);
            }
            // B draws a flower at the current drawing position.
            else if (c === "B")
            {
                // Set the flower's colour.
                this.graphics.fillStyle(0xc79999, 1);

                // Interpolate the flower size so it grows with the animation.
                const flowerSize = this.len * 0.7 * lerpT;

                // Draw the flower.
                this.graphics.fillCircle(x, y, flowerSize);
            }
            // D draws a flower at the current drawing position.
            else if (c === "D")
            {
                // Set the flower's colour.
                this.graphics.fillStyle(0xbf97bf, 1);

                // Interpolate the flower size so it grows with the animation.
                const flowerSize = this.len * 1 * lerpT;

                // Draw the flower.
                this.graphics.fillCircle(x, y, flowerSize);
            }
        }
    }


    // REMOVE THE PLANT'S GAME OBJECTS
    destroy()
    {
        // Remove the invisible clickable area.
        this.clickZone.destroy();

        // Remove the plant's graphics object.
        this.graphics.destroy();
    }
}

// Make the LSystem class accessible through the browser's window object.
window.LSystem = LSystem;