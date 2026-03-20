class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
    this.load.image("fondo","../assets/fondo.JPG");
    this.load.image("bird","../assets/bird1.png");
    this.load.image("pipe","../assets/pipe.png");
}

create(){

// ACTIVIDAD:

// Cambiar estas posiciones fijas para que se adapten al tamaño del celular

// usando this.scale.width y this.scale.height

this.add.image(this.scale.width / 2,this.scale.height / 2 ,"fondo")
.setDisplaySize(this.scale.width,this.scale.height);

let titulo = this.add.text(this.scale.width / 2, 200, "HAMBURGUESA\nANTI SALSAS", {
    fontSize: "30px",
    fontFamily: "Arial Black",
    fill: "#ffab2e",
    align: "center",
    stroke: "#000000",
    strokeThickness: 8,
    shadow: {
        offsetX: 3,
        offsetY: 3,
        color: "#000",
        blur: 5,
        stroke: true,
        fill: true
    }
});

titulo.setOrigin(0.5);

this.tweens.add({
    targets: titulo,
    scale: 1.1,
    duration: 800,
    yoyo: true,
    repeat: -1,
    ease: "Sine.easeInOut"
});

this.tweens.add({
    targets: titulo,
    alpha: 0.8,
    duration: 1000,
    yoyo: true,
    repeat: -1
});
    let boton = this.add.text(
        this.scale.width / 2,
        this.scale.height / 2 + 80,
        "JUEGA",
            {
                fontSize: "32px",
                color: "#000000",
                backgroundColor: "#c70303a6",
                stroke: "#ffffff",
                fontStyle: "bold",
                strokeThickness: 3,
                padding: { x: 20, y: 10 }
            }
        ).setOrigin(0.5);

        boton.setInteractive();
        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        });
    }
}