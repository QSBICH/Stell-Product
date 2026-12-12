// ==========================================
// 通用单位创建函数（调用即可生成新单位）
// ==========================================
function newUnit(name, unitType) {
	const u = extend(UnitType, name, {});
	u.constructor = () => extend(unitType, {});
	return exports[name] = u;
}

/*"flying" -> UnitEntity;
"mech" -> MechUnit;
"legs" -> LegsUnit;
"naval" -> UnitWaterMove;
"payload" -> PayloadUnit;
"missile" -> TimedKillUnit;
"tank" -> TankUnit;
"hover" -> ElevationMoveUnit;
"tether" -> BuildingTetherPayloadUnit;
"crawl" -> CrawlUnit;*/

// ==========================================
// AAA常规单位批量创建
// ==========================================
newUnit("蚁后", LegsUnit);
newUnit("工蚁", LegsUnit);