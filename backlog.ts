// interface Matrix {

// }

// class DrawMatrix implements Matrix {
//     private $toApply: Image;

//     constructor(toApply: Image) {
//         this.$toApply = toApply;
//     }

//     public getAppliedImage(): Image {
//         return this.$toApply;
//     }
// }

// class Canvas {
//     private $name: string;
//     private $width: number;
//     private $height: number;
//     private $color: number;

//     private $sprite: Sprite;
//     private $buf: Image;
//     private $lastMatrix: DrawMatrix;

//     constructor(name: string, width: number, height: number, color?: number) {
//         this.$name = name;
//         this.$width = width;
//         this.$height = height;
//         this.$color = color;

//         this.$buf = image.create(
//             width,
//             height
//         );

//         this.$sprite = sprites.create(
//             this.$buf,
//             Canvas.Buffer
//         );
//     }

//     public delete() {
//         sprites.destroy(
//             this.$sprite
//         );
//     }

//     public update() {
//         this.getBuf().fill(game.Color.Transparent);
//     }

//     public getBuf(): Image {
//         return this.$buf;
//     }

//     public getLastMatrix(): DrawMatrix {
//         return this.$lastMatrix;
//     }
// }

// namespace Canvas {
//     export const Buffer = SpriteKind.create();
//     export const Matrix = SpriteKind.create();
// }