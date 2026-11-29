// IMPORTS
import Shop from "./scene/Shop.js"; // Imports the shop scene.
import Menu from "./scene/Menu.js"; // Imports the main menu scene.
import Info from "./scene/Info.js"; // Imports the information scene.

import Wallet from "./Wallet.js"; // Imports the wallet class.
import Seed from "./Seed.js"; // Imports the seed class.
import NPC from "./NPC.js"; // Imports the NPC class.
import CropCount from "./CropCount.js"; // Imports the crop counter class.
import LSystem from "./LSystem.js"; // Imports the L-System class for plant growth.


// PALETTE COLOUR
// Main colour palette used throughout the game.
// {
//     #EDE6D8,
//     #C2B180,
//     #A89FB5,
//     #7A6C8C,
//     #2E2A3B,
//     #1A1E29
// }


// CLASSES

// PLOT CLASS
// Creates an individual garden plot where seeds can be planted.
class Plot
{
    constructor(scene, x, y)
    {
        this.scene = scene;
        this.x = x; // Stores the plot's horizontal position.
        this.y = y; // Stores the plot's vertical position.

        this.occupied = false; // Tracks whether a crop has been planted in this plot.

        // Creates a square representing the garden plot.
        this.rectangle = scene.add.rectangle(x, y, 100, 100, 0x7d7482);
        this.rectangle.setInteractive(); // Allows the plot to receive pointer input.
    };

    // CHECK CENTER OF PLOT
    // Checks whether a given position is inside this plot.
    contains(x, y)
    {
        return (
            x >= this.x - 50 &&
            x <= this.x + 50 &&
            y >= this.y - 50 &&
            y <= this.y + 50
        );
    };
}


// TEXT CLASS
// Creates reusable text objects in the scene.
class text
{
    constructor(scene, x, y, text)
    {
        this.scene = scene;

        // Creates the text at the given position.
        this.text = scene.add.text(x, y, text, { fontSize: "28px", fill: "#1f1a25" });

        this.text.setOrigin(.5, .5); // Centers the text around its position.
        this.text.setDepth(9); // Places the text above objects with a lower depth.
    }
}


// MAGIC BAR CLASS
// Creates the text used to display the player's magic level.
class MagicBar{
    constructor(scene, x, y, text)
    {
        this.scene = scene;

        // Creates the magic counter text.
        this.text = scene.add.text(x, y, text, { fontSize: "32px", fill: "#c9b5e5"});

        this.text.setOrigin(.5, .5); // Centers the text.
        this.text.setAlpha(0); // Makes the magic counter invisible.
    }

}


// PHASER GAME CONFIGURATION
// Defines the game's size, rendering settings, physics, and scenes.
const config = {
    width: 960,
    height: 600,
    type: Phaser.AUTO, // Automatically chooses WebGL or Canvas rendering.

    scale: {
        mode: Phaser.Scale.FIT, // Scales the game to fit the available screen space.
        autoCenter: Phaser.Scale.CENTER_BOTH // Centers the game horizontally and vertically.
    },

    physics:
    {
        default: "arcade", // Uses Phaser's Arcade Physics system.
        arcade: 
        {
            gravity:{y: 0}, // Disables vertical gravity.
            debug: true // Displays physics debugging information.
        }
    },

    // Lists the scenes that belong to the game.
    scene: 
    [
        Menu,
        {
            key: "Garden",
            init: init, // Runs when the Garden scene starts.
            preload: preload, // Loads the assets used by the Garden scene.
            create: create, // Creates the objects and systems in the Garden scene.
            update: update, // Runs continuously while the Garden scene is active.
        },
        Shop,
        Info,
    ]

};

// Creates a new Phaser game using the configuration above.
const game = new Phaser.Game(config);


// PRELOAD
// Loads all images and assets before the Garden scene begins.
function preload()
{
    // BACKGROUND
    this.load.image('GardenBG', 'Images/Background/GardenBG.png');


    // GARDEN PLOT
    this.load.image('Garden', 'Images/Container/Garden.png');


    // INVENTORY
    this.load.image('Inventory', 'Images/Container/Inventory.png');


    // SHOP
    // Normal and hover states for the shop button.
    this.load.image('Shop', 'Images/Button/Shop.png');
    this.load.image('ShopOn', 'Images/Button/ShopOn.png');


    // NPC
    // NPC dialogue frame.
    this.load.image('npcFrame', 'Images/Container/npcFrame.png');

    // NPC call button.
    this.load.image('CallNPC', 'Images/Button/CallNPC.png');
    this.load.image('CallNPCOn', 'Images/Button/CallNPCOn.png');

    // YES BUTTON
    this.load.image('Yes', 'Images/Button/Yes.png');
    this.load.image('YesOn', 'Images/Button/YesOn.png');

    // NO BUTTON
    this.load.image('No', 'Images/Button/No.png');
    this.load.image('NoOn', 'Images/Button/NoOn.png');

    // HAGGLE BUTTON
    this.load.image('Haggle', 'Images/Button/Haggle.png');
    this.load.image('HaggleOn', 'Images/Button/HaggleOn.png');

    // NPC SPRITES
    // Loads the different characters that can visit the garden.
    this.load.image('npc_demon', 'Images/NPC/npc_demon.png');
    this.load.image('npc_bunny', 'Images/NPC/npc_bunny.png');
    this.load.image('npc_cat', 'Images/NPC/npc_cat.png');
    this.load.image('npc_cryptid', 'Images/NPC/npc_cryptid.png');
    this.load.image('npc_doctor', 'Images/NPC/npc_doctor.png');
    this.load.image('npc_elk', 'Images/NPC/npc_elk.png');
    this.load.image('npc_ent', 'Images/NPC/npc_ent.png');
    this.load.image('npc_golemn', 'Images/NPC/npc_golemn.png');
    this.load.image('npc_ghost', 'Images/NPC/npc_ghost.png');
    this.load.image('npc_shroom', 'Images/NPC/npc_shroom.png');
    this.load.image('npc_slime', 'Images/NPC/npc_slime.png');
    this.load.image('npc_wizard', 'Images/NPC/npc_wizard.png');


    // OPTION WIDGET
    // Question mark button.
    this.load.image('Info', 'Images/Button/Info.png');
    this.load.image('InfoOn', 'Images/Button/InfoOn.png');

    // Widget background.
    this.load.image('Option', 'Images/Container/Option.png');

    // Exit widget button.
    this.load.image('Exit', 'Images/Button/Exit.png');
    this.load.image('ExitOn', 'Images/Button/ExitOn.png');

    // Instruction button.
    this.load.image('Intro', 'Images/Button/Intro.png');
    this.load.image('IntroOn', 'Images/Button/IntroOn.png');

    // Menu button.
    this.load.image('Menu', 'Images/Button/Menu.png');
    this.load.image('MenuOn', 'Images/Button/MenuOn.png');


    // WALLET
    this.load.image('Money', 'Images/Container/Money.png');


    // SEEDS & CROPS
    // Seed bank background.
    this.load.image('SeedBank', 'Images/Container/SeedBank.png');

    // SEED SPRITES
    // Loads the images used to represent each type of seed.
    this.load.image('SeedSage', 'Images/Crop/SeedSage.png');
    this.load.image('SeedThyme', 'Images/Crop/SeedThyme.png');
    this.load.image('SeedMugwort', 'Images/Crop/SeedMugwort.png');
    this.load.image('SeedHemlock', 'Images/Crop/SeedHemlock.png');
    this.load.image('SeedYarrow', 'Images/Crop/SeedYarrow.png');
    this.load.image('SeedFairyCup', 'Images/Crop/SeedFairyCup.png');


    // CROP INFORMATION
    // Loads the images containing information about each crop.
    this.load.image('TxtSage', 'Images/Crop/TxtSage.png');
    this.load.image('TxtThyme', 'Images/Crop/TxtThyme.png');
    this.load.image('TxtMugwort', 'Images/Crop/TxtMugwort.png');
    this.load.image('TxtHemlock', 'Images/Crop/TxtHemlock.png');
    this.load.image('TxtYarrow', 'Images/Crop/TxtYarrow.png');
    this.load.image('TxtFairyCup', 'Images/Crop/TxtFairyCup.png');


    // FAMILIAR
    // Loads the movement and sitting sprites for each familiar.

    // FERRET
    this.load.image('1_Lmove', 'Images/Familiar/Pet1_Lmove.png');
    this.load.image('1_Rmove', 'Images/Familiar/Pet1_Rmove.png');
    this.load.image('1_Lsit', 'Images/Familiar/Pet1_Lsit.png');
    this.load.image('1_Rsit', 'Images/Familiar/Pet1_Rsit.png');

    // BAT
    this.load.image('2_Lmove', 'Images/Familiar/Pet2_Lmove.png');
    this.load.image('2_Rmove', 'Images/Familiar/Pet2_Rmove.png');
    this.load.image('2_Lsit', 'Images/Familiar/Pet2_Lsit.png');
    this.load.image('2_Rsit', 'Images/Familiar/Pet2_Rsit.png');

    // DINO
    this.load.image('3_Lmove', 'Images/Familiar/Pet3_Lmove.png');
    this.load.image('3_Rmove', 'Images/Familiar/Pet3_Rmove.png');
    this.load.image('3_Lsit', 'Images/Familiar/Pet3_Lsit.png');
    this.load.image('3_Rsit', 'Images/Familiar/Pet3_Rsit.png');
}


// INIT
// Sets up values that need to be initialized when the Garden scene starts.
function init()
{
    this.magicCount = 0; // Starts the player's magic level at zero.
}


// CREATE
// Creates the garden environment, objects, UI, and game systems.
function create()
{
    // BACKGROUND
    // Adds the garden background image.
    this.gardenBG = this.add.image(480, 300, "GardenBG");
    this.gardenBG.setDisplaySize(960, 600);
    this.gardenBG.setDepth(0); // Places the background behind other objects.


    // GRID
    // Creates the garden area and its grid.
    this.garden = this.add.image(480, 200, "Garden");
    this.garden.setDisplaySize(300, 300);
    this.garden.setDepth(1);

    // Draws a grid over the garden to divide it into individual plots.
    this.grid = this.add.grid(480, 200, 300, 300, 100, 100, 0x543f13, 0, 0x574f5c, 1);
    this.grid.setDepth(2);


    // PLOT
    // Creates the nine individual planting plots.
    this.plot1 = new Plot(this, 380, 200);
    this.plot2 = new Plot(this, 480, 200);
    this.plot3 = new Plot(this, 580, 200);

    this.plot4 = new Plot(this, 380, 100);
    this.plot5 = new Plot(this, 480, 100);
    this.plot6 = new Plot(this, 580, 100);

    this.plot7 = new Plot(this, 380, 300);
    this.plot8 = new Plot(this, 480, 300);
    this.plot9 = new Plot(this, 580, 300);

    // Stores all nine plots in an array.
    // This makes it easier to check which plot a seed is dropped onto.
    this.plots = [
        this.plot1,
        this.plot2,
        this.plot3,
        this.plot4,
        this.plot5,
        this.plot6,
        this.plot7,
        this.plot8,
        this.plot9
    ];


    // CROP & SEEDS
    this.crops = []; // Stores crop objects in an array.
    this.newSeeds = []; // Stores newly created seeds in an array.

    // Creates seeds based on their type and adds them to the garden.
    this.addSeed = (type) =>
    {
        const seed = Seed.createSeed(this, type);

        if (seed)
        {
            // Makes the newly created seed draggable.
            makeDraggable(seed.circle, this);

            // CROP INFORMATION
            // Displays information about a seed when the player clicks on it.
            seed.circle.on("pointerdown", () => {
                let infoImg;

                // Removes the previous crop information image if one is already displayed.
                if (this.cropInfoText) {
                    this.cropInfoText.destroy();
                }

                // Selects the information image that matches the clicked seed type.
                if (seed.circle.type === "1") {
                    infoImg = "TxtSage";
                } 
                else if (seed.circle.type === "2") {
                    infoImg = "TxtThyme";
                } 
                else if (seed.circle.type === "3") {
                    infoImg = "TxtMugwort";
                }
                else if (seed.circle.type === "4") {
                    infoImg = "TxtHemlock";
                }   
                else if (seed.circle.type === "5") {
                    infoImg = "TxtYarrow";
                }
                else if (seed.circle.type === "6") {
                    infoImg = "TxtFairyCup";
                }
                else
                {
                    return; // Stops if the seed type does not match any available crop.
                }

                // Creates the crop information image near the bottom of the garden.
                this.cropInfoText = this.add.image(480, 420, infoImg);
                this.cropInfoText.setDepth(10); // Places the information above other objects.

                // Adjusts the image size depending on the selected crop.
                if  (seed.circle.type === "6") {
                    this.cropInfoText.setDisplaySize(550, 100);
                }
                else
                {
                    this.cropInfoText.setDisplaySize(500, 100);
                }
            });
        }
    };

    // Creates the seed bank background.
    this.seedBank = this.add.image(100, 200, "SeedBank");
    this.seedBank.setDisplaySize(125, 175);
    this.seedBank.setDepth(1);


    // TEXT
    // Creates the counters that display how many of each crop the player has harvested.
    this.type1Text = new CropCount(this, 145, 530, "0", 0);
    this.type2Text = new CropCount(this, 240, 530, "0", 1);
    this.type3Text = new CropCount(this, 370, 530, "0", 2);
    this.type4Text = new CropCount(this, 510, 530, "0", 3);
    this.type5Text = new CropCount(this, 640, 530, "0", 4);
    this.type6Text = new CropCount(this, 780, 530, "0", 5);

    // Creates the magic level display. It starts invisible.
    this.magicBar = new MagicBar(this, 100, 50, "Magic: 0");


    // WALLET
    // Creates the player's wallet display.
    this.wallet = new Wallet(this, 885, 40);

    // Updates the wallet display whenever the Garden scene resumes.
    this.events.on("resume", () => {
        this.wallet.update();
    });


    // FAMILIARS
    this.familiars = []; // Stores all active familiars in an array.

    this.planterCreated = false; // Tracks whether the planter familiar has been created.
    this.watererCreated = false; // Tracks whether the waterer familiar has been created.

    // Creates the first familiar, which wanders around the garden.
    this.familiars.push (new Familiar(this, 700, 350, "wanderer", 3));


    // INVENTORY
    // Creates the inventory background at the bottom of the screen.
    this.inventory = this.add.image(480, 525, "Inventory");
    this.inventory.setDisplaySize(800, 100);
    this.inventory.setDepth(1);


    // BUTTONS
    // Creates the button that opens the shop scene.
    this.shopBtn = new Button(this, 85, 400, 150, 50, "shop", null, "Shop", "ShopOn");

    // Creates the button that opens the option and information widget.
    this.optionBtn = new Button(this, 40, 40, 50, 50, "option", null, "Info", "InfoOn");

    // Tracks whether the NPC button is currently available.
    this.npcBtnAvailable = false;

    // Creates the button used to call an NPC into the garden.
    this.npcButton = new Button(this, 930, 400, 50, 50, "NPC", null, "CallNPC", "CallNPCOn");
    this.npcButton.image.visible = false; // Hides the button when the scene first starts.

    // Waits five seconds before making the NPC button visible.
    this.time.delayedCall(5000, () => {
        this.npcBtnAvailable = true;
        this.npcButton.image.visible = true;
        this.npcButton.NPCBtnState(); // Updates the button's appearance and interaction state.
    });


    // NPC
    this.npcs = []; // Stores the NPCs currently visiting the garden.
    this.npcBtnAvailable = true;

    // Tracks how many times each NPC has been rejected or left without buying.
    this.angryNPCCounts = {
        Bunny: 0,
        Cat: 0,
        Cryptid: 0,
        Demon: 0,
        Doctor: 0,
        Elk: 0,
        Ent: 0,
        Ghost: 0,
        Golemn: 0,
        Shroom: 0,
        Slime: 0,
        Wizard: 0
    };
}


// UPDATE
// Runs continuously while the Garden scene is active.
function update(time, delta)
{
    // ACCESS SEEDS
    // Reference: https://docs.phaser.io/api-documentation/class/data-datamanager

    // Gets the list of seeds waiting to be created from the game's registry.
    const pendingSeeds = this.game.registry.get("pendingSeeds") || [];

    // Checks whether there are any seeds waiting to be added.
    while (pendingSeeds.length > 0)
    {
        const type = pendingSeeds.shift(); // Removes the next seed type from the list.
        console.log("Creating seed:", type);
        this.addSeed(type); // Creates the seed in the garden.
    }


    // FAMILIAR UPDATES
    // Updates the movement and behaviour of each familiar.
    if (this.familiars) {
        this.familiars.forEach(familiar => {
            familiar.update(time, delta);
        });
    }


    // CROP LSYSTEM UPDATE
    // Updates the growth animation of every planted crop.
    this.crops.forEach(crop => {
        if (crop.plant) {
            crop.plant.update(delta);
        }
    });
}


// SEEDS
// Creates a seed and makes it draggable.
function addSeed(type)
{
    const seed = Seed.createSeed(this, type);

    if (seed) 
    {
        makeDraggable(seed.circle, this);
    }
}


// DRAGGING + CROP BEHAVIOUR
// References:
// https://youtu.be/jWglIBp4usY?si=ewJsWkuTyCx2tdrG
// https://youtu.be/mWaLFYbLWIk?si=Mu9LVW4tv0-V9yNH

// Makes a seed draggable and manages its planting, growth, watering, and harvesting.
function makeDraggable(gameObject, scene, enableLogs = false) 
{
    // CROP GROWTH VARIABLES
    let growthStage = 0; // Tracks the current growth stage of the crop.
    let planted = false; // Tracks whether the seed has been planted.
    let fullyGrown = false; // Tracks whether the crop is ready to harvest.
    let plantedPlot = null; // Stores the plot occupied by this crop.
    let familiarWatering = false; // Tracks whether a familiar is currently watering the crop.

    gameObject.setInteractive(); // Allows the seed or crop to receive pointer input.

    // PUBLIC STATE FOR FAMILIARS TO CHECK
    // These properties allow familiar objects to check the crop's current state.
    gameObject.isPlanted = false;
    gameObject.isBeingCarried = false;
    gameObject.isHarvested = false;
    gameObject.isFullyGrown = false;
    gameObject.harvestCrop = harvestCrop; // Makes the harvesting function accessible to familiars.


    // DEBUG
    // Displays messages in the console when debugging is enabled.
    function log(message)
    {
        if (enableLogs)
        {
            console.log(message);
        }
    };


    // FAMILIAR PLANTING FUNCTION
    // Allows a planter familiar to plant a seed in an available plot.
    gameObject.plantInPlot = function(plot) {
        // Stops the function if the seed is already planted or the plot is occupied.
        if (planted || plot.occupied) {
            return false;
        }

        // Moves the seed to the center of the selected plot.
        gameObject.setPosition(plot.x, plot.y);

        plot.occupied = true; // Marks the plot as occupied.
        plantedPlot = plot; // Remembers which plot contains this crop.

        // Updates the crop's growth state.
        planted = true;
        fullyGrown = false;
        growthStage = 1;

        // Updates the public state so familiars can identify the crop as planted.
        gameObject.isPlanted = true;
        gameObject.isHarvested = false;
        gameObject.isFullyGrown = false;

        // Hides the original seed sprite after planting.
        gameObject.setVisible(false);

        // Creates the L-System that generates the plant's visual growth.
        this.plant = new LSystem(scene, plot.x, plot.y, {
            len: 4, // Sets the initial branch length.
            ang: 25, // Sets the angle between branches.
            type: Number(gameObject.type) // Passes the crop type to the L-System.
        });

        // CONNECT L-SYSTEM TO CROP GROWTH AND HARVESTING
        // Updates the crop's state when the L-System finishes growing.
        gameObject.plant.onFullyGrown = () => {
            fullyGrown = true;
            gameObject.isFullyGrown = true;
        };

        // Connects the L-System's harvesting event to the harvesting function.
        gameObject.plant.onHarvest = harvestCrop;

        // Generates the first stage of plant growth.
        gameObject.plant.grow();

        return true; // Confirms that the seed was successfully planted.
    };


    // FAMILIAR WATERING FUNCTION
    // Allows a waterer familiar to advance the crop's growth.
    gameObject.waterCrop = function() {
        // Stops watering if the crop is not planted, is fully grown, or is already being watered.
        if (!planted || fullyGrown || familiarWatering) {
            return false;
        }

        familiarWatering = true; // Marks the crop as currently being watered.

        growthStage++; // Advances the crop's growth stage.
        gameObject.plant.grow(); // Tells the L-System to generate the next growth stage.

        familiarWatering = false; // Allows the crop to be watered again.

        // Checks whether the crop has reached the final growth stage.
        if (growthStage >= 5) {
            fullyGrown = true;
            gameObject.isFullyGrown = true;
        }

        return true; // Confirms that the crop was successfully watered.
    };


    // HARVESTING FUNCTION
    // Removes a fully grown crop and updates the player's progress.
    function harvestCrop() {
        // Prevents harvesting before the crop has fully grown.
        if (!fullyGrown) {
            return;
        }

        gameObject.plant.destroy(); // Removes the L-System plant from the scene.
        gameObject.plant = null; // Clears the reference to the destroyed plant.

        gameObject.setVisible(false); // Hides the original seed image.
        gameObject.disableInteractive(); // Prevents further interaction with the harvested seed.

        // FREES THE PLOT AFTER HARVESTING
        if (plantedPlot) {
            plantedPlot.occupied = false; // Makes the plot available for another seed.
            plantedPlot = null; // Clears the stored plot reference.
        }

        // RESET STATES
        // Resets the crop so its state no longer indicates that it is growing.
        planted = false;
        fullyGrown = false;
        gameObject.isPlanted = false;
        gameObject.isFullyGrown = false;
        growthStage = 0;
        gameObject.isHarvested = true; // Marks the crop as harvested.


        // UPDATE MAGIC
        // Increases the player's magic level whenever a crop is harvested.
        scene.magicCount++;
        scene.magicBar.text.setText("Magic: " + scene.magicCount);

        // CALLS PLANTER FAMILIAR
        // Creates a planter familiar when the player reaches 10 magic points.
        if (scene.magicCount >= 10 && !scene.planterCreated) {
            scene.planterCreated = true;
            scene.familiars.push(new Familiar(scene, 700, 50, "planter", 1));
        }

        // CALLS WATERER FAMILIAR
        // Creates a waterer familiar when the player reaches 20 magic points.
        if (scene.magicCount >= 20 && !scene.watererCreated) {
            scene.watererCreated = true;
            scene.familiars.push(new Familiar(scene, 700, 50, "waterer", 2));
        }


        // HARVESTING + INCREASE COUNT
        // Converts the crop type into a number so it can be used by the crop counter.
        const type = Number(gameObject.type);

        if (type >= 1 && type <= 6)
        {
            CropCount.add(type - 1, 1); // Adds one to the matching crop counter.
            scene[`type${type}Text`].update(); // Refreshes the displayed crop count.
        }

        console.log("Crop harvested!"); // Displays a debugging message in the console.
    }


    // ONDRAG FUNCTION
    // Moves the seed or crop along with the player's pointer while dragging.
    function onDrag(pointer, dragObject, dragX, dragY) 
    {
        log(`[makeDraggable:onDrag] invoked for game object: ${gameObject.name}`);

        // Makes sure this function only moves the object it was created for.
        if (dragObject !== gameObject) {
            return;
        }

        // Prevents the player from moving a planted crop while it is still growing.
        if(planted && !fullyGrown){
            return;
        };

        // Updates the object's position to follow the pointer.
        gameObject.setPosition(dragX, dragY);
    }


    // GROW FRUIT
    // Uses a tween to gradually increase the size of a crop.
    function growFruit() {
        growthStage++; // Advances the crop's growth stage.

        // Animates the crop by increasing its scale over time.
        // Reference: https://docs.phaser.io/api-documentation/class/tweens-tweenmanager
        scene.tweens.add({
            targets: gameObject,
            scale: gameObject.scale + 1.5,
            duration: 5000, // Sets the animation duration to five seconds.
            ease: "Sine.easeInOut", // Makes the animation start and finish smoothly.

            // Runs after the growth animation finishes.
            onComplete: () => {
                familiarWatering = false;

                // Allows the crop to grow again when the player clicks it.
                if (growthStage < 3) { // Checks whether the crop has reached its maximum growth stage.
                    gameObject.once("pointerdown", () => {
                        growFruit();
                    });
                } 

                // Allows the player to harvest the crop once it is fully grown.
                else {
                    fullyGrown = true;
                    gameObject.isFullyGrown = true;
                    gameObject.once("pointerdown", harvestCrop);
                }
            }
        });
    }


    // STOPDRAG FUNCTION
    // Runs when the player releases a dragged seed or crop.
    function stopDrag(pointer) 
    {
        log(`[makeDraggable:stopDrag] invoked for game object: ${gameObject.name}`);

        // FIND PLOT CONTAINING CROP
        // Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find

        // Searches the plots array for a plot containing the dropped object's position.
        const plot = scene.plots.find(plot =>
            plot.contains(gameObject.x, gameObject.y)
        );

        // DEBUG
        // Checks whether the seed was dropped in a valid and available plot.
        if (!plot) {
            console.log("Crop was not dropped over a plot.");
        }
        else if (plot.occupied) {
            console.log("This plot is already occupied.");
        }
        else if (planted) {
            console.log("This crop is already planted.");
        }
        else {
            // PLANT SEED
            // Moves the seed to the center of the plot and starts its growth.
            gameObject.plantInPlot(plot);

            // Stops a planter familiar from continuing to carry a seed after it has been planted.
            scene.familiars.forEach(familiar => {
                if (familiar.type === "planter" &&
                    familiar.task &&
                    familiar.task.crop === gameObject) {

                    gameObject.isBeingCarried = false;
                    familiar.task = null;
                    familiar.destination(); // Gives the familiar a new destination.
                }
            });
        }    

        // INTERACTIONS
        // Reconnects the pointer events after the drag ends.
        gameObject.on(Phaser.Input.Events.POINTER_DOWN, startDrag);
        gameObject.off(Phaser.Input.Events.POINTER_UP, stopDrag);
        gameObject.off(Phaser.Input.Events.POINTER_MOVE, onDrag);

        // Allows the player to drag a crop again when it is fully grown.
        if (fullyGrown)
        {
            gameObject.on(Phaser.Input.Events.POINTER_DOWN, startDrag);
        }
    }


    // STARTDRAG FUNCTION
    // Runs when the player begins interacting with the seed or crop.
    function startDrag() {
        // Prevents the player from moving a planted crop that has not finished growing.
        if (planted && !fullyGrown) {
            return;
        }

        log(`[makeDraggable:startDrag] invoked for game object: ${gameObject.name}`);
    }

    // LISTENS FOR CLICKS
    // Reference: https://docs.phaser.io/api-documentation/namespace/input-events

    scene.input.setDraggable(gameObject); // Allows Phaser to drag the game object.

    // Calls onDrag while the object is being dragged.
    scene.input.on(Phaser.Input.Events.DRAG, onDrag);

    // Calls stopDrag when the player releases the dragged object.
    scene.input.on(Phaser.Input.Events.DRAG_END, (pointer, dragObject) => { 
        if (dragObject === gameObject) {
            stopDrag(pointer);
        }
    });
}


// CLASS SCRIPTS
// Makes the Familiar class accessible globally.
window.Familiar = Familiar; // Familiar