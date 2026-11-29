
// IMPORTS

// Import the Button class to create interactive buttons.
import Button from "../Button.js";

// Import the Wallet class to display and manage the player's money.
import Wallet from "../Wallet.js";

// Import the NPC class.
import NPC from "../NPC.js";


export default class Shop extends Phaser.Scene {

    constructor() {
        // Give this scene the key "Shop" so Phaser can identify it.
        super({ key: "Shop" });
    }

    // LOAD IMAGES BEFORE THE SCENE STARTS
    preload()
    {
        // SHOP BACKGROUND
        // Load the background image used in the shop scene.
        this.load.image('ShopBG', 'Images/Background/ShopBG.png');

        // SELLER SPRITE
        // Load the image of the NPC who represents the shop seller.
        this.load.image('Seller', 'Images/NPC/Seller.png');

        // SHOP FRAME
        // Load the frame image that appears behind the shop buttons.
        this.load.image('ShopFrame', 'Images/Container/ShopFrame.png');

        // HOME BUTTON
        // Load the normal and hover images for returning to the garden.
        this.load.image('Home', 'Images/Button/Home.png');
        this.load.image('HomeOn', 'Images/Button/HomeOn.png');

        // SEED BUTTONS
        // Each seed has a normal image and a hover image.

        // SAGE
        this.load.image('Sage', 'Images/Button/Sage.png');
        this.load.image('SageOn', 'Images/Button/SageOn.png');
        
        // THYME
        this.load.image('Thyme', 'Images/Button/Thyme.png');
        this.load.image('ThymeOn', 'Images/Button/ThymeOn.png');

        // MUGWORT
        this.load.image('Mugwort', 'Images/Button/Mugwort.png');
        this.load.image('MugwortOn', 'Images/Button/MugwortOn.png');

        // HEMLOCK
        this.load.image('Hemlock', 'Images/Button/Hemlock.png');
        this.load.image('HemlockOn', 'Images/Button/HemlockOn.png');

        // YARROW
        this.load.image('Yarrow', 'Images/Button/Yarrow.png');
        this.load.image('YarrowOn', 'Images/Button/YarrowOn.png');

        // FAIRY CUP
        this.load.image('FairyCup', 'Images/Button/FairyCup.png');
        this.load.image('FairyCupOn', 'Images/Button/FairyCupOn.png');
    }


    // CREATE THE SHOP SCENE
    create() {

        // BACKGROUND
        // Add the shop background image at the centre of the screen.
        this.shopBG = this.add.image(480, 300, "ShopBG");

        // Resize the background to fit the 960 x 600 game screen.
        this.shopBG.setDisplaySize(960, 600);

        // Set the background depth to 0 so it appears behind other objects.
        this.shopBG.setDepth(0);


        // SHOP FRAME
        // Add the shop frame at the centre of the screen.
        this.shopFrame = this.add.image(480, 300, "ShopFrame");

        // Set the frame's size to 500 x 300 pixels.
        this.shopFrame.setDisplaySize(500, 300);

        // Set its depth to 1 so it appears above the background.
        this.shopFrame.setDepth(1);


        // TEXT
        // Display the shop title near the top of the screen.
        this.add.text(480, 100, "Shop", 
            { 
                fontFamily: "Silkscreen",
                fontSize: "60px", 
                fill: "#A89FB5" 
            }
        ).setOrigin(0.5); // Centre the text around its position.


        // BUTTONS

        // GARDEN BUTTON
        // Create a button that allows the player to return to the garden.
        // "garden" identifies the action associated with this button.
        // "Home" is the normal image and "HomeOn" is the hover image.
        this.MenuBtn = new Button(this, 100, 50, 150, 50, "garden", null, "Home", "HomeOn");


        // WALLET
        // Create the wallet at position (885, 40).
        // The Wallet class handles displaying the player's money.
        this.wallet = new Wallet(this, 885, 40);


        // PURCHASE SEEDS

        // Create an empty array to store all the seed purchase buttons.
        this.buySeeds = [];

        // SAGE BUTTON
        // Add the Sage purchase button to the array.
        this.buySeeds.push(new Button(this, 355, 210, 200, 50, "seed1", null, "Sage", "SageOn")); // seed 1

        // THYME BUTTON
        this.buySeeds.push(new Button(this, 355, 300, 200, 50, "seed2", null, "Thyme", "ThymeOn")); // seed 2

        // MUGWORT BUTTON
        this.buySeeds.push(new Button(this, 355, 390, 200, 50, "seed3", null, "Mugwort", "MugwortOn")); // seed 3

        // HEMLOCK BUTTON
        this.buySeeds.push(new Button(this, 605, 210, 200, 50, "seed4", null, "Hemlock", "HemlockOn"));

        // YARROW BUTTON
        this.buySeeds.push(new Button(this, 605, 300, 200, 50, "seed5", null, "Yarrow", "YarrowOn"));

        // FAIRY CUP BUTTON
        this.buySeeds.push(new Button(this, 605, 390, 200, 50, "seed6", null, "FairyCup", "FairyCupOn"));


        // UNLOCKABLE SEEDS

        // Check the player's yesCount value in the registry.
        // If it is below 5, the last three seed buttons are hidden.
        // The "|| 0" means that if yesCount has no value, it uses 0 instead.
        // if ((this.registry.get("yesCount") || 0) < 5)
        // {
        //     // Start at index 3 and go through index 5.
        //     // These are the Hemlock, Yarrow, and Fairy Cup buttons.
        //     for (let i = 3; i < 6; i++)
        //     {
        //         // Hide each of the three buttons until they are unlocked.
        //         this.buySeeds[i].image.setVisible(false);

        //     }
        // }
    }
}
