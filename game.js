const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: "game-container",
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

let player;

function preload() {
    this.load.image("cat", "https://i.imgur.com/4AiXzf8.png");
}

function create() {
    player = this.add.sprite(400, 300, "cat");
}

function update() {
    player.x += 0.5;
}
 
new Phaser.Game(config);
