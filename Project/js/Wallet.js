export default class Wallet 
{
    // Reference: https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static

    // Stores the player's current amount of money.
    // Static means this value belongs to the Wallet class and is shared by all Wallet objects.
    static money = 200;

    // Creates the wallet display in the scene.
    constructor(scene, x, y, text) 
    {
        this.scene = scene;

        // MONEY BACKGROUND
        // Creates the wallet background image at the given position.
        this.walletBG = scene.add.image(x, y, "Money");
        this.walletBG.setDisplaySize(120, 50); // Sets the background size.
        this.walletBG.setDepth(1); // Places the background above objects with a lower depth.

        // TEXT
        // Displays the player's current amount of money.
        this.text = scene.add.text(x, y, text, 
            { 
                fontFamily: "Silkscreen",
                fontSize: "30px", 
                fill: "#2E2A3B" 
            }
        );
        this.text.setOrigin(.5, .6); // Centers the text around the wallet background.
        this.text.setDepth(2); // Places the text above the wallet background.

        this.update(); // Updates the display to show the current amount of money.
    }

    // SPENDING
    // Removes money from the player's wallet if they have enough.
    static spend(amount)
    {
        // Checks whether the player has enough money to afford the purchase.
        if (Wallet.money >= amount)
        {
            Wallet.money -= amount; // Subtracts the purchase cost from the wallet.
            return true; // Confirms that the purchase was successful.
        }

        return false; // Returns false if the player does not have enough money.
    }

    // UPDATE WALLET
    // Refreshes the displayed amount of money.
    update()
    {
        this.text.setText(Wallet.money + "$"); // Updates the text to show the current balance.
    }

    // GAINING
    // Adds money to the player's wallet.
    static add(amount) 
    {
        Wallet.money += amount; // Increases the player's balance by the given amount.
    }
}

// Makes the Wallet class accessible from other scripts.
window.Wallet = Wallet;