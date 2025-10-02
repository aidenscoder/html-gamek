const canvas = document.getElementById("screen");
/**t
 * @type CanvasRenderingContext2D
 */
const ctx = canvas.getContext('2d');

class Color {
    /**@type {number} */ r;
    /**@type {number} */ g;
    /**@type {number} */ b;
    /**@type {number} */ a;

    /**
     * 
     * @param {number} r 
     * @param {number} g 
     * @param {number} b 
     * @param {number} a 
     */
    constructor(r,g,b,a = 255){
        this.r = r;
        this.b = b;
        this.g = g;
        this.a = a;
    }

    /** @returns {string} */
    repr = () => `rgba(${this.a},${this.g},${this.b},${this.a/255})`

}

class Player {
    /**@type {number} */ x;
    /**@type {number} */ y;
    /**@type {number} */ width;
    /**@type {number} */ height;
    /**@type {Color} */ color;

    /**
     * 
     * @param {number} x 
     * @param {number} y 
     * @param {number} width 
     * @param {number} height 
     * @param {Color} color 
     */
    constructor(x,y,width = 40,height = 40, color = new Color(255,0,0)){
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
    }

    draw(){
        ctx.fillStyle = this.color.repr();
        ctx.fillRect(this.x,this.y,this.width,this.height);
    }
}

let key_press = "";

let player = new Player(50,50,50,50,new Color(255,0,0));
player.draw();

document.addEventListener('keyup', 
    () => {
        key_press = "";
    }
);

document.addEventListener (
    'keydown',
    (ev) => {
        key_press = ev.key;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        player.draw();
    }
);
