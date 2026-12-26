gdjs.Level_951Code = {};
gdjs.Level_951Code.localVariables = [];
gdjs.Level_951Code.idToCallbackMap = new Map();
gdjs.Level_951Code.GDg2Objects1= [];
gdjs.Level_951Code.GDg2Objects2= [];
gdjs.Level_951Code.GDenemyObjects1= [];
gdjs.Level_951Code.GDenemyObjects2= [];
gdjs.Level_951Code.GDGroundObjects1= [];
gdjs.Level_951Code.GDGroundObjects2= [];
gdjs.Level_951Code.GDWallObjects1= [];
gdjs.Level_951Code.GDWallObjects2= [];
gdjs.Level_951Code.GDBoxObjects1= [];
gdjs.Level_951Code.GDBoxObjects2= [];
gdjs.Level_951Code.GDGoalObjects1= [];
gdjs.Level_951Code.GDGoalObjects2= [];
gdjs.Level_951Code.GDPlayerObjects1= [];
gdjs.Level_951Code.GDPlayerObjects2= [];
gdjs.Level_951Code.GDButtonObjects1= [];
gdjs.Level_951Code.GDButtonObjects2= [];
gdjs.Level_951Code.GDDoorObjects1= [];
gdjs.Level_951Code.GDDoorObjects2= [];
gdjs.Level_951Code.GDDoor2Objects1= [];
gdjs.Level_951Code.GDDoor2Objects2= [];
gdjs.Level_951Code.GDLeverObjects1= [];
gdjs.Level_951Code.GDLeverObjects2= [];


gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDWallObjects1Objects = Hashtable.newFrom({"Wall": gdjs.Level_951Code.GDWallObjects1});
gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Level_951Code.GDPlayerObjects1});
gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDBoxObjects1Objects = Hashtable.newFrom({"Box": gdjs.Level_951Code.GDBoxObjects1});
gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDGoalObjects1Objects = Hashtable.newFrom({"Goal": gdjs.Level_951Code.GDGoalObjects1});
gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDGoalObjects1Objects = Hashtable.newFrom({"Goal": gdjs.Level_951Code.GDGoalObjects1});
gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Level_951Code.GDPlayerObjects1});
gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDg2Objects1Objects = Hashtable.newFrom({"g2": gdjs.Level_951Code.GDg2Objects1});
gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Level_951Code.GDPlayerObjects1});
gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDenemyObjects1Objects = Hashtable.newFrom({"enemy": gdjs.Level_951Code.GDenemyObjects1});
gdjs.Level_951Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.Level_951Code.GDBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_951Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Wall"), gdjs.Level_951Code.GDWallObjects1);
{for(var i = 0, len = gdjs.Level_951Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_951Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDWallObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Level_951Code.GDBoxObjects1.length ;i < len;++i) {
    gdjs.Level_951Code.GDBoxObjects1[i].separateFromObjectsList(gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDPlayerObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.Level_951Code.GDBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("Goal"), gdjs.Level_951Code.GDGoalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDBoxObjects1Objects, gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDGoalObjects1Objects, 5, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_951Code.GDBoxObjects1 */
/* Reuse gdjs.Level_951Code.GDGoalObjects1 */
{for(var i = 0, len = gdjs.Level_951Code.GDBoxObjects1.length ;i < len;++i) {
    gdjs.Level_951Code.GDBoxObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Level_951Code.GDGoalObjects1.length ;i < len;++i) {
    gdjs.Level_951Code.GDGoalObjects1[i].getBehavior("Animation").setAnimationName("BoxDark");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Goal"), gdjs.Level_951Code.GDGoalObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_951Code.GDGoalObjects1.length;i<l;++i) {
    if ( gdjs.Level_951Code.GDGoalObjects1[i].getBehavior("Animation").getAnimationName() == "BoxDark" ) {
        isConditionTrue_0 = true;
        gdjs.Level_951Code.GDGoalObjects1[k] = gdjs.Level_951Code.GDGoalObjects1[i];
        ++k;
    }
}
gdjs.Level_951Code.GDGoalObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level_951Code.GDGoalObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_951Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Level_951Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_951Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDGoalObjects1Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "r");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level_1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_951Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("g2"), gdjs.Level_951Code.GDg2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDPlayerObjects1Objects, gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDg2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level_2", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_951Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Level_951Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_951Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("down");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.anyKeyReleased(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_951Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Level_951Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Level_951Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Level_951Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("enemy"), gdjs.Level_951Code.GDenemyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDPlayerObjects1Objects, gdjs.Level_951Code.mapOfGDgdjs_9546Level_9595951Code_9546GDenemyObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level_1", false);
}
}

}


};

gdjs.Level_951Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Level_951Code.GDg2Objects1.length = 0;
gdjs.Level_951Code.GDg2Objects2.length = 0;
gdjs.Level_951Code.GDenemyObjects1.length = 0;
gdjs.Level_951Code.GDenemyObjects2.length = 0;
gdjs.Level_951Code.GDGroundObjects1.length = 0;
gdjs.Level_951Code.GDGroundObjects2.length = 0;
gdjs.Level_951Code.GDWallObjects1.length = 0;
gdjs.Level_951Code.GDWallObjects2.length = 0;
gdjs.Level_951Code.GDBoxObjects1.length = 0;
gdjs.Level_951Code.GDBoxObjects2.length = 0;
gdjs.Level_951Code.GDGoalObjects1.length = 0;
gdjs.Level_951Code.GDGoalObjects2.length = 0;
gdjs.Level_951Code.GDPlayerObjects1.length = 0;
gdjs.Level_951Code.GDPlayerObjects2.length = 0;
gdjs.Level_951Code.GDButtonObjects1.length = 0;
gdjs.Level_951Code.GDButtonObjects2.length = 0;
gdjs.Level_951Code.GDDoorObjects1.length = 0;
gdjs.Level_951Code.GDDoorObjects2.length = 0;
gdjs.Level_951Code.GDDoor2Objects1.length = 0;
gdjs.Level_951Code.GDDoor2Objects2.length = 0;
gdjs.Level_951Code.GDLeverObjects1.length = 0;
gdjs.Level_951Code.GDLeverObjects2.length = 0;

gdjs.Level_951Code.eventsList0(runtimeScene);
gdjs.Level_951Code.GDg2Objects1.length = 0;
gdjs.Level_951Code.GDg2Objects2.length = 0;
gdjs.Level_951Code.GDenemyObjects1.length = 0;
gdjs.Level_951Code.GDenemyObjects2.length = 0;
gdjs.Level_951Code.GDGroundObjects1.length = 0;
gdjs.Level_951Code.GDGroundObjects2.length = 0;
gdjs.Level_951Code.GDWallObjects1.length = 0;
gdjs.Level_951Code.GDWallObjects2.length = 0;
gdjs.Level_951Code.GDBoxObjects1.length = 0;
gdjs.Level_951Code.GDBoxObjects2.length = 0;
gdjs.Level_951Code.GDGoalObjects1.length = 0;
gdjs.Level_951Code.GDGoalObjects2.length = 0;
gdjs.Level_951Code.GDPlayerObjects1.length = 0;
gdjs.Level_951Code.GDPlayerObjects2.length = 0;
gdjs.Level_951Code.GDButtonObjects1.length = 0;
gdjs.Level_951Code.GDButtonObjects2.length = 0;
gdjs.Level_951Code.GDDoorObjects1.length = 0;
gdjs.Level_951Code.GDDoorObjects2.length = 0;
gdjs.Level_951Code.GDDoor2Objects1.length = 0;
gdjs.Level_951Code.GDDoor2Objects2.length = 0;
gdjs.Level_951Code.GDLeverObjects1.length = 0;
gdjs.Level_951Code.GDLeverObjects2.length = 0;


return;

}

gdjs['Level_951Code'] = gdjs.Level_951Code;
