const 马蜂窝 = extend(Wall, "马蜂窝", {});
// 启用建筑更新
马蜂窝.update = true;
马蜂窝.buildType = () => extend(Wall.WallBuild, 马蜂窝, {
    n: 0,
    updateTile(){
        this.super$updateTile();
        // 按游戏时间累计，30秒生成1只星辉
        this.n += Time.delta;
        if(this.n >= 60 * 30){
            UnitTypes.flare.spawn(this.team, this.x, this.y);
            this.n -= 60 * 30;
        }
    },
    handleDamage(X){
        // 每次受击生成1只星辉
        UnitTypes.flare.spawn(this.team, this.x, this.y);
        if(X > 600){
            return 599;
        } else {
            return X * 0.5;
        }
    },
    onDestroyed(){
        // 死亡时生成3只星辉
        for(var i = 0; i < 3; i++){
            UnitTypes.flare.spawn(this.team, this.x, this.y);
        }
        this.super$onDestroyed();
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
exports.马蜂窝 = 马蜂窝;