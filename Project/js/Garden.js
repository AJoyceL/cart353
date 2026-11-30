// IMPORTS

// Import the scenes used by the game.
import Shop from "./scene/Shop.js";
import Menu from "./scene/Menu.js";
import Info from "./scene/Info.js";

// Import the classes used to manage the garden systems.
import Wallet from "./Wallet.js";
import Seed from "./Seed.js";
import CropCount from "./CropCount.js";
import LSystem from "./LSystem.js";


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
        this.x = x; // Stores the plot's horizontal position.
        this.y = y; // Stores the plot's vertical position.

        // Tracks whether a crop has already been planted in this plot.
        this.occupied = false;

        // Creates a square representing the garden plot.
        this.rectangle = scene.add.rectangle(x, y, 100, 100, 0x7d7482);

        // Allows the plot to receive pointer input.
        this.rectangle.setInteractive();
    };

    // CHECK CENTER OF PLOT
    // Checks whether a given position is inside this plot's boundaries.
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


// MAGIC BAR CLASS
// Creates the text used to display the player's magic level.
class MagicBar
{
    constructor(scene, x, y, text)
    {
        // Creates the magic counter text at the given position.
        this.text = scene.add.text(x, y, text, {
            fontSize: "32px",
            fill: "#c9b5e5"
        });

        this.text.setOrigin(.5, .5); // Centers the text around its position.
        this.text.setAlpha(0); // Makes the magic counter invisible initially.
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
        autoCenter: Phaser.Scale.CENTER_BOTH // Centers the game on the screen.
    },

    physics:
    {
        default: "arcade", // Uses Phaser's Arcade Physics system.
        arcade:
        {
            gravity: { y: 0 }, // Disables vertical gravity.
            debug: true // Displays physics debugging information.
        }
    },

    // Lists all the scenes included in the game.
    scene:
    [
        Menu,
        {
            key: "Garden",
            init: init, // Runs when the Garden scene starts.
            preload: preload, // Loads the Garden scene's assets.
            create: create, // Creates the Garden scene's objects and systems.
            update: update // Runs continuously while the Garden scene is active.
        },
        Shop,
        Info
    ]
};

// Creates a new Phaser game using the configuration above.
const game = new Phaser.Game(config);


// PRELOAD
// Loads all images, audio, and other assets before the Garden scene begins.
function preload()
{
    // BACKGROUND
    // Loads the garden background image.
    this.load.image('GardenBG', 'Images/Background/GardenBG.png');


    // GARDEN PLOT
    // Loads the image used as the garden's background.
    this.load.image('Garden', 'Images/Container/Garden.png');


    // TUTORIAL
    // Loads the background image used for tutorial messages.
    this.load.image('Tutorial', 'Images/Container/Tutorial.png');


    // INVENTORY
    // Loads the inventory background image.
    this.load.image('Inventory', 'Images/Container/Inventory.png');


    // SHOP
    // Loads the normal and hover images for the shop button.
    this.load.image('Shop', 'Images/Button/Shop.png');
    this.load.image('ShopOn', 'Images/Button/ShopOn.png');


    // NPC
    // Loads the frame used for NPC dialogue.
    this.load.image('npcFrame', 'Images/Container/npcFrame.png');

    // Loads the normal and hover images for the NPC call button.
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
    // Loads the information button and its hover image.
    this.load.image('Info', 'Images/Button/Info.png');
    this.load.image('InfoOn', 'Images/Button/InfoOn.png');

    // Loads the options widget background.
    this.load.image('Option', 'Images/Container/Option.png');

    // Loads the exit button used to close the widget.
    this.load.image('Exit', 'Images/Button/Exit.png');
    this.load.image('ExitOn', 'Images/Button/ExitOn.png');

    // Loads the introduction button.
    this.load.image('Intro', 'Images/Button/Intro.png');
    this.load.image('IntroOn', 'Images/Button/IntroOn.png');

    // Loads the menu button.
    this.load.image('Menu', 'Images/Button/Menu.png');
    this.load.image('MenuOn', 'Images/Button/MenuOn.png');


    // WALLET
    // Loads the wallet background image.
    this.load.image('Money', 'Images/Container/Money.png');


    // SEEDS AND CROPS

    // Loads the seed bank background.
    this.load.image('SeedBank', 'Images/Container/SeedBank.png');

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


    // AUDIO
    // Loads the sound effects used throughout the game.
    this.load.audio('coin', 'Sound/Coin.wav');
    this.load.audio('pickup', 'Sound/Pickup.wav');
    this.load.audio('failure', 'Sound/Failure.wav');
    this.load.audio('ding', 'Sound/Ding.mp3');
    this.load.audio('fill', 'Sound/Fill.wav');
    this.load.audio('drip', 'Sound/Drip.wav');
    this.load.audio('sad', 'Sound/Sad.wav');
    this.load.audio('cut', 'Sound/Cut.wav');
    this.load.audio('happy', 'Sound/Happy.mp3');
    this.load.audio('huh', 'Sound/Huh.flac');
}


// INIT
// Sets up values that need to be initialized when the Garden scene starts.
function init()
{
    this.magicCount = 0; // Starts the player's magic level at zero.
}


// CREATE
// Creates the garden environment, objects, interface, and game systems.
function create()
{
    // BACKGROUND
    // Adds the garden background image.
    this.gardenBG = this.add.image(480, 300, "GardenBG");
    this.gardenBG.setDisplaySize(960, 600);
    this.gardenBG.setDepth(0); // Places the background behind other objects.


    // TUTORIAL
    // These flags track whether the planting and watering tutorials have appeared.
    // They prevent the same tutorial from appearing repeatedly.
    this.plantingTutorial = false;
    this.wateringTutorial = false;
    this.affectionTutorial = false;

    // Creates the first tutorial message shown when the garden starts.
    this.tutorial = this.add.image(480, 300, "Tutorial");
    this.tutorial.setDisplaySize(300, 120);
    this.tutorial.setDepth(200);

    this.tutorialText1 = this.add.text(480, 300,
        "Start by heading to the shop and purchase seeds.",
        {
            fontSize: "20px",
            fontFamily: "Silkscreen",
            color: "#1A1E29",
            align: "justify",
            wordWrap: { width: 240}
        }
    ).setDepth(201).setOrigin(.5);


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
    // This makes it easier to search for a plot when a seed is dropped.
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


    // CROPS AND SEEDS
    // Stores all crop objects currently in the garden.
    this.crops = [];


    // ADD SEED FUNCTION
    // Creates a seed and adds it to the garden.
    this.addSeed = (type) =>
    {
        // Create a seed object using the selected crop type.
        const seed = Seed.createSeed(this, type);

        // Continue only if the seed was successfully created.
        if (seed)
        {
            // Store the seed's original position.
            // This allows it to return to the seed bank if dropped in an invalid location.
            seed.circle.originalX = seed.circle.x;
            seed.circle.originalY = seed.circle.y;

            // Increase the counter when a new seed is purchased.
            this.seedCounts[type]++;
            this.seedCountTexts[type].setText(this.seedCounts[type]);

            // Make the new seed draggable by the player.
            makeDraggable(seed.circle, this);

            // CROP INFORMATION
            // Displays information about a seed when the player clicks it.
            seed.circle.on("pointerdown", () => {
                let infoImg;

                // Remove the previous crop information image, if one exists.
                if (this.cropInfoText) {
                    this.cropInfoText.destroy();
                }

                // Select the information image that matches the clicked seed.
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
                else {
                    // Stop if the seed type does not match an available crop.
                    return;
                }

                // Create the crop information image near the bottom of the garden.
                this.cropInfoText = this.add.image(480, 420, infoImg);
                this.cropInfoText.setDepth(10);

                // Remove the image after it has been visible for 10 seconds.
                this.time.delayedCall(10000, () => {
                    this.cropInfoText.destroy();
                });


                // Adjust the image size depending on the selected crop type.
                if (seed.circle.type === "6") {
                    this.cropInfoText.setDisplaySize(550, 100);
                }
                else {
                    this.cropInfoText.setDisplaySize(500, 100);
                }
            });
        }
    };


    // SEED BANK
    // Creates the background for the available seeds.
    this.seedBank = this.add.image(100, 200, "SeedBank");
    this.seedBank.setDisplaySize(125, 175);
    this.seedBank.setDepth(1);


    // SEED COUNTERS
    // Displays how many seeds of each type the player owns.
    this.seedCounts = {};
    this.seedCountTexts = {};

    // Stores the type and screen position for each seed counter.
    const seedCount = [
        { type: 1, x: 85, y: 150 },
        { type: 2, x: 85, y: 200 },
        { type: 3, x: 85, y: 250 },
        { type: 4, x: 135, y: 150 },
        { type: 5, x: 135, y: 200 },
        { type: 6, x: 135, y: 250 }
    ];

    // Loop through the list to create a counter for every seed type.
    seedCount.forEach(seed => {

        // Initialize each seed counter at zero.
        this.seedCounts[seed.type] = 0;

        // Create the text object that displays the current seed quantity.
        this.seedCountTexts[seed.type] = this.add.text(
            seed.x, seed.y, "0",
            {
                fontSize: "16px",
                fontFamily: "Silkscreen",
                color: "#1A1E29",
            }
        ).setOrigin(0.5).setDepth(10);
    });


    // CROP COUNTERS
    // Creates the counters showing how many of each crop the player has harvested.
    // The final number passed to each CropCount identifies its inventory type.
    this.type1Text = new CropCount(this, 145, 530, "0", 0);
    this.type2Text = new CropCount(this, 240, 530, "0", 1);
    this.type3Text = new CropCount(this, 370, 530, "0", 2);
    this.type4Text = new CropCount(this, 510, 530, "0", 3);
    this.type5Text = new CropCount(this, 640, 530, "0", 4);
    this.type6Text = new CropCount(this, 780, 530, "0", 5);

    // Creates the magic level display, which starts invisible.
    this.magicBar = new MagicBar(this, 100, 50, "Magic: 0");


    // WALLET
    // Creates the player's wallet display.
    this.wallet = new Wallet(this, 885, 40);

    // Refreshes the wallet display whenever the Garden scene resumes.
    // This event is triggered when the player returns from another scene, such as the Shop.
    this.events.on("resume", () => {
        this.wallet.update();

        // Check if the planting tutorial has already been shown.
        if (!this.plantingTutorial)
        {
            // Mark the tutorial as shown so it does not appear again.
            this.plantingTutorial = true;

            // Display instructions reminding the player to plant purchased seeds.
            this.tutorial1 = this.add.image(480, 415, "Tutorial");
            this.tutorial1.setDisplaySize(300, 120);
            this.tutorial1.setDepth(200);

            this.tutorialText2 = this.add.text(480, 415,
                "Drag and drop them into the garden plot!",
                {
                    fontSize: "20px",
                    fontFamily: "Silkscreen",
                    color: "#1A1E29",
                    align: "justify",
                    wordWrap: { width: 240 }
                }
            ).setDepth(201).setOrigin(.5);
        }
    });


    // FAMILIARS
    // Stores all active familiars in an array.
    this.familiars = [];

    // Tracks whether each special familiar has already been created.
    this.planterCreated = false;
    this.watererCreated = false;

    // Creates the first familiar, which wanders around the garden.
    this.familiars.push(new Familiar(this, 700, 350, "wanderer", 3));


    // INVENTORY
    // Creates the inventory background at the bottom of the screen.
    this.inventory = this.add.image(480, 525, "Inventory");
    this.inventory.setDisplaySize(800, 100);
    this.inventory.setDepth(1);


    // BUTTONS

    // Creates the button that opens the Shop scene.
    this.shopBtn = new Button(this, 85, 400, 150, 50, "shop", null, "Shop", "ShopOn");

    // Creates the button that opens the options and information widget.
    this.optionBtn = new Button(this, 40, 40, 50, 50, "option", null, "Info", "InfoOn");

    // Tracks whether the NPC button is currently available.
    this.npcBtnAvailable = false;

    // Creates the button used to call an NPC into the garden.
    this.npcButton = new Button(this, 930, 400, 50, 50, "NPC", null, "CallNPC", "CallNPCOn");

    // Hides the NPC button when the scene first starts.
    this.npcButton.image.visible = false;

    // Waits 20 seconds before making the NPC button visible.
    this.time.delayedCall(20000, () => {
        this.npcBtnAvailable = true;
        this.npcButton.image.visible = true;

        // Updates the button's appearance.
        this.npcButton.NPCBtnState();

        // Displays a tutorial explaining how NPC interactions work.
        this.tutorial3 = this.add.image(800, 200, "Tutorial");
        this.tutorial3.setDisplaySize(300, 200);
        this.tutorial3.setDepth(200);

        this.tutorialText4 = this.add.text(800, 200,
            "Careful when replying to residents.\n" +
            "Disapoint them too often and they'll stop visiting!",
            {
                fontSize: "20px",
                fontFamily: "Silkscreen",
                color: "#1A1E29",
                align: "justify",
                wordWrap: { width: 240}
            }
        ).setDepth(201).setOrigin(.5);

        // Remove the tutorial after five seconds.
        this.time.delayedCall(5000, () =>
        {
            // Remove the NPC tutorial once the player starts interacting with visitors.
            if (this.tutorial3) {
                this.tutorial3.destroy();
            }

            if (this.tutorialText4) {
                this.tutorialText4.destroy();
            }
        })
    });


    // NPC
    // Stores the NPCs currently visiting the garden.
    this.npcs = [];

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
    // ACCESS PURCHASED SEEDS
    // Reference: https://docs.phaser.io/api-documentation/class/data-datamanager

    // Gets the list of purchased seeds waiting to be created.
    // If the registry does not contain a list, use an empty array instead.
    const pendingSeeds = this.game.registry.get("pendingSeeds") || [];

    // Creates every seed waiting in the registry.
    while (pendingSeeds.length > 0)
    {
        // Removes the next seed type from the beginning of the list.
        const type = pendingSeeds.shift();

        console.log("Creating seed:", type);

        // Creates the seed in the garden.
        this.addSeed(type);
    }


    // FAMILIAR UPDATES
    // Updates the movement and behaviour of each familiar.
    if (this.familiars) {
        this.familiars.forEach(familiar => {
            familiar.update(time, delta);
        });
    }


    // CROP L-SYSTEM UPDATE
    // Updates the growth animation of every planted crop.
    this.crops.forEach(crop => {

        // Only update crops that currently have an L-System plant.
        if (crop.plant) {
            crop.plant.update(delta);
        }
    });
}


// DRAGGING AND CROP BEHAVIOUR
// References:
// https://youtu.be/jWglIBp4usY?si=ewJsWkuTyCx2tdrG
// https://youtu.be/mWaLFYbLWIk?si=Mu9LVW4tv0-V9yNH

// Makes a seed draggable and manages its planting, growth, watering, and harvesting.
function makeDraggable(gameObject, scene, enableLogs = false)
{
    // CROP GROWTH VARIABLES

    let growthStage = 0; // Tracks the crop's current growth stage.
    let planted = false; // Tracks whether the crop has been planted.
    let fullyGrown = false; // Tracks whether the crop is ready to harvest.
    let plantedPlot = null; // Stores the plot occupied by this crop.
    let familiarWatering = false; // Tracks whether a familiar is currently watering the crop.

    // Allows the seed or crop to receive pointer input.
    gameObject.setInteractive();


    // PUBLIC STATE FOR FAMILIARS
    // These properties allow familiars to check the crop's current state.
    gameObject.isPlanted = false;
    gameObject.isBeingCarried = false;
    gameObject.isHarvested = false;
    gameObject.isFullyGrown = false;

    // Makes the harvesting function accessible to familiars.
    gameObject.harvestCrop = harvestCrop;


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
    gameObject.plantInPlot = function(plot)
    {
        // Stop if the seed is already planted or the plot is occupied.
        if (planted || plot.occupied) {
            return false;
        }

        // Decrease the seed counter when the seed is planted.
        scene.seedCounts[gameObject.type]--;
        scene.seedCountTexts[gameObject.type].setText(
            scene.seedCounts[gameObject.type]
        );

        // Move the seed to the center of the selected plot.
        gameObject.setPosition(plot.x, plot.y);

        // Mark the plot as occupied and store it as this crop's plot.
        plot.occupied = true;
        plantedPlot = plot;

        // Update the crop's growth state.
        planted = true;
        fullyGrown = false;
        growthStage = 1;

        // Update the public state so familiars know the crop has been planted.
        gameObject.isPlanted = true;
        gameObject.isHarvested = false;
        gameObject.isFullyGrown = false;

        // Hide the original seed sprite after planting.
        gameObject.setVisible(false);

        // Create the L-System that generates the plant's visual growth.
        this.plant = new LSystem(scene, plot.x, plot.y, {
            len: 4, // Sets the initial branch length.
            ang: 25, // Sets the angle between branches.
            type: Number(gameObject.type) // Passes the crop type to the L-System.
        });

        // CONNECT L-SYSTEM TO CROP GROWTH AND HARVESTING

        // Update the crop's state when the L-System finishes growing.
        gameObject.plant.onFullyGrown = () => {
            fullyGrown = true;
            gameObject.isFullyGrown = true;
        };

        // Connect the L-System's harvest event to the harvesting function.
        gameObject.plant.onHarvest = harvestCrop;

        // Generate the first stage of plant growth.
        gameObject.plant.grow();

        // Play a sound when a familiar plants a seed.
        this.plantAudio = this.scene.sound.add('fill');
        this.plantAudio.play();

        // Confirm that the seed was successfully planted.
        return true;
    };


    // FAMILIAR WATERING FUNCTION
    // Allows a waterer familiar to advance the crop's growth.
    gameObject.waterCrop = function()
    {
        // Stop if the crop is not planted, is fully grown, or is already being watered.
        if (!planted || fullyGrown || familiarWatering) {
            return false;
        }

        // Mark the crop as currently being watered.
        familiarWatering = true;

        // Advance the crop's growth stage and update its L-System.
        growthStage++;
        gameObject.plant.grow();

        // Allow the crop to be watered again.
        familiarWatering = false;

        // Check whether the crop has reached its final growth stage.
        if (growthStage >= 5) {
            fullyGrown = true;
            gameObject.isFullyGrown = true;
        }

        // Confirm that the crop was successfully watered.
        return true;
    };


    // HARVESTING FUNCTION
    // Removes a fully grown crop and updates the player's progress.
    function harvestCrop()
    {
        // Prevent harvesting before the crop has fully grown.
        if (!fullyGrown) {
            return;
        }

        // Remove the L-System plant from the scene and clear its reference.
        gameObject.plant.destroy();
        gameObject.plant = null;

        // Hide the original seed image and prevent further interaction with it.
        gameObject.setVisible(false);
        gameObject.disableInteractive();


        // FREE THE PLOT
        // Make the plot available for another seed after harvesting.
        if (plantedPlot) {
            plantedPlot.occupied = false;
            plantedPlot = null;
        }


        // RESET CROP STATES
        // Reset the crop so it no longer appears to be growing.
        planted = false;
        fullyGrown = false;
        gameObject.isPlanted = false;
        gameObject.isFullyGrown = false;
        growthStage = 0;

        // Mark the crop as harvested.
        gameObject.isHarvested = true;


        // UPDATE MAGIC
        // Increase the player's magic level whenever a crop is harvested.
        scene.magicCount++;

        // Update the magic counter displayed on the screen.
        scene.magicBar.text.setText("Magic: " + scene.magicCount);


        // CREATE PLANTER FAMILIAR
        // Creates a planter familiar when the player reaches 20 magic points.
        if (scene.magicCount >= 20 && !scene.planterCreated) {
            scene.planterCreated = true;
            scene.familiars.push(new Familiar(scene, 700, 50, "planter", 1));
        }


        // CREATE WATERER FAMILIAR
        // Creates a waterer familiar when the player reaches 40 magic points.
        if (scene.magicCount >= 40 && !scene.watererCreated) {
            scene.watererCreated = true;
            scene.familiars.push(new Familiar(scene, 700, 50, "waterer", 2));
        }


        // UPDATE CROP INVENTORY
        // Converts the crop type into a number so it can be used by CropCount.
        const type = Number(gameObject.type);

        // Only update the inventory if the crop type is between 1 and 6.
        if (type >= 1 && type <= 6)
        {
            // Add one to the matching crop counter.
            // Subtracting 1 converts the crop type into a zero-based inventory index.
            CropCount.add(type - 1, 1);

            // Refresh the displayed crop count.
            scene[`type${type}Text`].update();
        }

        // Play a sound when the crop is harvested.
        this.cutCrop = this.scene.sound.add('cut');
        this.cutCrop.play();

        console.log("Crop harvested!");
    }


    // ONDRAG FUNCTION
    // Moves the seed or crop along with the player's pointer while dragging.
    function onDrag(pointer, dragObject, dragX, dragY)
    {
        log(`[makeDraggable:onDrag] invoked for game object: ${gameObject.name}`);

        // Make sure this function only moves the object it was created for.
        if (dragObject !== gameObject) {
            return;
        }

        // Prevent the player from moving a planted crop while it is still growing.
        if (planted && !fullyGrown) {
            return;
        }

        // Update the object's position to follow the pointer.
        gameObject.setPosition(dragX, dragY);
    }


    // STOPDRAG FUNCTION
    // Runs when the player releases a dragged seed or crop.
    function stopDrag(pointer)
    {
        log(`[makeDraggable:stopDrag] invoked for game object: ${gameObject.name}`);

        // FIND THE PLOT CONTAINING THE CROP
        // Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find

        // Search the plots array for a plot containing the dropped object's position.
        const plot = scene.plots.find(plot =>
            plot.contains(gameObject.x, gameObject.y)
        );


        // CHECK WHETHER THE DROP LOCATION IS VALID

        // If the object was not dropped inside a plot, return it to its original position.
        if (!plot) {
            console.log("Crop was not dropped over a plot.");

            // Returns seed to its original position.
            gameObject.setPosition(gameObject.originalX, gameObject.originalY);
        }
        // If the selected plot is occupied, return the seed to its original position.
        else if (plot.occupied) {
            console.log("This plot is already occupied.");

            // Returns seed to its original position.
            gameObject.setPosition(gameObject.originalX, gameObject.originalY);
        }
        // Prevent the player from planting a crop that is already planted.
        else if (planted) {
            console.log("This crop is already planted.");
        }
        else {
            // PLANT SEED
            // Moves the seed to the center of the plot and starts its growth.
            gameObject.plantInPlot(plot);

            // Removes the first tutorial when the player successfully plants a seed.
            if (scene.tutorial1) {
                scene.tutorial1.destroy();
            }

            if (scene.tutorialText2) {
                scene.tutorialText2.destroy();
            }

            // Check if the watering tutorial has already been shown.
            if (!scene.wateringTutorial)
            {
                // Mark the tutorial as shown so it does not appear again.
                scene.wateringTutorial = true;

                // Creates the second tutorial image.
                scene.tutorial2 = scene.add.image(800, 200, "Tutorial");
                scene.tutorial2.setDisplaySize(300, 120);
                scene.tutorial2.setDepth(200);

                // Creates the watering tutorial message.
                scene.tutorialText3 = scene.add.text(800, 200,
                    "Click to water and grow your crops",
                    {
                        fontSize: "20px",
                        fontFamily: "Silkscreen",
                        color: "#1A1E29",
                        align: "justify",
                        wordWrap: { width: 240 },
                        lineSpacing: 2
                    }
                ).setDepth(201).setOrigin(.5);
            }


            // FAMILIAR PLANTING CLEANUP
            // Stops a planter familiar from carrying a seed after it has been planted.
            scene.familiars.forEach(familiar => {
                if (familiar.type === "planter" &&
                    familiar.task &&
                    familiar.task.crop === gameObject) {

                    // Release the seed and clear the familiar's current task.
                    gameObject.isBeingCarried = false;
                    familiar.task = null;

                    // Give the familiar a new destination.
                    familiar.destination();
                }
            });
        }


        // RESTORE POINTER EVENTS
        // Reconnects pointer events after the drag ends.
        gameObject.on(Phaser.Input.Events.POINTER_DOWN, startDrag);
        gameObject.off(Phaser.Input.Events.POINTER_UP, stopDrag);
        gameObject.off(Phaser.Input.Events.POINTER_MOVE, onDrag);

        // Allows the player to drag the crop again once it is fully grown.
        if (fullyGrown)
        {
            gameObject.on(Phaser.Input.Events.POINTER_DOWN, startDrag);
        }
    }


    // STARTDRAG FUNCTION
    // Runs when the player begins interacting with the seed or crop.
    function startDrag()
    {
        // Prevents the player from moving a planted crop that has not finished growing.
        if (planted && !fullyGrown) {
            return;
        }

        log(`[makeDraggable:startDrag] invoked for game object: ${gameObject.name}`);
    }


    // DRAG INPUT EVENTS
    // Reference: https://docs.phaser.io/api-documentation/namespace/input-events

    // Allows Phaser to drag this game object.
    scene.input.setDraggable(gameObject);

    // Calls onDrag while the object is being dragged.
    scene.input.on(Phaser.Input.Events.DRAG, onDrag);

    // Calls stopDrag when the player releases the dragged object.
    // Checks the dragged object so this handler only affects its own game object.
    scene.input.on(Phaser.Input.Events.DRAG_END, (pointer, dragObject) => {
        if (dragObject === gameObject) {
            stopDrag(pointer);
        }
    });
}


// CLASS SCRIPTS
// Makes the Familiar class accessible through the global window object.
// This allows other scripts to create familiar objects using window.Familiar.
window.Familiar = Familiar;