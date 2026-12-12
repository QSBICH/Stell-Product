const AI模块 = require("虫族/兵蚁AI");
const 兵蚁 = extend(UnitType, "兵蚁", {});
兵蚁.aiController = AI模块.创建();
var 兵蚁ID = -1;
兵蚁.constructor = () => extend(LegsUnit, {
    n: 0,
    update(){
        this.super$update();
        if(this.health < this.maxHealth * 0.8){
            this.n += Time.delta;
        }
        if(this.n >= 900){
            this.heal(this.maxHealth * 0.25);
            this.n = 0;
        }
    },
    damage(X){
        this.super$damage(X * 0.5);
    },
    classId(){
        return 兵蚁ID;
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
兵蚁ID = EntityMapping.register(
    "stell-product-ant-soldier",
    兵蚁.constructor
);
exports.兵蚁 = 兵蚁;