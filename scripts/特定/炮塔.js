const 防空机枪 = extend(ItemTurret, "防空机枪", {
    setBars() {
        this.super$setBars();
        this.addBar("预热进度", entity => new Bar(
            () => "预热倍率 " + entity.预热倍率().toFixed(2) + "x",
            () => Color.valueOf("ff8800"),
            () => entity.预热倍率() / 1.2
        ));
    },
});
防空机枪.buildType = () => extend(ItemTurret.ItemTurretBuild, 防空机枪, {
    n: 50,
    // 预热倍率：0.5倍 ~ 1.2倍
    预热倍率() {
        return this.n / 100;
    },
    updateTile() {
        // 冷却速度
        this.n -= 0.25;
        if (this.n < 50) this.n = 50;
        this.super$updateTile();
    },
    updateShooting() {
        // 加热速度
        this.n += 0.5;
        if (this.n > 120) this.n = 120;
        this.super$updateShooting();
    },
    shoot(b) {
        var 倍率 = this.预热倍率();
        var 新子弹 = b.copy();
        新子弹.damage *= 倍率;
        this.super$shoot(新子弹);
    },
    write(write) {
        this.super$write(write);
        write.f(this.n);
    },
    read(read, revision) {
        this.super$read(read, revision);
        this.n = read.f();
    }
});
exports.防空机枪 = 防空机枪;