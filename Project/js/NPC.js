// NPC CLASS
import Button from "./Button.js";
import CropCount from "./CropCount.js";

export default class NPC 
{
    // Creates an NPC and sets its position in the scene.
    constructor (scene, x, y,)
    {
        this.scene = scene;
        this.x = x;
        this.y = y;

        // Creates the NPC's dialogue frame.
        this.npc = scene.add.image(x, y, "npcFrame");
        this.npc.setDisplaySize(275, 375); // Sets the size of the dialogue frame.
        this.npc.setOrigin(0); // Sets the origin to the top-left corner.
        this.npc.setInteractive(); // Allows the image to receive input.
        this.npc.setDepth(50); // Places the dialogue frame above lower-depth objects.

        this.TextBubble(); // Creates the NPC character, dialogue, and response buttons.

        this.haggleCount = 0; // Counts how many times the player attempts to haggle.
    }

    // FETCH API DATA
    // Reference: https://www.youtube.com/watch?v=VmQ6dHvnKIM
    // API: https://randomapi.dev/apis/products#route-root
    // Gets a random price from an external API based on the amount of crops requested.
    getPrice = async () => {
        try
        {
            let API;

            // Selects an API request based on the number of crops the NPC wants.
            if (this.cropAmount >= 1 && this.cropAmount <= 3)
            {
                API = "https://randomapi.dev/api/products?category=food&minPrice=10&maxPrice=50&currency=CAD&count=100";
            }
            else if (this.cropAmount >= 4 && this.cropAmount <= 6)
            {
                API = "https://randomapi.dev/api/products?category=food&minPrice=50&maxPrice=100&currency=CAD&count=100";
            }
            else if (this.cropAmount >= 7 && this.cropAmount <= 10)
            {
                API = "https://randomapi.dev/api/products?category=food&minPrice=100&maxPrice=150&currency=CAD&count=100";
            }

            const response = await fetch(API); // Sends a request to the API and waits for its response.
            const data = await response.json(); // Converts the response into JavaScript data.

            // Randomly selects one product from the returned list.
            const randomiseProduct = data.data[Math.floor(Math.random() * data.data.length)];

            return Math.round(randomiseProduct.price); // Rounds the selected product's price to a whole number.
        }

        catch (error)
        {
            // Displays an error in the console if the API request fails.
            console.error("Error fetching price:", error);
            return null;
        }
    }

    // CREATE NPC OBJECTS
    NPCObject()
    {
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

        // Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
        // Removes NPCs who have left angrily three times, preventing them from returning.
        names = names.filter(name => this.scene.angryNPCCounts[name] < 3);

        // Stops the game from calling another NPC if all NPCs have been permanently removed.
        if (names.length === 0) 
        {
            return false;
        }

        // Randomly selects an NPC name from the remaining available names.
        this.name = names[Math.floor(Math.random() * names.length)];

        console.log("Available names:", names);

        // Connects each NPC name to its corresponding sprite image.
        const npcSprites = {
            Bunny: "npc_bunny",
            Cat: "npc_cat",
            Cryptid: "npc_cryptid",
            Demon: "npc_demon",
            Doctor: "npc_doctor",
            Elk: "npc_elk",
            Ent: "npc_ent",
            Ghost: "npc_ghost",
            Golemn: "npc_golemn",
            Shroom: "npc_shroom",
            Slime: "npc_slime",
            Wizard: "npc_wizard"
        };

        // Creates the selected NPC sprite inside the dialogue frame.
        this.img = this.scene.add.image(
            this.x + 137,
            this.y + 135,
            npcSprites[this.name]
        );
        this.img.setDisplaySize(260, 255); // Sets the NPC sprite size.
        this.img.setDepth(55); // Places the character above the dialogue frame.

        return true; // Confirms that an NPC was successfully created.
    }

    // CREATE CROP RELATED TEXT
    CropObject()
    {
        // List of crops that NPCs can request.
        const cropNames = ["Sage", "Thyme", "Mugwort", "Hemlock", "Yarrow", "Fairy Cups"];

        // Gets the number of successful customer interactions from the scene registry.
        const yesCount = this.scene.registry.get("yesCount") || 0;

        // Unlocks more crop types as the player successfully sells crops.
        let maxCrops;
        if (yesCount >= 5)
        {
            maxCrops = 6; // Allows NPCs to request any of the six crop types.
        }
        else
        {
            maxCrops = 3; // Limits NPC requests to the first three crop types.
        }

        // Randomly selects a crop type and an amount between 1 and 10.
        this.cropType = Math.floor(Math.random() * maxCrops) + 1;
        this.crops = cropNames[this.cropType - 1]; // Gets the crop name from the list.
        this.cropAmount = Math.floor(Math.random() * 10) + 1;
    }

    // INTERACTION
    // Creates dialogue based on the selected NPC's personality.
    GetDialogue()
    {
        if (this.name === "Bunny")
        {
            return "Hello! Could I have " + this.cropAmount + " " + this.crops + " for " + this.price + "$?";
        }
        else if (this.name === "Cat")
        {
            return "My Master wants " + this.cropAmount + " " + this.crops + ". " + this.price + "$ should do.";
        }
        else if (this.name === "Cryptid")
        {
            return "The forest requires " + this.cropAmount + " " + this.crops + ". I offer " + this.price + "$.";
        }
        else if (this.name === "Demon")
        {
            return "I demand " + this.cropAmount + " " + this.crops + "! " + this.price + "$. Deal?";
        }
        else if (this.name === "Doctor")
        {
            return "I need " + this.cropAmount + " " + this.crops + " for my remedies. " + this.price + "$.";
        }
        else if (this.name === "Elk")
        {
            return "Greetings. Might I buy " + this.cropAmount + " " + this.crops + " for " + this.price + "$?";
        }
        else if (this.name === "Ent")
        {
            return "After many seasons, I seek " + this.cropAmount + " " + this.crops + ". " + this.price + "$?";
        }
        else if (this.name === "Ghost")
        {
            return "Ooooooh... May I have " + this.cropAmount + " " + this.crops + " for " + this.price + "$?";
        }
        else if (this.name === "Golemn")
        {
            return "I require " + this.cropAmount + " " + this.crops + ". Payment: " + this.price + "$.";
        }
        else if (this.name === "Shroom")
        {
            return "Hehehe! I'll take " + this.cropAmount + " " + this.crops + " for " + this.price + "$!";
        }
        else if (this.name === "Slime")
        {
            return "H-hello! Could I please have " + this.cropAmount + " " + this.crops + "? " + this.price + "$!";
        }
        else if (this.name === "Wizard")
        {
            return "I seek " + this.cropAmount + " " + this.crops + ", young gardener. " + this.price + "$!";
        }
    }

    // SPEECH
    // Creates the NPC, generates its request, and displays its dialogue.
    async TextBubble()
    {
        // Randomly selects an NPC and creates its sprite.
        // Stops here if no NPCs are available.
        if (!this.NPCObject())
        {
            return;
        } 

        this.CropObject(); // Selects the crop type and amount requested by the NPC.

        this.price = ""; // Temporary price value while the API request is loading.

        // Creates the dialogue text inside the NPC's dialogue frame.
        this.dialogue = this.scene.add.text(this.x + 30, this.y + 280, this.GetDialogue(), 
        { 
            font: "16px", 
            fill: "#1A1E29", 
            align: "justify", 
            wordWrap: { width: 230}
        }).setDepth(51);

        this.PlayerReply(); // Creates the Yes, No, and Haggle buttons.

        // Sets a timer for how long the NPC will wait for the player's response.
        this.timer = this.scene.time.delayedCall(60000, () => {
            // Makes the NPC leave angrily if it is still waiting in the scene.
            if (this.scene.npcs.includes(this))
            {
                this.AngryNPC();
            }
        })

        this.price = await this.getPrice(); // Waits for the API to return a price.

        // Updates the dialogue once the price has been received.
        if (this.dialogue)
        {
            this.dialogue.setText(this.GetDialogue());
        }
        else{return;}
    }

    // PLAYER REPLY
    // Creates the three buttons that allow the player to respond to the NPC.
    PlayerReply()
    {
        // Button for accepting the NPC's offer.
        this.yesBtn = new Button(this.scene, this.x + 40, this.y + 350, 50, 25, "Yes", this, "Yes", "YesOn");

        // Button for rejecting the NPC's offer.
        this.noBtn = new Button(this.scene, this.x + 115, this.y + 350, 50, 25, "No", this, "No", "NoOn");

        // Button for attempting to negotiate a different price.
        this.haggleBtn = new Button(this.scene, this.x + 210, this.y + 350, 100, 25, "Haggle", this, "Haggle", "HaggleOn");
    }

    // NPC REACTION
    // Removes the NPC and its dialogue elements from the scene.
    RemoveNPC()
    {
        this.scene.npcButton.NPCBtnCooldown();

        this.npc.destroy(); // Removes the dialogue frame.

        if (this.dialogue) this.dialogue.destroy(); // Removes the dialogue text.
        if (this.img) this.img.destroy(); // Removes the NPC character sprite.

        // Removes the response buttons from the scene.
        if (this.yesBtn) this.yesBtn.image.destroy();
        if (this.noBtn) this.noBtn.image.destroy();
        if (this.haggleBtn) this.haggleBtn.image.destroy();

        // Removes this NPC from the scene's active NPC list.
        this.scene.npcs = this.scene.npcs.filter(npc => npc !== this); // Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter

        // Gets the NPC button so its cooldown can be updated.
        const npcButton = this.scene.npcButton;

        if (npcButton)
        {
            npcButton.NPCBtnCooldown(); // Starts the cooldown before another NPC can appear.
        }

        // Stops the NPC's waiting timer if it still exists.
        if (this.timer)
        {
            this.timer.remove();
        }
    }

    // Called when the player accepts the offer and completes the sale.
    BoughtNPC()
    {
        this.RemoveNPC(); // Removes the NPC after the successful sale.
    }

    // Called when the NPC leaves without buying anything.
    AngryNPC()
    {
        // Increases the number of times this NPC has left angrily.
        this.scene.angryNPCCounts[this.name]++;

        console.log(
            this.name + " angry count: " +
            this.scene.angryNPCCounts[this.name]
        );

        // Check if the NPC has left angrily three times.
        if (this.scene.angryNPCCounts[this.name] >= 3)
        {
            this.dialogue.setText("It doesn't matter, I won't be coming back.");

            console.log(this.name + " is permanently banned!");
        }
        else
        {
            this.dialogue.setText("You don't have enough " + this.crops + "? I'll come back next time.");
        }

        // Remove the NPC after the dialogue has been visible for 2 seconds.
        this.scene.time.delayedCall(2000, () => {
            this.RemoveNPC();
        });
    }
}