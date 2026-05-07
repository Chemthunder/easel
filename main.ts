class Position {
    private x: number;
    private y: number;
    private z: number;

    public constructor(x: number, y: number, z?: number) {
        this.x = x;
        this.y = y;
        this.z = z;
    }

    public getX(): number {
        return this.x;
    }

    public getY(): number {
        return this.y;
    }

    public getZ(): number {
        return this.z;
    }

    /**
     * Applies the positions stored to the sprite.
     */
    public apply(sprite: Sprite) {
        sprite.x = this.x;
        sprite.y = this.y;

        this.z != null ? sprite.z = this.z : sprite.z = sprite.z;
    }
}

namespace MatrixUtils {
    export const Text = SpriteKind.create();
    export const SceneBuffer = SpriteKind.create();
}

/**
 * Master class for Matrix transformations.
 */
abstract class Matrix {
    public constructor() {}
}

/**
 * A stylistic way of drawing.
 */
//% color="#d70048" weight=100 icon="\uf1fc" block="Easel" advanced=true
namespace Easel {
    export class Text extends Matrix {
        private text: string;
        private pos: Position;
        private color: number;

        public constructor(text: string, pos: Position, color: number) {
            super();
            this.text = text;
            this.pos = pos;
            this.color = color;

            const buf: Image = image.create(
                (text.length * 10),
                20
            );

            const packetBuf: Sprite = sprites.create(
                buf,
                MatrixUtils.Text
            );

            buf.fill(
                game.Color.Transparent
            );

            buf.print(
                text,
                (buf.width / 2) - (text.length * 3),
                buf.height / 2,
                color != null ? color : 1
            );

            this.pos.apply(
                packetBuf
            );
        }
    }

    export class Canvas extends Matrix {
        private layer: number;
        private buffer: Image;

        public constructor(layer: number) {
            super();
            this.layer = layer;

            this.buffer = image.create(
                screen.width,
                screen.height
            );

            this.buffer.fill(
                game.Color.Transparent
            );

            const packetBuf = sprites.create(
                this.buffer,
                MatrixUtils.SceneBuffer
            );

            let pos = new Position(
                screen.width / 2,
                screen.height / 2,
                this.layer
            );

            pos.apply(packetBuf);
        }

        public getLayer(): number {
            return this.layer;
        }

        public getBuffer(): Image {
            return this.buffer;
        }
    }

    /**
     * Builds a new TextMatrix from the given parameters.
     * @param text The text to render.
     * @param pos The position of the text.
     * @param color The color of the text.
     */
    //% block="build text $text=variables_get(myText) $pos=variables_get(myPos) $color=1"
    //% blockId=easeltext
    //% expandableArgumentMode="toggle"
    //% blockSetVariable=myText
    export function text(text: string, pos: Position, color: number): Text {
        return new Text(text, pos, color);
    }

    /**
     * Builds a new CanvasMatrix from the given parameters.
     * @param layer The z-layer of the Canvas.
     */
    //% block="build canvas $layer=1"
    //% blockId=easelcanvas
    //% expandableArgumentMode="toggle"
    //% blockSetVariable=myCanvas
    export function canvas(layer: number): Canvas {
        return new Canvas(layer);
    }

    /**
     * Builds a Position from the parameters.
     * @param x The stored x-position.
     * @param y The stored y-position.
     * @param z The stored z-position.
     */
    //% block="build position $x=0 $y=0 $z=0"
    //% blockId=easelposition
    //% expandableArgumentMode="toggle"
    //% blockSetVariable=myPosition
    export function position(x: number, y: number, z?: number): Position {
        return new Position(x, y, z);
    }
}

let a = Easel.text(
    "abba",
    new Position(
        screen.width / 2,
        screen.height / 2
    ),
    1
);

let canvas = Easel.canvas(
    1
);

canvas.getBuffer().fillCircle(
    screen.width / 2,
    screen.height / 2,
    9,
    1
);