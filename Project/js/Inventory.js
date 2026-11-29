class Inventory
{
    // Creates the inventory bar when an Inventory object is created.
    constructor(scene, x, y, w, h)
    {
        // Stores the current scene so we can add objects to it.
        this.scene = scene;

        // Creates a rectangle that will serve as the inventory bar.
        // x and y set its position, while w and h set its width and height.
        this.rect = scene.add.rectangle(x, y, w, h, 0xe9e1f2);

        // Makes the inventory bar appear above objects with a lower depth.
        this.rect.setDepth(2);

        // Sets the rectangle's origin to its top-left corner.
        this.rect.setOrigin(0, 0);

        // Makes the inventory bar partially transparent.
        this.rect.setAlpha(.5);
    }
}

// Makes the Inventory class accessible from other scripts.
window.Inventory = Inventory;