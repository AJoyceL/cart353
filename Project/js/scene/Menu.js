
// INTRO MENU

// IMPORTS
// Import the reusable Button class to create interactive buttons.
import Button from "../Button.js";

// Create the Menu scene.
export default class Menu extends Phaser.Scene {

    constructor() {
        // Assign a unique key to this scene so Phaser can identify it.
        super({ key: "Menu" });
    }

    
    // LOAD IMAGES BEFORE THE SCENE STARTS
    preload()
    {
        // INTRO PAGE BUTTON
        // Load the normal and hover images for the Introduction button.
        this.load.image('Intro', 'Images/Button/Intro.png');
        this.load.image('IntroOn', 'Images/Button/IntroOn.png');

        // PLAY BUTTON
        // Load the normal and hover images for the Play button.
        this.load.image('Play2', 'Images/Button/Play2.png');
        this.load.image('Play2On', 'Images/Button/Play2On.png');
    }    


    // CREATE THE MAIN MENU
    create() {

        // BACKGROUND
        // Create a rectangle covering the entire 960 x 600 game screen.
        // 0xA89FB5 represents the background colour.
        // The final value (1) represents full opacity.
        this.background = this.add.rectangle(0, 0, 960, 600, 0xA89FB5, 1);

        // Set the rectangle's origin to its top-left corner.
        // This makes (0, 0) the starting position of the background.
        this.background.setOrigin(0, 0);

        // TITLE
        // Display the welcome title in the centre of the screen.
        this.title = this.add.text(480, 275, "welcome", 
            { 
                fontFamily: "Silkscreen",
                fontSize: "80px", 
                fill: "#1A1E29" 
            }
        );

        // Set the title's origin to its centre.
        // This keeps the title centred around its position (480, 275).
        this.title.setOrigin(.5);


        // BUTTONS

        // PLAY BUTTON
        // Create the Play button at position (480, 375).
        // Its size is 150 x 50 pixels.
        // "start" identifies the action associated with this button.
        // "Play2" is the normal image and "Play2On" is the hover image.
        this.StartGame = new Button(this, 480, 375, 150, 50, "start", null, "Play2", "Play2On");

        // INTRODUCTION BUTTON
        // Create the Introduction button at position (80, 50).
        // Its size is 100 x 50 pixels.
        // "info" identifies the action associated with this button.
        // "Intro" is the normal image and "IntroOn" is the hover image.
        this.Info = new Button(this, 80, 50, 100, 50, "info", null, "Intro", "IntroOn");
    }
}
