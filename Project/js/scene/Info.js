// INTRO MENU

// IMPORTS
// Import the reusable Button class to create interactive menu buttons.
import Button from "../Button.js";

// Create the Info scene, which displays the game's introduction and instructions.
export default class Menu extends Phaser.Scene {

    constructor() {
        // Call the Phaser.Scene constructor and assign a unique key to this scene.
        // Other scenes can use this key to launch, pause, or stop this scene.
        super({ key: "Info" });
    }


    // LOAD IMAGES BEFORE THE SCENE STARTS
    preload()
    {
        // Load the introduction background image.
        this.load.image('Introduction', 'Images/Background/Introduction.png');

        // Load the Play button's normal and hover images.
        this.load.image('Play', 'Images/Button/Play.png');
        this.load.image('PlayOn', 'Images/Button/PlayOn.png');  

        // Load the Menu button's normal and hover images.
        this.load.image('Menu', 'Images/Button/Menu.png');
        this.load.image('MenuOn', 'Images/Button/MenuOn.png');  
    }


    // CREATE THE INTRODUCTION SCREEN
    create() {

        // BACKGROUND
        // Add the introduction background image at the centre of the screen.
        // this.add.image() creates and adds an image Game Object to the scene.
        this.IntroBG = this.add.image(480, 300, "Introduction");

        // Resize the background to fit the 960 x 600 game screen.
        this.IntroBG.setDisplaySize(960, 600);

        // Set the background's depth so it appears behind the other elements.
        this.IntroBG.setDepth(1);

        // Add the main title to the screen.
        // The first two values determine its x and y position.
        // The object inside {} controls the text's appearance.
        this.title = this.add.text(480, 60, "Welcome to Blackbriar Grove!", 
            { 
                fontFamily: "Silkscreen",
                fontSize: "40px", 
                fill: "#1A1E29",
                align: "center",
                wordWrap: { width: 500}
            }
        );

        // Set the title's origin to its centre.
        // This makes the text align around its position instead of starting there.
        this.title.setOrigin(.5);

        // Set the title's depth.
        this.title.setDepth(1);

        
        // INTRO TEXT
        // Store the introduction message in a variable.
        // The + operator joins the two strings together.
        let introText = 
            "You're a herbalist, and the residents of Blackbriar Grove are counting on you! " +
            "Grow magical plants, help your customers, and turn your little garden into a thriving herbal shop.";

        // Display the introduction message.
        this.intro = this.add.text(180, 135, introText,
            {
                fontFamily: "Silkscreen",
                fontSize: "16px",
                fill: "#2E2A3B",
                align: "center",
                wordWrap: { width: 650 }
            }
        );

        // Set the introduction text's depth.
        this.intro.setDepth(1);


        // GROW YOUR GARDEN
        // Add a heading describing the garden gameplay.
        this.gardenTitle = this.add.text(180, 230, "GROW YOUR GARDEN", 
        {
            fontFamily: "Silkscreen",
            fontSize: "15px",
            fontStyle: "bold",
            fill: "#2E2A3B"
        });

        // Display the instructions for buying, planting and harvesting crops.
        // \n creates a new line between each instruction.
        this.gardenGoal = this.add.text(180, 250,
            "- Buy seeds at the shop.\n" +
            "- Plant and grow your seeds.\n" +
            "- Harvest your crops!",
            {
                fontFamily: "Silkscreen",
                fontSize: "14px",
                fill: "#4B3B59",
                align: "left",
                wordWrap: { width: 300 },
                lineSpacing: 5
            }
        );

        // Set the depth of the heading and its instructions.
        this.gardenTitle.setDepth(1);
        this.gardenGoal.setDepth(1);


        // MEET YOUR FAMILIARS
        // Add a heading introducing the familiar system.
        this.familiarTitle = this.add.text(500, 230, "MEET YOUR FAMILIARS", 
        {
            fontFamily: "Silkscreen",
            fontSize: "14px",
            fontStyle: "bold",
            fill: "#2E2A3B"
        });

        // Display instructions explaining how familiars help the player.
        this.familiarGoal = this.add.text(500, 250,
                "- Unlock familiars as your harvest crops.\n" +
                "- They'll plant seeds and water crops.\n" +
                "- Pet them so they don't leave!",
            {
                fontFamily: "Silkscreen",
                fontSize: "14px",
                fill: "#4B3B59",
                align: "left",
                wordWrap: { width: 300 },
                lineSpacing: 5
            }
        );

        // Set the depth of the heading and its instructions.
        this.familiarTitle.setDepth(1);
        this.familiarGoal.setDepth(1);


        // HELP YOUR CUSTOMERS
        // Add a heading introducing the customer system.
        this.customerTitle = this.add.text(180, 385, "HELP YOUR CUSTOMERS", 
        {
            fontFamily: "Silkscreen",
            fontSize: "14px",
            fontStyle: "bold",
            fill: "#2E2A3B"
        });

        // Display instructions explaining how to serve customers and earn money.
        this.customerGoal = this.add.text(180, 405,
                "- Fulfill customer requests.\n" +
                "- Sell crops to earn money for seeds!",
            {
                fontFamily: "Silkscreen",
                fontSize: "14px",
                fill: "#4B3B59",
                align: "left",
                wordWrap: { width: 300 },
                lineSpacing: 5
            }
        );

        // Set the depth of the heading and its instructions.
        this.customerTitle.setDepth(1);
        this.customerGoal.setDepth(1);


        // WATCH YOUR REPUTATION
        // Add a heading introducing the reputation system.
        this.reputationTitle = this.add.text(500, 385, "WATCH YOUR REPUTATION!", 
        {
            fontFamily: "Silkscreen",
            fontSize: "14px",
            fontStyle: "bold",
            fill: "#2E2A3B"
        });

        // Display instructions explaining how customer satisfaction affects visits.
        this.reputationGoal = this.add.text(500, 405,
                "- Keep customers happy.\n" +
                "- Disappoint them too often, and they'll stop visiting!",
            {
                fontFamily: "Silkscreen",
                fontSize: "14px",
                fill: "#4B3B59",
                align: "left",
                wordWrap: { width: 300 },
                lineSpacing: 5
            }
        );

        // Set the depth of the heading and its instructions.
        this.reputationTitle.setDepth(1);
        this.reputationGoal.setDepth(1);


        // FINAL MESSAGE
        // Display a final message encouraging the player to start the game.
        this.finalGoal = this.add.text(180, 490,
            "NOW, GET PLANTING! BLACKBRIAR GROVE IS COUNTING ON YOU!",
            {
                fontFamily: "Silkscreen",
                fontSize: "16px",
                fill: "#2E2A3B",
                align: "center",
                wordWrap: { width: 650 }
            }
        );

        // Set the final message's depth.
        this.finalGoal.setDepth(1);


        // BUTTONS
        // Create the Play button.
        // Its position is (480, 535), with a size of 125 x 40.
        // "return" identifies the button action in the Button class.
        // "Play" is its normal image and "PlayOn" is its hover image.
        this.StartGame = new Button(this, 480, 535, 125, 40, "return", null, "Play", "PlayOn");

        // Create the Menu button.
        // Its position is (60, 35), with a size of 100 x 50.
        // "menu" identifies the button action in the Button class.
        // "Menu" is its normal image and "MenuOn" is its hover image.
        this.Info = new Button(this, 60, 35, 100, 50, "menu", null, "Menu", "MenuOn");
    }
}