class Juego extends Phaser.Scene {

constructor(){
    super("Juego");
}

preload(){

    this.load.image("fondo1", "assets/FONDO2.JPG");

    this.load.spritesheet("bird1", "assets/bird1.png", {
        frameWidth: 64,
        frameHeight: 64
    });

    this.load.image("pipe", "assets/pipe.png");

    this.load.image("coin1", "assets/coin1.png");
    this.load.image("coin2", "assets/coin2.png");
    this.load.image("coin3", "assets/coin3.png");
    this.load.image("coin4", "assets/coin4.png");
    this.load.image("coin5", "assets/coin5.png");
    this.load.image("coin6", "assets/coin6.png");
    this.load.image("coin7", "assets/coin7.png");
    this.load.image("coin8", "assets/coin8.png");
    this.load.image("coin9", "assets/coin9.png");
}

create(){

    this.ancho = this.scale.width;
    this.alto = this.scale.height;

    // 🔥 FONDO INFINITO SIN CORTES
    let textura = this.textures.get("fondo1").getSourceImage();

    let scale = Math.max(
        this.ancho / textura.width,
        this.alto / textura.height
    );

    this.fondo = this.add.tileSprite(
        0,
        0,
        textura.width,
        textura.height,
        "fondo1"
    );

    this.fondo.setOrigin(0, 0);
    this.fondo.setScale(scale);

    // ---------------- ANIMACIÓN BIRD ----------------
    this.anims.create({
        key: "bird_volando",
        frames: this.anims.generateFrameNumbers("bird1", { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1
    });

    // ---------------- ANIMACIÓN MONEDA ----------------
    this.anims.create({
        key: "coin_giro",
        frames: [
            { key: "coin1" },
            { key: "coin2" },
            { key: "coin3" },
            { key: "coin4" },
            { key: "coin5" },
            { key: "coin6" },
            { key: "coin7" },
            { key: "coin8" },
            { key: "coin9" }
        ],
        frameRate: 15,
        repeat: -1
    });

    // BIRD
    this.bird = this.physics.add.sprite(100, this.alto/2, "bird1");

    this.bird.play("bird_volando");
    this.bird.setScale(1);
    this.bird.body.gravity.y = 900;

    this.bird.body.setSize(40, 40);
    this.bird.body.setOffset(12, 12);

    this.textures.get("bird1").setFilter(Phaser.Textures.FilterMode.NEAREST);

    // GRUPOS
    this.pipes = this.physics.add.group();
    this.monedas = this.physics.add.group();

    this.velocidadTubos = -200;

    // PUNTOS
    this.puntos = 0;
    this.textoPuntos = this.add.text(20,20,"0",{
        fontSize:"40px",
        fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#000000",
        strokeThickness: 4
    });

    // CONTROLES
    this.input.on("pointerdown", this.saltar, this);
    this.input.keyboard.on("keydown-SPACE", this.saltar, this);

    // GENERADOR
    this.time.addEvent({
        delay: 2500,
        callback:this.crearTubos,
        callbackScope:this,
        loop:true
    });

    // COLISIONES
    this.physics.add.collider(this.bird,this.pipes,this.gameOver,null,this);
    this.physics.add.overlap(this.bird,this.monedas,this.agarrarMoneda,null,this);
}

update(){

    // 🔥 MOVIMIENTO INFINITO
    this.fondo.tilePositionX += 2;

    this.verificarCaida();
    this.verificarPuntos();

    this.bird.rotation = this.bird.body.velocity.y * 0.002;
}

// SALTO
saltar(){
    this.bird.setVelocityY(-350);
}

// CAIDA
verificarCaida(){
    if(this.bird.y > this.alto){
        this.gameOver();
    }
}

// PUNTOS
verificarPuntos(){

    this.pipes.getChildren().forEach(pipe=>{

        if(pipe.getData("tipo") == "arriba"){

            if(pipe.x < this.bird.x && !pipe.getData("pasado")){

                pipe.setData("pasado",true);
                this.puntos++;
                this.textoPuntos.setText(this.puntos);

                this.velocidadTubos -= 10;
            }
        }
    });
}

// CREAR TUBOS + MONEDA
crearTubos(){

    let espacio = 200;
    let posicion = Phaser.Math.Between(this.alto * 0.3, this.alto * 0.7);

    let arriba = this.pipes.create(this.ancho, posicion-espacio,"pipe");
    arriba.setOrigin(0,1);
    arriba.body.allowGravity = false;
    arriba.setVelocityX(this.velocidadTubos);
    arriba.setData("tipo","arriba");
    arriba.setData("pasado",false);

    let abajo = this.pipes.create(this.ancho,posicion,"pipe");
    abajo.setOrigin(0,0);
    abajo.body.allowGravity = false;
    abajo.setVelocityX(this.velocidadTubos);
    abajo.setData("tipo","abajo");

    let moneda = this.monedas.create(this.ancho, posicion - espacio/2, "coin1");

    moneda.play("coin_giro");
    moneda.setScale(0.15);
    moneda.body.allowGravity = false;
    moneda.setVelocityX(this.velocidadTubos);

    this.pipes.getChildren().forEach(pipe=>{
        if(pipe.x < -100) pipe.destroy();
    });

    this.monedas.getChildren().forEach(moneda=>{
        if(moneda.x < -100) moneda.destroy();
    });
}

// AGARRAR MONEDA
agarrarMoneda(bird, moneda){

    moneda.destroy();

    this.puntos += 5;
    this.textoPuntos.setText(this.puntos);

    this.cameras.main.flash(100, 255, 255, 0);
}

// GAME OVER
gameOver(){
    this.scene.start("GameOver",{puntos:this.puntos});
}

}