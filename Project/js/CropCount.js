
// CROP COUNT CLASS

export default class CropCount
{
    // Store the total amount of each crop type.
    // Each position in the array represents a different crop.
    // The starting value for every crop is 0.
    static counts = [0, 0, 0, 0, 0, 0];

    
    // Store the names of each crop type.
    // The order matches the positions in the counts array.
    static names = [
        "Sage",
        "Thyme",
        "Mugwort",
        "Hemlock",
        "Yarrow",
        "Fairy Cup"
    ];


    // CONSTRUCTOR
    // Create a text display showing the crop name and its quantity.
    // scene = the Phaser scene where the text will appear.
    // x, y = the position of the text.
    // text = the initial text to display.
    // type = identifies which crop this counter represents.
    constructor(scene, x, y, text, type) 
    {
        this.scene = scene;
        this.type = type;

        // Create the text object in the scene.
        this.text = scene.add.text(x, y, text, 
            {
                fontFamily: "Silkscreen",
                fontSize: "20px",
                fill: "#2E2A3B",
                align: "center",
                lineSpacing: "5"
            }
        );

        // Set the text's origin to its centre.
        this.text.setOrigin(.5, .5);

        // Set the depth so the text appears above lower-depth objects.
        this.text.setDepth(20);

        // Update the text to display the current crop count.
        this.update();
    }


    // ADD CROPS
    // Increase the stored quantity of a specific crop.
    // type = the crop's position in the counts array.
    // amount = how many crops to add.
    static add(type, amount)
    {
        CropCount.counts[type] += amount;
    }


    // SELL CROPS
    // Check whether the player has enough crops to complete a sale.
    // If there are enough, subtract the requested amount.
    static sell(type, amount)
    {
        // Check if the stored crop quantity is equal to or greater than the amount needed.
        if (CropCount.counts[type] >= amount)
        {
            // Subtract the sold crops from the inventory.
            CropCount.counts[type] -= amount;

            // Return true to indicate that the sale was successful.
            return true;
        }

        // Return false if the player does not have enough crops.
        return false;
    }

    
    // GET CROP COUNT
    // Return the current amount of a specific crop.
    static get(type)
    {
        return CropCount.counts[type];
    }


    // UPDATE CROP DISPLAY
    // Refresh the text so it shows the latest crop quantity.
    update()
    {
        this.text.setText(
            // Display the crop name on the first line
            // and its current quantity on the second line.
            CropCount.names[this.type] + "\n" + CropCount.counts[this.type]
        );
    }
}

// Make the CropCount class accessible through the global window object.
window.CropCount = CropCount;
