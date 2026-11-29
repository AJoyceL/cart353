// CALL SCENES

// SHOP BUTTON
// Opens the Shop scene while keeping the Garden scene in memory.
ShopBtn()
{
    // Launch the Shop scene without stopping the Garden scene.
    this.scene.scene.launch("Shop");

    // Pause the Garden so the player cannot interact with it.
    this.scene.scene.pause("Garden");

    // Bring the Shop scene in front of the Garden.
    this.scene.scene.bringToTop("Shop");
}

// GARDEN BUTTON
// Returns to the Garden after the player finishes shopping.
GardenBtn()
{
    // Resume the existing Garden scene.
    this.scene.scene.resume("Garden");

    // Stop the Shop scene.
    this.scene.scene.stop("Shop");

    // Get the Garden scene so its wallet can be updated.
    const garden = this.scene.scene.get("Garden");

    // Refresh the wallet display.
    garden.wallet.update();
}

// MENU BUTTON
// Opens the Menu scene while pausing the Garden.
MenuBtn()
{
    // Launch the Menu scene.
    this.scene.scene.launch("Menu");

    // Pause the Garden scene.
    this.scene.scene.pause("Garden");

    // Bring the Menu scene to the front.
    this.scene.scene.bringToTop("Menu");
}

// START GAME BUTTON
// Starts a new Garden scene or resumes an existing one.
StartGame()
{
    // Stop the Menu scene.
    this.scene.scene.stop("Menu");

    // Check whether the Garden scene is already paused.
    if (this.scene.scene.isPaused("Garden"))
    {
        // Resume the existing Garden instead of restarting it.
        this.scene.scene.resume("Garden");
    }
    else
    {
        // Start a new Garden scene if one is not already paused.
        this.scene.scene.start("Garden");
    }
}

// INFORMATION BUTTON
// Opens the introduction page while pausing the Garden.
InfoPage()
{
    // Launch the Info scene.
    this.scene.scene.launch("Info");

    // Pause the Garden to preserve its current state.
    this.scene.scene.pause("Garden");

    // Bring the Info scene to the front.
    this.scene.scene.bringToTop("Info");
}

// RETURN FROM INTRO
// Closes the introduction page and returns to the existing Garden.
Return()
{
    // Stop the Info scene.
    this.scene.scene.stop("Info");

    // Resume the paused Garden without recreating its objects.
    this.scene.scene.resume("Garden");
}