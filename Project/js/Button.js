// IMPORTS

// Import the Wallet class to manage the player's money.
import Wallet from "./Wallet.js";

// Import the NPC class to create customer characters.
import NPC from "./NPC.js";

// Import CropCount to check and update the player's harvested crop inventory.
import CropCount from "./CropCount.js";


export default class Button 
{
    // CONSTRUCTOR
    // Creates a reusable button that can be used throughout different scenes.
    // scene = the Phaser scene where the button will appear.
    // x, y = the button's position.
    // w, h = the button's width and height.
    // type = identifies what action the button should perform.
    // npc = the NPC connected to the button, if applicable.
    // InitImg = the normal button image.
    // HoverImg = the image displayed when the mouse hovers over the button.
    constructor(scene, x, y, w, h, type, npc, InitImg, HoverImg)
    {
        // Store the button's scene, position, size, and type.
        this.scene = scene;
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.type = type; // Identifies the button's action.

        // Store the NPC connected to this button.
        // This is used by the Yes, No, and Haggle buttons.
        this.npc = npc;

        // Track whether the NPC button can currently be used.
        this.npcBtnAvailable = true;
        this.npcBtnCooldown = false;

        // Store the normal and hover button images.
        this.InitImg = InitImg;
        this.HoverImg = HoverImg;

        // Create the button image at the given position.
        // scene.add.image() adds an image Game Object to the current scene.
        this.image = scene.add.image(x, y, this.InitImg);

        // Resize the button to the specified width and height.
        this.image.setDisplaySize(w, h);

        // Make the image interactive so it can detect mouse input.
        this.image.setInteractive();


        // SET BUTTON DEPTH
        // Depth controls which objects appear in front of others.
        // Objects with a higher depth appear above objects with a lower depth.
        // NPC reply buttons appear above regular buttons.
        if (this.type === "Yes" || this.type === "No" || this.type === "Haggle")
        {
            this.image.setDepth(60);
        }
        else
        {
            this.image.setDepth(20);
        }


        // MOUSE EVENTS

        // POINTER OVER
        // Runs when the mouse moves over the button.
        // Change to the hover image to show that the button is interactive.
        // An arrow function is used so that "this" still refers to the Button object.
        this.image.on("pointerover", () =>{
            this.image.setTexture(this.HoverImg);

            // If this is an NPC button that is unavailable, stop here.
            if (this.type === "NPC" && !this.scene.npcBtnAvailable)
            {
                return;
            }
        })

        // POINTER OUT
        // Runs when the mouse moves away from the button.
        // Restore the button's normal appearance.
        this.image.on("pointerout", () => {

            // NPC buttons use a separate method to check their current state.
            if (this.type === "NPC")
            {
                this.NPCBtnState();
            }
            else
            {
                this.image.setTexture(this.InitImg);
            }
        });

        // POINTER DOWN
        // Runs when the player clicks the button.
        // Check the button's type and call the matching method.
        this.image.on("pointerdown", () => {

            // SCENE BUTTONS

            // Open the shop scene.
            if (this.type === "shop") {
                this.ShopBtn();

                // Remove the first tutorial when the player opens the shop.
                if (scene.tutorial) {
                    scene.tutorial.destroy();
                }

                if (scene.tutorialText1) {
                    scene.tutorialText1.destroy();
                }
            }

            // Return to the garden scene.
            else if (this.type === "garden") {
                this.GardenBtn();
            }

            // Open the menu scene.
            else if (this.type === "menu")
            {
                this.MenuBtn();
            }

            // Start the game.
            else if (this.type === "start")
            {
                this.StartGame();
            }

            // Open the introduction page.
            else if (this.type === "info")
            {
                this.InfoPage();
            }

            // Return to garden.
            else if (this.type === "return")
            {
                this.Return();
            }

            // Open the options widget.
            else if (this.type === "option")
            {
                this.OptionWidget();
            }


            // SEED BUTTONS
            // Each seed button calls its own purchase method.
            // The purchase methods pass the seed type to BuySeed().

            else if (this.type === "seed1") {
                this.BuySeed1();
            }
            else if (this.type === "seed2") {
                this.BuySeed2();
            }
            else if (this.type === "seed3") {
                this.BuySeed3();
            }
            else if (this.type === "seed4") {
                this.BuySeed4();
            }
            else if (this.type === "seed5") {
                this.BuySeed5();
            }
            else if (this.type === "seed6") {
                this.BuySeed6();
            }


            // NPC BUTTON
            // Call a new NPC when the player clicks the NPC button.
            else if(this.type === "NPC"){
                this.NPCBtn();

                // Remove the NPC tutorial once the player starts interacting with visitors.
                if (scene.tutorial3) {
                    scene.tutorial3.destroy();
                }

                if (scene.tutorialText4) {
                    scene.tutorialText4.destroy();
                }
            }


            // PLAYER REPLY BUTTONS
            // These buttons let the player respond to an NPC's offer.

            // ACCEPT OFFER
            // Accept the NPC's current offer and sell the requested crops.
            else if (this.type === "Yes")
            {
                this.YesBtn();
            }

            // REJECT OFFER
            // Reject the NPC's current offer.
            else if (this.type === "No")
            {
                this.NoBtn();
            }

            // HAGGLE
            // Try to negotiate a different price with the NPC.
            else if (this.type === "Haggle")
            {
                this.HaggleBtn();
            }
        });
    }


    // CALL SCENES

    // SHOP BUTTON
    // Open the Shop scene while pausing the Garden scene.
    // Reference: https://docs.phaser.io/api-documentation/event/scenes-events
    ShopBtn()
    {
        // Launch the Shop scene without stopping the Garden scene.
        this.scene.scene.launch("Shop");

        // Pause the Garden scene so the player cannot interact with it.
        this.scene.scene.pause("Garden");

        // Bring the Shop scene to the front.
        this.scene.scene.bringToTop("Shop");
    }

    // GARDEN BUTTON
    // Return from the Shop to the Garden.
    GardenBtn()
    {
        // Resume the Garden scene.
        this.scene.scene.resume("Garden");

        // Stop the Shop scene.
        this.scene.scene.stop("Shop");

        // Get the Garden scene so its wallet display can be updated.
        const garden = this.scene.scene.get("Garden");

        // Refresh the wallet to display the current amount of money.
        garden.wallet.update();
    }

    // MENU BUTTON
    // Open the Menu scene while pausing the Garden scene.
    MenuBtn()
    {
        // Launch the Menu scene without stopping the Garden scene.
        this.scene.scene.launch("Menu");

        // Pause the Garden scene so it remains in the background.
        this.scene.scene.pause("Garden");

        // Make sure the Menu appears above the Garden.
        this.scene.scene.bringToTop("Menu");
    }

    // START GAME BUTTON
    // Start the game or return to the Garden.
    StartGame()
    {
        // Stop the Menu scene.
        this.scene.scene.stop("Menu");

        // Check if the Garden scene is already paused.
        if (this.scene.scene.isPaused("Garden"))
        {
            // If it is paused, resume the existing Garden scene.
            // This keeps the player's current progress.
            this.scene.scene.resume("Garden");
        }
        else
        {
            // Otherwise, start a new Garden scene.
            this.scene.scene.start("Garden");
        }
    }

    // INFORMATION BUTTON
    // Open the Introduction scene while pausing the Garden.
    InfoPage()
    {
        // Launch the Info scene.
        this.scene.scene.launch("Info");

        // Pause the Garden scene.
        // This keeps the Garden running in the background without updating it.
        this.scene.scene.pause("Garden");

        // Bring the Info scene to the front.
        this.scene.scene.bringToTop("Info");
    }

    // RETURN FROM INTRO
    // Close the introduction page and return to the Garden.
    Return()
    {
        // Stop the Intro scene.
        this.scene.scene.stop("Info");

        // Resume the existing Garden scene without restarting it.
        this.scene.scene.resume("Garden");
    }


    // OPTIONS WIDGET
    // Create a small options panel containing navigation buttons.
    OptionWidget()
    {
        // Check if the options widget already exists.
        // Prevent creating multiple copies of the same widget.
        if (this.widget)
        {
            return;
        }

        // Create the options panel background.
        this.widget = this.scene.add.image(70, 80, "Option");
        this.widget.setDisplaySize(125, 150);
        this.widget.setDepth(100);


        // MENU BUTTON
        // Create a button that opens the Menu scene.
        this.menuButton = this.scene.add.image(60, 70, "Menu", "MenuOn");
        this.menuButton.setDisplaySize(70, 35);
        this.menuButton.setDepth(101);
        this.menuButton.setInteractive();

        // Change the button image when the mouse hovers over it.
        this.menuButton.on("pointerover", () => {
            this.menuButton.setTexture("MenuOn");
        });

        // Restore the normal image when the mouse moves away.
        this.menuButton.on("pointerout", () => {
            this.menuButton.setTexture("Menu");
        });

        // Open the Menu scene when clicked.
        this.menuButton.on("pointerdown", () => {
            this.MenuBtn();

            // Destroy the options panel and its buttons after selecting an option.
            this.widget.destroy();
            this.menuButton.destroy();
            this.infoButton.destroy();
            this.closeButton.destroy();

            // Reset the widget reference so it can be opened again.
            this.widget = null;
        })


        // INTRODUCTION BUTTON
        // Create a button that opens the Introduction page.
        this.infoButton = this.scene.add.image(60, 115, "Intro");
        this.infoButton.setDisplaySize(70, 35);
        this.infoButton.setDepth(101);
        this.infoButton.setInteractive();

        // Change the button image when the mouse hovers over it.
        this.infoButton.on("pointerover", () => {
            this.infoButton.setTexture("IntroOn");
        });

        // Restore the normal image when the mouse moves away.
        this.infoButton.on("pointerout", () => {
            this.infoButton.setTexture("Intro");
        });

        // Open the Introduction page when clicked.
        this.infoButton.on("pointerdown", () => {
            this.InfoPage();

            // Destroy the options panel and its buttons after selecting an option.
            this.widget.destroy();
            this.menuButton.destroy();
            this.infoButton.destroy();
            this.closeButton.destroy();

            // Reset the widget reference so it can be opened again.
            this.widget = null;
        })


        // CLOSE BUTTON
        // Create a button that closes the options widget.
        this.closeButton = this.scene.add.image(110, 35,"Exit", "ExitOn");
        this.closeButton.setDisplaySize(25, 25);
        this.closeButton.setDepth(101);
        this.closeButton.setInteractive();

        // Change the button image when the mouse hovers over it.
        this.closeButton.on("pointerover", () => {
            this.closeButton.setTexture("ExitOn");
        });

        // Restore the normal image when the mouse moves away.
        this.closeButton.on("pointerout", () => {
            this.closeButton.setTexture("Exit");
        });

        // Remove the options widget and all its buttons when clicked.
        this.closeButton.on("pointerdown", () => {
            this.widget.destroy();
            this.menuButton.destroy();
            this.infoButton.destroy();
            this.closeButton.destroy();

            // Reset the widget reference so it can be opened again.
            this.widget = null;
        })
    }


    // PURCHASE SEEDS

    // Each method represents a different seed and its purchase price.
    // They all use BuySeed() to handle the actual purchase.

    // SAGE
    BuySeed1() 
    {
        this.BuySeed("1", 6); // Sage costs 6.
    }

    // THYME
    BuySeed2() 
    {
        this.BuySeed("2", 8); // Thyme costs 8.
    }

    // MUGWORT
    BuySeed3()
    {
        this.BuySeed("3", 12); // Mugwort costs 12.
    }

    // HEMLOCK
    BuySeed4() 
    {
        this.BuySeed("4", 15); // Hemlock costs 15.
    }

    // YARROW
    BuySeed5() 
    {
        this.BuySeed("5", 10); // Yarrow costs 10.
    }

    // FAIRY CUP
    BuySeed6() 
    {
        this.BuySeed("6", 20); // Fairy Cup costs 20.
    }


    // HANDLE SEED PURCHASE
    // type = identifies which seed is being purchased.
    // price = how much money the seed costs.
    BuySeed(type, price)
    {
        // Try to subtract the seed's price from the player's wallet.
        // If the player cannot afford it, stop the purchase.
        if (!Wallet.spend(price))
        {
            console.log("U BROKE");
            return;
        }

        // STORE PURCHASED SEEDS
        // Use the Phaser Registry to keep track of purchased seeds.
        // The Registry allows information to be shared between scenes.
        // References:
        // https://docs.phaser.io/phaser/concepts/data-manager
        // https://phaser.io/devlogs/162?utm_source=chatgpt.com

        const registry = this.scene.game.registry;

        // Get the current list of purchased seeds from the Registry.
        let pendingSeeds = registry.get("pendingSeeds");

        // If the list does not exist yet, create an empty array.
        if (!pendingSeeds)
        {
            pendingSeeds = [];
            registry.set("pendingSeeds", pendingSeeds);
        }

        // Add the purchased seed type to the list.
        // The Garden scene can read this list and create the purchased seed.
        pendingSeeds.push(type);

        // Refresh the wallet display after the purchase.
        this.scene.wallet.update();

        // Display purchase information in the console.
        console.log("Seed purchased:", type);
        console.log("Pending seeds:", pendingSeeds);

        // Play a coin sound when a seed is purchased.
        this.coinAudio = this.scene.sound.add('coin');
        this.coinAudio.play();
    }  


    // CALL NPC
    // This method creates a new NPC when the player requests a customer.
    NPCBtn()
    {
        // Do not create an NPC if the NPC button is unavailable.
        if (!this.scene.npcBtnAvailable)
        {
            return;
        }

        // List of possible NPC names.
        let names = [
            "Bunny",
            "Cat",
            "Cryptid",
            "Demon",
            "Doctor",
            "Elk",
            "Ent",
            "Ghost",
            "Golemn",
            "Shroom",
            "Slime",
            "Wizard"
        ]; 

        // Filter the list to keep only NPCs who have fewer than 3 angry interactions.
        let availableNPCs = names.filter(name => {
            console.log(name, this.scene.angryNPCCounts[name]);

            return this.scene.angryNPCCounts[name] < 3;
        });

        // Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter

        // Only create an NPC if there are no active NPCs and at least one NPC is available.
        if (this.scene.npcs.length === 0 && availableNPCs.length > 0)
        {
            // Temporarily make the NPC button unavailable.
            this.scene.npcBtnAvailable = false;

            // Update the button's appearance to show that it is unavailable.
            this.NPCBtnState();

            // Create a new NPC and add it to the active NPC list.
            this.scene.npcs.push(
                new NPC(this.scene, 685, 85)
            );
        }

        // Display the available and active NPCs in the console.
        console.log("Available NPCs:", availableNPCs);
        console.log("Active NPCs:", this.scene.npcs);
    }


    // NPC BUTTON APPEARANCE
    // Change the NPC button image depending on whether it is available.
    NPCBtnState()
    {
        // If the NPC button is available, show its normal image.
        if (this.scene.npcBtnAvailable)
        {
            this.image.setTexture(this.InitImg);

            // Play a notification sound when the NPC button becomes available.
            this.npcAudio = this.scene.sound.add('ding');
            this.npcAudio.play();

        }
        else
        {
            // If unavailable, show its hover image.
            this.image.setTexture(this.HoverImg);
        }
    }


    // NPC BUTTON COOLDOWN
    // Temporarily hide the NPC button before making it available again.
    NPCBtnCooldown()
    {
        // Mark the NPC button as unavailable.
        this.scene.npcBtnAvailable = false;

        // Hide the button while it is on cooldown.
        this.image.visible = false;

        // Choose a random cooldown between 5 and 15 seconds.
        let randomTime = Math.floor(Math.random() * 10000) + 5000;

        // After the cooldown, make the button available again.
        // delayedCall() runs the callback after the specified number of milliseconds.
        this.scene.time.delayedCall(randomTime, () => {
            this.scene.npcBtnAvailable = true;
            this.image.visible = true;

            // Update the button's appearance.
            this.NPCBtnState();
        });
    }


    // REPLY TO NPC
    // These methods handle the player's responses to an NPC's offer.

    // ACCEPT NPC OFFER
    YesBtn()
    {
        // Do nothing if the NPC has not provided a price.
        if (this.npc.price === null || this.npc.price === "")
        {
            return;
        }

        // Convert the NPC's crop type into the inventory index.
        // Subtracting 1 is necessary because the crop type starts at 1,
        // while inventory indexes start at 0.
        const type = this.npc.cropType - 1;

        // Get the amount of crops the NPC wants to buy.
        const amount = this.npc.cropAmount;

        // Check whether the player has enough crops to complete the sale.
        // CropCount.sell() returns true if the sale succeeds.
        if (CropCount.sell(type, amount))
        {
            // Add the NPC's payment to the player's wallet.
            Wallet.add(this.npc.price);

            // Refresh the wallet display.
            this.scene.wallet.update();

            // Update the text showing the amount of this crop in the inventory.
            this.scene[`type${this.npc.cropType}Text`].update();

            // Increase the number of times the player has accepted an NPC offer.
            // Get the previous count, or use 0 if no count exists yet.
            this.scene.registry.set(
                    "yesCount",
                    (this.scene.registry.get("yesCount") || 0) + 1
            );

            // Tell the NPC that the purchase was successful.
            this.npc.BoughtNPC();

            // Play a coin pickup sound when the crop is sold.
            this.pickupAudio = this.scene.sound.add('pickup');
            this.pickupAudio.play();
        }
        else
        {
            // Tell the NPC that the player does not have enough crops.
            this.npc.dialogue.setText("You don't have enough " + this.npc.crops + "? I'll come back next time.")

            // Make the NPC angry after a short delay.
            this.scene.time.delayedCall(1500, () => {this.npc.AngryNPC();})

            // Play a failure sound when the player cannot complete the sale.
            this.failAudio = this.scene.sound.add('failure');
            this.failAudio.play();
        }
    }


    // REJECT NPC OFFER
    NoBtn()
    {
        // Rejecting the offer makes the NPC angry.
        this.npc.AngryNPC();

        // Play a failure sound when the player rejects the offer.
        this.failAudio = this.scene.sound.add('failure');
        this.failAudio.play();
    }


    // HAGGLE WITH NPC
    // Try to negotiate a better price by asking the NPC for another offer.
    async HaggleBtn()
    {
        // Increase the number of times the player has tried to haggle.
        this.npc.haggleCount++;

        console.log("Haggling with npc")

        // FIRST HAGGLE
        // Request a new price for the first negotiation attempt.
        if (this.npc.haggleCount === 1)
        {
            // await waits for getPrice() to finish before continuing.
            this.npc.price = await this.npc.getPrice();

            // Display the NPC's updated offer.
            this.npc.dialogue.setText("All right, then for " + this.npc.price + "$?");

            // Play a huh sound when the haggle button becomes pressed.
            this.huhAudio = this.scene.sound.add('huh');
            this.huhAudio.play();
        }

        // SECOND HAGGLE
        // Request another price if the player negotiates a second time.
        else if (this.npc.haggleCount === 2)
        {
            this.npc.price = await this.npc.getPrice();

            this.npc.dialogue.setText("No? Fine, " + this.npc.price + "$ for these.");

            // Play a huh sound when the haggle button becomes pressed.
            this.huhAudio = this.scene.sound.add('huh');
            this.huhAudio.play();
        }

        // THIRD HAGGLE
        // Give the player one final price offer.
        else if (this.npc.haggleCount === 3)
        {
            this.npc.price = await this.npc.getPrice();

            this.npc.dialogue.setText("That's my final offer! Take it or leave it. " + this.npc.price + "$.");

            // Play a huh sound when the haggle button becomes pressed.
            this.huhAudio = this.scene.sound.add('huh');
            this.huhAudio.play();
        }

        // FOURTH HAGGLE
        // The NPC ends the interaction if the player keeps negotiating.
        else if (this.npc.haggleCount === 4)
        {
            // Make the NPC angry and end the negotiation.
            this.npc.AngryNPC();

            // Play a failure sound when the player haggles too many times.
            this.failAudio = this.scene.sound.add('failure');
            this.failAudio.play();
        }
    }
}

// Make the Button class accessible through the global window object.
// This allows other scripts to access it using window.Button.
window.Button = Button;