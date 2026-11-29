export default class Seeds 
{
    // Creates a seed object using its scene, position, and type.
    constructor (scene, x, y, type)
    {
        this.scene = scene;
        this.type = type;
        let image;

        // Assigns an image to the seed based on its type.
        // These images can later be replaced with individual sprites.
        if (type === "1")
        {
           image = "SeedSage";
        }
        else if (type === "2")
        {
           image = "SeedThyme";
        }
        else if (type === "3")
        {
            image = "SeedMugwort";
        }
        else if (type === "4")
        {
            image = "SeedHemlock";
        }  
        else if (type === "5")
        {
            image = "SeedYarrow";
        }   
        else if (type === "6")
        {
            image = "SeedFairyCup";
        }

        // Creates the seed image at the given x and y coordinates.
        this.circle = scene.add.image(x, y, image);

        this.circle.setDisplaySize(20, 20); // Sets the seed's width and height.
        this.circle.setInteractive(); // Allows the player to interact with the seed.
        this.circle.setDepth(5); // Places the seed above objects with a lower depth.

        // Stores the seed type directly on the image so other scripts can identify it.
        this.circle.type = type;
    };

    // Creates a seed based on its type and assigns its position in the garden.
    static createSeed(garden, type, x, y) 
    {
        // Assigns a different starting position to each seed type.
        if (type === "1")
        {
            x = 75;
            y = 150;
        }
        else if (type === "2")
        {
            x = 75
            y = 200;
        }
        else if (type === "3")
        {
            x = 75; 
            y = 250;
        }
        else if (type === "4")
        {
            x = 125; 
            y = 150;
        }   
        else if (type === "5")
        {
            x = 125;
            y = 200;
        }   
        else if (type === "6")
        {
            x = 125;
            y = 250;
        }
        else
        {
            // Stops the function if the seed type is not recognized.
            return null;
        }

        // Creates a new seed using the garden scene and its assigned position.
        const seed = new Seeds(garden, x, y, type);

        // Adds the seed's image to the garden's crop list.
        garden.crops.push(seed.circle);

        // Returns the seed object so it can be used elsewhere.
        return seed;
    }

}