const 效果 = require("sk");
const 蜉蝣 = extend(UnitType, "蜉蝣", {});
var 蜉蝣ID = -1;
蜉蝣.constructor = () => extend(UnitEntity, {
    n: 0,
    update(){
        this.super$update();
        this.n += Time.delta;
        if(this.n >= 60){
            this.heal(15);
            this.n -= 60;
        }
        if(this.health < this.maxHealth * 0.6){
            this.apply(效果.奇袭, 2);
        }
    },
    damage(X){
        this.super$damage(X * 0.5);
    },
    classId(){
        return 蜉蝣ID;
    },
    write(write){
        this.super$write(write);
        write.f(this.n);
    },
    read(read, revision){
        this.super$read(read, revision);
        this.n = read.f();
    }
});
蜉蝣ID = EntityMapping.register(
    "stell-product-mayfly",
    蜉蝣.constructor
);
exports.蜉蝣 = 蜉蝣;