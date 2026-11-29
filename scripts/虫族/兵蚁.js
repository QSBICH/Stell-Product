const 兵蚁 = extend(UnitType, "兵蚁", {});
兵蚁.constructor = () => extend(LegsUnit, {
    n: 0,
    update(){
        this.super$update();
        // 血量低于50%时开始蓄力
        if(this.health < this.maxHealth * 0.5){
            this.n += Time.delta;
        }
        // 蓄力达到900帧
        if(this.n >= 900){
            this.heal(this.maxHealth * 0.25);
            this.n = 0;
        }
    },
    // 受到的伤害减少50%
    damage(X){
        this.super$damage(X * 0.5);
    },
    classId(){
        return 1;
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
EntityMapping.idMap[1] = 兵蚁.constructor;
exports.兵蚁 = 兵蚁;