gdjs.lvel_321Code = {};
gdjs.lvel_321Code.localVariables = [];
gdjs.lvel_321Code.GDDownKeyObjects1_1final = [];

gdjs.lvel_321Code.GDDownKeyObjects2_1final = [];

gdjs.lvel_321Code.GDGoal2Objects2_1final = [];

gdjs.lvel_321Code.GDGoal3Objects2_1final = [];

gdjs.lvel_321Code.GDGoal4Objects2_1final = [];

gdjs.lvel_321Code.GDGoal5Objects2_1final = [];

gdjs.lvel_321Code.GDGoalObjects2_1final = [];

gdjs.lvel_321Code.GDLeftKeyObjects1_1final = [];

gdjs.lvel_321Code.GDLeftKeyObjects2_1final = [];

gdjs.lvel_321Code.GDMarkerObjects2_1final = [];

gdjs.lvel_321Code.GDRightKeyObjects1_1final = [];

gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2_1final = [];

gdjs.lvel_321Code.GDUpKeyObjects1_1final = [];

gdjs.lvel_321Code.GDUpKeyObjects2_1final = [];

gdjs.lvel_321Code.GDPlayerObjects1= [];
gdjs.lvel_321Code.GDPlayerObjects2= [];
gdjs.lvel_321Code.GDPlayerObjects3= [];
gdjs.lvel_321Code.GDBoxObjects1= [];
gdjs.lvel_321Code.GDBoxObjects2= [];
gdjs.lvel_321Code.GDBoxObjects3= [];
gdjs.lvel_321Code.GDMarkerObjects1= [];
gdjs.lvel_321Code.GDMarkerObjects2= [];
gdjs.lvel_321Code.GDMarkerObjects3= [];
gdjs.lvel_321Code.GDbgObjects1= [];
gdjs.lvel_321Code.GDbgObjects2= [];
gdjs.lvel_321Code.GDbgObjects3= [];
gdjs.lvel_321Code.GDGoalObjects1= [];
gdjs.lvel_321Code.GDGoalObjects2= [];
gdjs.lvel_321Code.GDGoalObjects3= [];
gdjs.lvel_321Code.GDResetGameButtonObjects1= [];
gdjs.lvel_321Code.GDResetGameButtonObjects2= [];
gdjs.lvel_321Code.GDResetGameButtonObjects3= [];
gdjs.lvel_321Code.GDYouWinObjects1= [];
gdjs.lvel_321Code.GDYouWinObjects2= [];
gdjs.lvel_321Code.GDYouWinObjects3= [];
gdjs.lvel_321Code.GDUpKeyObjects1= [];
gdjs.lvel_321Code.GDUpKeyObjects2= [];
gdjs.lvel_321Code.GDUpKeyObjects3= [];
gdjs.lvel_321Code.GDRightKeyObjects1= [];
gdjs.lvel_321Code.GDRightKeyObjects2= [];
gdjs.lvel_321Code.GDRightKeyObjects3= [];
gdjs.lvel_321Code.GDLeftKeyObjects1= [];
gdjs.lvel_321Code.GDLeftKeyObjects2= [];
gdjs.lvel_321Code.GDLeftKeyObjects3= [];
gdjs.lvel_321Code.GDDownKeyObjects1= [];
gdjs.lvel_321Code.GDDownKeyObjects2= [];
gdjs.lvel_321Code.GDDownKeyObjects3= [];
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects1= [];
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2= [];
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects3= [];
gdjs.lvel_321Code.GDBox2Objects1= [];
gdjs.lvel_321Code.GDBox2Objects2= [];
gdjs.lvel_321Code.GDBox2Objects3= [];
gdjs.lvel_321Code.GDBox3Objects1= [];
gdjs.lvel_321Code.GDBox3Objects2= [];
gdjs.lvel_321Code.GDBox3Objects3= [];
gdjs.lvel_321Code.GDBox4Objects1= [];
gdjs.lvel_321Code.GDBox4Objects2= [];
gdjs.lvel_321Code.GDBox4Objects3= [];
gdjs.lvel_321Code.GDBox5Objects1= [];
gdjs.lvel_321Code.GDBox5Objects2= [];
gdjs.lvel_321Code.GDBox5Objects3= [];
gdjs.lvel_321Code.GDGoal2Objects1= [];
gdjs.lvel_321Code.GDGoal2Objects2= [];
gdjs.lvel_321Code.GDGoal2Objects3= [];
gdjs.lvel_321Code.GDGoal3Objects1= [];
gdjs.lvel_321Code.GDGoal3Objects2= [];
gdjs.lvel_321Code.GDGoal3Objects3= [];
gdjs.lvel_321Code.GDGoal4Objects1= [];
gdjs.lvel_321Code.GDGoal4Objects2= [];
gdjs.lvel_321Code.GDGoal4Objects3= [];
gdjs.lvel_321Code.GDGoal5Objects1= [];
gdjs.lvel_321Code.GDGoal5Objects2= [];
gdjs.lvel_321Code.GDGoal5Objects3= [];
gdjs.lvel_321Code.GDtimerObjects1= [];
gdjs.lvel_321Code.GDtimerObjects2= [];
gdjs.lvel_321Code.GDtimerObjects3= [];


gdjs.lvel_321Code.eventsList0 = function(runtimeScene) {

{



}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.systemInfo.hasTouchScreen(runtimeScene));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12524436);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DownKey"), gdjs.lvel_321Code.GDDownKeyObjects2);
gdjs.copyArray(runtimeScene.getObjects("LeftKey"), gdjs.lvel_321Code.GDLeftKeyObjects2);
gdjs.copyArray(runtimeScene.getObjects("RightKey"), gdjs.lvel_321Code.GDRightKeyObjects2);
gdjs.copyArray(runtimeScene.getObjects("UpKey"), gdjs.lvel_321Code.GDUpKeyObjects2);
{for(var i = 0, len = gdjs.lvel_321Code.GDUpKeyObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDUpKeyObjects2[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.lvel_321Code.GDRightKeyObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDRightKeyObjects2[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.lvel_321Code.GDLeftKeyObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDLeftKeyObjects2[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.lvel_321Code.GDDownKeyObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDDownKeyObjects2[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "timerr");
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "8bit-music-for-game-68698.mp3", true, 100, 1);
}}

}


};gdjs.lvel_321Code.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(gdjs.lvel_321Code.GDLeftKeyObjects1, gdjs.lvel_321Code.GDLeftKeyObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.lvel_321Code.GDLeftKeyObjects2_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDLeftKeyObjects1, gdjs.lvel_321Code.GDLeftKeyObjects3);

for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDLeftKeyObjects3.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDLeftKeyObjects3[i].IsPressed((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_1 = true;
        gdjs.lvel_321Code.GDLeftKeyObjects3[k] = gdjs.lvel_321Code.GDLeftKeyObjects3[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDLeftKeyObjects3.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.lvel_321Code.GDLeftKeyObjects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDLeftKeyObjects2_1final.indexOf(gdjs.lvel_321Code.GDLeftKeyObjects3[j]) === -1 )
            gdjs.lvel_321Code.GDLeftKeyObjects2_1final.push(gdjs.lvel_321Code.GDLeftKeyObjects3[j]);
    }
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDLeftKeyObjects2_1final, gdjs.lvel_321Code.GDLeftKeyObjects2);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(-(64));
}{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}}

}


{

gdjs.copyArray(gdjs.lvel_321Code.GDDownKeyObjects1, gdjs.lvel_321Code.GDDownKeyObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.lvel_321Code.GDDownKeyObjects2_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "s");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDDownKeyObjects1, gdjs.lvel_321Code.GDDownKeyObjects3);

for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDDownKeyObjects3.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDDownKeyObjects3[i].IsPressed((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_1 = true;
        gdjs.lvel_321Code.GDDownKeyObjects3[k] = gdjs.lvel_321Code.GDDownKeyObjects3[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDDownKeyObjects3.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.lvel_321Code.GDDownKeyObjects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDDownKeyObjects2_1final.indexOf(gdjs.lvel_321Code.GDDownKeyObjects3[j]) === -1 )
            gdjs.lvel_321Code.GDDownKeyObjects2_1final.push(gdjs.lvel_321Code.GDDownKeyObjects3[j]);
    }
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Down");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDDownKeyObjects2_1final, gdjs.lvel_321Code.GDDownKeyObjects2);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(64);
}{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}}

}


{

gdjs.copyArray(gdjs.lvel_321Code.GDUpKeyObjects1, gdjs.lvel_321Code.GDUpKeyObjects2);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.lvel_321Code.GDUpKeyObjects2_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDUpKeyObjects1, gdjs.lvel_321Code.GDUpKeyObjects3);

for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDUpKeyObjects3.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDUpKeyObjects3[i].IsPressed((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_1 = true;
        gdjs.lvel_321Code.GDUpKeyObjects3[k] = gdjs.lvel_321Code.GDUpKeyObjects3[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDUpKeyObjects3.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.lvel_321Code.GDUpKeyObjects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDUpKeyObjects2_1final.indexOf(gdjs.lvel_321Code.GDUpKeyObjects3[j]) === -1 )
            gdjs.lvel_321Code.GDUpKeyObjects2_1final.push(gdjs.lvel_321Code.GDUpKeyObjects3[j]);
    }
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Up");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDUpKeyObjects2_1final, gdjs.lvel_321Code.GDUpKeyObjects2);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(-(64));
}{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}}

}


{

/* Reuse gdjs.lvel_321Code.GDRightKeyObjects1 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.lvel_321Code.GDRightKeyObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDRightKeyObjects1, gdjs.lvel_321Code.GDRightKeyObjects2);

for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDRightKeyObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDRightKeyObjects2[i].IsPressed((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_1 = true;
        gdjs.lvel_321Code.GDRightKeyObjects2[k] = gdjs.lvel_321Code.GDRightKeyObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDRightKeyObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.lvel_321Code.GDRightKeyObjects2.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDRightKeyObjects1_1final.indexOf(gdjs.lvel_321Code.GDRightKeyObjects2[j]) === -1 )
            gdjs.lvel_321Code.GDRightKeyObjects1_1final.push(gdjs.lvel_321Code.GDRightKeyObjects2[j]);
    }
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDRightKeyObjects1_1final, gdjs.lvel_321Code.GDRightKeyObjects1);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(64);
}{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}}

}


};gdjs.lvel_321Code.eventsList2 = function(runtimeScene) {

{



}


{

gdjs.lvel_321Code.GDDownKeyObjects1.length = 0;

gdjs.lvel_321Code.GDLeftKeyObjects1.length = 0;

gdjs.lvel_321Code.GDRightKeyObjects1.length = 0;

gdjs.lvel_321Code.GDUpKeyObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.lvel_321Code.GDDownKeyObjects1_1final.length = 0;
gdjs.lvel_321Code.GDLeftKeyObjects1_1final.length = 0;
gdjs.lvel_321Code.GDRightKeyObjects1_1final.length = 0;
gdjs.lvel_321Code.GDUpKeyObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
gdjs.copyArray(runtimeScene.getObjects("DownKey"), gdjs.lvel_321Code.GDDownKeyObjects2);
gdjs.copyArray(runtimeScene.getObjects("LeftKey"), gdjs.lvel_321Code.GDLeftKeyObjects2);
gdjs.copyArray(runtimeScene.getObjects("RightKey"), gdjs.lvel_321Code.GDRightKeyObjects2);
gdjs.copyArray(runtimeScene.getObjects("UpKey"), gdjs.lvel_321Code.GDUpKeyObjects2);
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDUpKeyObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDUpKeyObjects2[i].IsPressed((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_1 = true;
        gdjs.lvel_321Code.GDUpKeyObjects2[k] = gdjs.lvel_321Code.GDUpKeyObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDUpKeyObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDRightKeyObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDRightKeyObjects2[i].IsPressed((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_1 = true;
        gdjs.lvel_321Code.GDRightKeyObjects2[k] = gdjs.lvel_321Code.GDRightKeyObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDRightKeyObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDLeftKeyObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDLeftKeyObjects2[i].IsPressed((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_1 = true;
        gdjs.lvel_321Code.GDLeftKeyObjects2[k] = gdjs.lvel_321Code.GDLeftKeyObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDLeftKeyObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDDownKeyObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDDownKeyObjects2[i].IsPressed((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_1 = true;
        gdjs.lvel_321Code.GDDownKeyObjects2[k] = gdjs.lvel_321Code.GDDownKeyObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDDownKeyObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.lvel_321Code.GDDownKeyObjects2.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDDownKeyObjects1_1final.indexOf(gdjs.lvel_321Code.GDDownKeyObjects2[j]) === -1 )
            gdjs.lvel_321Code.GDDownKeyObjects1_1final.push(gdjs.lvel_321Code.GDDownKeyObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.lvel_321Code.GDLeftKeyObjects2.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDLeftKeyObjects1_1final.indexOf(gdjs.lvel_321Code.GDLeftKeyObjects2[j]) === -1 )
            gdjs.lvel_321Code.GDLeftKeyObjects1_1final.push(gdjs.lvel_321Code.GDLeftKeyObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.lvel_321Code.GDRightKeyObjects2.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDRightKeyObjects1_1final.indexOf(gdjs.lvel_321Code.GDRightKeyObjects2[j]) === -1 )
            gdjs.lvel_321Code.GDRightKeyObjects1_1final.push(gdjs.lvel_321Code.GDRightKeyObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.lvel_321Code.GDUpKeyObjects2.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDUpKeyObjects1_1final.indexOf(gdjs.lvel_321Code.GDUpKeyObjects2[j]) === -1 )
            gdjs.lvel_321Code.GDUpKeyObjects1_1final.push(gdjs.lvel_321Code.GDUpKeyObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDDownKeyObjects1_1final, gdjs.lvel_321Code.GDDownKeyObjects1);
gdjs.copyArray(gdjs.lvel_321Code.GDLeftKeyObjects1_1final, gdjs.lvel_321Code.GDLeftKeyObjects1);
gdjs.copyArray(gdjs.lvel_321Code.GDRightKeyObjects1_1final, gdjs.lvel_321Code.GDRightKeyObjects1);
gdjs.copyArray(gdjs.lvel_321Code.GDUpKeyObjects1_1final, gdjs.lvel_321Code.GDUpKeyObjects1);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12526692);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
{ //Subevents
gdjs.lvel_321Code.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects2Objects = Hashtable.newFrom({"Marker": gdjs.lvel_321Code.GDMarkerObjects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects3Objects = Hashtable.newFrom({"Marker": gdjs.lvel_321Code.GDMarkerObjects3});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDPlayerObjects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox2Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox3Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox4Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox5Objects3Objects = Hashtable.newFrom({"Box": gdjs.lvel_321Code.GDBoxObjects3, "Player": gdjs.lvel_321Code.GDPlayerObjects3, "Box2": gdjs.lvel_321Code.GDBox2Objects3, "Box3": gdjs.lvel_321Code.GDBox3Objects3, "Box4": gdjs.lvel_321Code.GDBox4Objects3, "Box5": gdjs.lvel_321Code.GDBox5Objects3});
gdjs.lvel_321Code.eventsList3 = function(runtimeScene) {

};gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects3Objects = Hashtable.newFrom({"Marker": gdjs.lvel_321Code.GDMarkerObjects3});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDTilemap_95959595ObstaclesObjects3Objects = Hashtable.newFrom({"Tilemap_Obstacles": gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects3});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects3Objects = Hashtable.newFrom({"Marker": gdjs.lvel_321Code.GDMarkerObjects3});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoalObjects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal2Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal3Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal4Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal5Objects3Objects = Hashtable.newFrom({"Goal": gdjs.lvel_321Code.GDGoalObjects3, "Goal2": gdjs.lvel_321Code.GDGoal2Objects3, "Goal3": gdjs.lvel_321Code.GDGoal3Objects3, "Goal4": gdjs.lvel_321Code.GDGoal4Objects3, "Goal5": gdjs.lvel_321Code.GDGoal5Objects3});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDPlayerObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox5Objects2Objects = Hashtable.newFrom({"Box": gdjs.lvel_321Code.GDBoxObjects2, "Player": gdjs.lvel_321Code.GDPlayerObjects2, "Box2": gdjs.lvel_321Code.GDBox2Objects2, "Box3": gdjs.lvel_321Code.GDBox3Objects2, "Box4": gdjs.lvel_321Code.GDBox4Objects2, "Box5": gdjs.lvel_321Code.GDBox5Objects2});
gdjs.lvel_321Code.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.lvel_321Code.GDBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("Box2"), gdjs.lvel_321Code.GDBox2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Box3"), gdjs.lvel_321Code.GDBox3Objects2);
gdjs.copyArray(runtimeScene.getObjects("Box4"), gdjs.lvel_321Code.GDBox4Objects2);
gdjs.copyArray(runtimeScene.getObjects("Box5"), gdjs.lvel_321Code.GDBox5Objects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.lvel_321Code.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickAllObjects((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : runtimeScene), gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDPlayerObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox5Objects2Objects);
if (isConditionTrue_0) {
/* Reuse gdjs.lvel_321Code.GDBoxObjects2 */
/* Reuse gdjs.lvel_321Code.GDBox2Objects2 */
/* Reuse gdjs.lvel_321Code.GDBox3Objects2 */
/* Reuse gdjs.lvel_321Code.GDBox4Objects2 */
/* Reuse gdjs.lvel_321Code.GDBox5Objects2 */
/* Reuse gdjs.lvel_321Code.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.lvel_321Code.GDBoxObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBoxObjects2[i].returnVariable(gdjs.lvel_321Code.GDBoxObjects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDPlayerObjects2[i].returnVariable(gdjs.lvel_321Code.GDPlayerObjects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox2Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox2Objects2[i].returnVariable(gdjs.lvel_321Code.GDBox2Objects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox3Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox3Objects2[i].returnVariable(gdjs.lvel_321Code.GDBox3Objects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox4Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox4Objects2[i].returnVariable(gdjs.lvel_321Code.GDBox4Objects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox5Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox5Objects2[i].returnVariable(gdjs.lvel_321Code.GDBox5Objects2[i].getVariables().get("Direction")).setString("None");
}
}}

}


};gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects2Objects = Hashtable.newFrom({"Marker": gdjs.lvel_321Code.GDMarkerObjects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDPlayerObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox5Objects2Objects = Hashtable.newFrom({"Box": gdjs.lvel_321Code.GDBoxObjects2, "Player": gdjs.lvel_321Code.GDPlayerObjects2, "Box2": gdjs.lvel_321Code.GDBox2Objects2, "Box3": gdjs.lvel_321Code.GDBox3Objects2, "Box4": gdjs.lvel_321Code.GDBox4Objects2, "Box5": gdjs.lvel_321Code.GDBox5Objects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDPlayerObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox5Objects2Objects = Hashtable.newFrom({"Box": gdjs.lvel_321Code.GDBoxObjects2, "Player": gdjs.lvel_321Code.GDPlayerObjects2, "Box2": gdjs.lvel_321Code.GDBox2Objects2, "Box3": gdjs.lvel_321Code.GDBox3Objects2, "Box4": gdjs.lvel_321Code.GDBox4Objects2, "Box5": gdjs.lvel_321Code.GDBox5Objects2});
gdjs.lvel_321Code.eventsList5 = function(runtimeScene) {

{

/* Reuse gdjs.lvel_321Code.GDBoxObjects2 */
/* Reuse gdjs.lvel_321Code.GDBox2Objects2 */
/* Reuse gdjs.lvel_321Code.GDBox3Objects2 */
/* Reuse gdjs.lvel_321Code.GDBox4Objects2 */
/* Reuse gdjs.lvel_321Code.GDBox5Objects2 */
/* Reuse gdjs.lvel_321Code.GDPlayerObjects2 */

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.pickAllObjects((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : runtimeScene), gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDPlayerObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox5Objects2Objects);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDBoxObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDBoxObjects2[i].getVariableString(gdjs.lvel_321Code.GDBoxObjects2[i].getVariables().get("Direction")) == "Move" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDBoxObjects2[k] = gdjs.lvel_321Code.GDBoxObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDBoxObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDPlayerObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDPlayerObjects2[i].getVariableString(gdjs.lvel_321Code.GDPlayerObjects2[i].getVariables().get("Direction")) == "Move" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDPlayerObjects2[k] = gdjs.lvel_321Code.GDPlayerObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDPlayerObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDBox2Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDBox2Objects2[i].getVariableString(gdjs.lvel_321Code.GDBox2Objects2[i].getVariables().get("Direction")) == "Move" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDBox2Objects2[k] = gdjs.lvel_321Code.GDBox2Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDBox2Objects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDBox3Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDBox3Objects2[i].getVariableString(gdjs.lvel_321Code.GDBox3Objects2[i].getVariables().get("Direction")) == "Move" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDBox3Objects2[k] = gdjs.lvel_321Code.GDBox3Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDBox3Objects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDBox4Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDBox4Objects2[i].getVariableString(gdjs.lvel_321Code.GDBox4Objects2[i].getVariables().get("Direction")) == "Move" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDBox4Objects2[k] = gdjs.lvel_321Code.GDBox4Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDBox4Objects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDBox5Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDBox5Objects2[i].getVariableString(gdjs.lvel_321Code.GDBox5Objects2[i].getVariables().get("Direction")) == "Move" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDBox5Objects2[k] = gdjs.lvel_321Code.GDBox5Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDBox5Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.lvel_321Code.GDBoxObjects2 */
/* Reuse gdjs.lvel_321Code.GDBox2Objects2 */
/* Reuse gdjs.lvel_321Code.GDBox3Objects2 */
/* Reuse gdjs.lvel_321Code.GDBox4Objects2 */
/* Reuse gdjs.lvel_321Code.GDBox5Objects2 */
/* Reuse gdjs.lvel_321Code.GDPlayerObjects2 */
{for(var i = 0, len = gdjs.lvel_321Code.GDBoxObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBoxObjects2[i].setPosition((gdjs.lvel_321Code.GDBoxObjects2[i].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)),(gdjs.lvel_321Code.GDBoxObjects2[i].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}
for(var i = 0, len = gdjs.lvel_321Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDPlayerObjects2[i].setPosition((gdjs.lvel_321Code.GDPlayerObjects2[i].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)),(gdjs.lvel_321Code.GDPlayerObjects2[i].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox2Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox2Objects2[i].setPosition((gdjs.lvel_321Code.GDBox2Objects2[i].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)),(gdjs.lvel_321Code.GDBox2Objects2[i].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox3Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox3Objects2[i].setPosition((gdjs.lvel_321Code.GDBox3Objects2[i].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)),(gdjs.lvel_321Code.GDBox3Objects2[i].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox4Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox4Objects2[i].setPosition((gdjs.lvel_321Code.GDBox4Objects2[i].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)),(gdjs.lvel_321Code.GDBox4Objects2[i].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox5Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox5Objects2[i].setPosition((gdjs.lvel_321Code.GDBox5Objects2[i].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)),(gdjs.lvel_321Code.GDBox5Objects2[i].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}
}{for(var i = 0, len = gdjs.lvel_321Code.GDBoxObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBoxObjects2[i].returnVariable(gdjs.lvel_321Code.GDBoxObjects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDPlayerObjects2[i].returnVariable(gdjs.lvel_321Code.GDPlayerObjects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox2Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox2Objects2[i].returnVariable(gdjs.lvel_321Code.GDBox2Objects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox3Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox3Objects2[i].returnVariable(gdjs.lvel_321Code.GDBox3Objects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox4Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox4Objects2[i].returnVariable(gdjs.lvel_321Code.GDBox4Objects2[i].getVariables().get("Direction")).setString("None");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox5Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox5Objects2[i].returnVariable(gdjs.lvel_321Code.GDBox5Objects2[i].getVariables().get("Direction")).setString("None");
}
}}

}


};gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects2Objects = Hashtable.newFrom({"Box": gdjs.lvel_321Code.GDBoxObjects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoalObjects2Objects = Hashtable.newFrom({"Goal": gdjs.lvel_321Code.GDGoalObjects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBox5Objects2Objects = Hashtable.newFrom({"Box5": gdjs.lvel_321Code.GDBox5Objects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoal5Objects2Objects = Hashtable.newFrom({"Goal5": gdjs.lvel_321Code.GDGoal5Objects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBox4Objects2Objects = Hashtable.newFrom({"Box4": gdjs.lvel_321Code.GDBox4Objects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoal4Objects2Objects = Hashtable.newFrom({"Goal4": gdjs.lvel_321Code.GDGoal4Objects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBox3Objects2Objects = Hashtable.newFrom({"Box3": gdjs.lvel_321Code.GDBox3Objects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoal3Objects2Objects = Hashtable.newFrom({"Goal3": gdjs.lvel_321Code.GDGoal3Objects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBox2Objects1Objects = Hashtable.newFrom({"Box2": gdjs.lvel_321Code.GDBox2Objects1});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoal2Objects1Objects = Hashtable.newFrom({"Goal2": gdjs.lvel_321Code.GDGoal2Objects1});
gdjs.lvel_321Code.eventsList6 = function(runtimeScene) {

{



}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() != 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() != 0);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.lvel_321Code.GDPlayerObjects2);
gdjs.lvel_321Code.GDMarkerObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : runtimeScene), gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects2Objects, (( gdjs.lvel_321Code.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.lvel_321Code.GDPlayerObjects2[0].getPointX("")), (( gdjs.lvel_321Code.GDPlayerObjects2.length === 0 ) ? 0 :gdjs.lvel_321Code.GDPlayerObjects2[0].getPointY("")), "");
}}

}


{


let stopDoWhile_0 = false;
do {
gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.lvel_321Code.GDBoxObjects3);
gdjs.copyArray(runtimeScene.getObjects("Box2"), gdjs.lvel_321Code.GDBox2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Box3"), gdjs.lvel_321Code.GDBox3Objects3);
gdjs.copyArray(runtimeScene.getObjects("Box4"), gdjs.lvel_321Code.GDBox4Objects3);
gdjs.copyArray(runtimeScene.getObjects("Box5"), gdjs.lvel_321Code.GDBox5Objects3);
gdjs.copyArray(runtimeScene.getObjects("Marker"), gdjs.lvel_321Code.GDMarkerObjects3);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.lvel_321Code.GDPlayerObjects3);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects3Objects, gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDPlayerObjects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox2Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox3Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox4Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox5Objects3Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
let isConditionTrue_0 = false;
if (true) {
{for(var i = 0, len = gdjs.lvel_321Code.GDBoxObjects3.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBoxObjects3[i].returnVariable(gdjs.lvel_321Code.GDBoxObjects3[i].getVariables().get("Direction")).setString("Move");
}
for(var i = 0, len = gdjs.lvel_321Code.GDPlayerObjects3.length ;i < len;++i) {
    gdjs.lvel_321Code.GDPlayerObjects3[i].returnVariable(gdjs.lvel_321Code.GDPlayerObjects3[i].getVariables().get("Direction")).setString("Move");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox2Objects3.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox2Objects3[i].returnVariable(gdjs.lvel_321Code.GDBox2Objects3[i].getVariables().get("Direction")).setString("Move");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox3Objects3.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox3Objects3[i].returnVariable(gdjs.lvel_321Code.GDBox3Objects3[i].getVariables().get("Direction")).setString("Move");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox4Objects3.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox4Objects3[i].returnVariable(gdjs.lvel_321Code.GDBox4Objects3[i].getVariables().get("Direction")).setString("Move");
}
for(var i = 0, len = gdjs.lvel_321Code.GDBox5Objects3.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox5Objects3[i].returnVariable(gdjs.lvel_321Code.GDBox5Objects3[i].getVariables().get("Direction")).setString("Move");
}
}{for(var i = 0, len = gdjs.lvel_321Code.GDMarkerObjects3.length ;i < len;++i) {
    gdjs.lvel_321Code.GDMarkerObjects3[i].setPosition((( gdjs.lvel_321Code.GDBox5Objects3.length === 0 ) ? (( gdjs.lvel_321Code.GDBox4Objects3.length === 0 ) ? (( gdjs.lvel_321Code.GDBox3Objects3.length === 0 ) ? (( gdjs.lvel_321Code.GDBox2Objects3.length === 0 ) ? (( gdjs.lvel_321Code.GDPlayerObjects3.length === 0 ) ? (( gdjs.lvel_321Code.GDBoxObjects3.length === 0 ) ? 0 :gdjs.lvel_321Code.GDBoxObjects3[0].getPointX("")) :gdjs.lvel_321Code.GDPlayerObjects3[0].getPointX("")) :gdjs.lvel_321Code.GDBox2Objects3[0].getPointX("")) :gdjs.lvel_321Code.GDBox3Objects3[0].getPointX("")) :gdjs.lvel_321Code.GDBox4Objects3[0].getPointX("")) :gdjs.lvel_321Code.GDBox5Objects3[0].getPointX("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0)),(( gdjs.lvel_321Code.GDBox5Objects3.length === 0 ) ? (( gdjs.lvel_321Code.GDBox4Objects3.length === 0 ) ? (( gdjs.lvel_321Code.GDBox3Objects3.length === 0 ) ? (( gdjs.lvel_321Code.GDBox2Objects3.length === 0 ) ? (( gdjs.lvel_321Code.GDPlayerObjects3.length === 0 ) ? (( gdjs.lvel_321Code.GDBoxObjects3.length === 0 ) ? 0 :gdjs.lvel_321Code.GDBoxObjects3[0].getPointY("")) :gdjs.lvel_321Code.GDPlayerObjects3[0].getPointY("")) :gdjs.lvel_321Code.GDBox2Objects3[0].getPointY("")) :gdjs.lvel_321Code.GDBox3Objects3[0].getPointY("")) :gdjs.lvel_321Code.GDBox4Objects3[0].getPointY("")) :gdjs.lvel_321Code.GDBox5Objects3[0].getPointY("")) + gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1)));
}
}
{ //Subevents: 
gdjs.lvel_321Code.eventsList3(runtimeScene);} //Subevents end.
}
} else stopDoWhile_0 = true; 
} while (!stopDoWhile_0);

}


{



}


{

gdjs.lvel_321Code.GDGoalObjects2.length = 0;

gdjs.lvel_321Code.GDGoal2Objects2.length = 0;

gdjs.lvel_321Code.GDGoal3Objects2.length = 0;

gdjs.lvel_321Code.GDGoal4Objects2.length = 0;

gdjs.lvel_321Code.GDGoal5Objects2.length = 0;

gdjs.lvel_321Code.GDMarkerObjects2.length = 0;

gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.lvel_321Code.GDGoalObjects2_1final.length = 0;
gdjs.lvel_321Code.GDGoal2Objects2_1final.length = 0;
gdjs.lvel_321Code.GDGoal3Objects2_1final.length = 0;
gdjs.lvel_321Code.GDGoal4Objects2_1final.length = 0;
gdjs.lvel_321Code.GDGoal5Objects2_1final.length = 0;
gdjs.lvel_321Code.GDMarkerObjects2_1final.length = 0;
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Marker"), gdjs.lvel_321Code.GDMarkerObjects3);
gdjs.copyArray(runtimeScene.getObjects("Tilemap_Obstacles"), gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects3);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects3Objects, gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDTilemap_95959595ObstaclesObjects3Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.lvel_321Code.GDMarkerObjects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDMarkerObjects2_1final.indexOf(gdjs.lvel_321Code.GDMarkerObjects3[j]) === -1 )
            gdjs.lvel_321Code.GDMarkerObjects2_1final.push(gdjs.lvel_321Code.GDMarkerObjects3[j]);
    }
    for (let j = 0, jLen = gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2_1final.indexOf(gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects3[j]) === -1 )
            gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2_1final.push(gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects3[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Goal"), gdjs.lvel_321Code.GDGoalObjects3);
gdjs.copyArray(runtimeScene.getObjects("Goal2"), gdjs.lvel_321Code.GDGoal2Objects3);
gdjs.copyArray(runtimeScene.getObjects("Goal3"), gdjs.lvel_321Code.GDGoal3Objects3);
gdjs.copyArray(runtimeScene.getObjects("Goal4"), gdjs.lvel_321Code.GDGoal4Objects3);
gdjs.copyArray(runtimeScene.getObjects("Goal5"), gdjs.lvel_321Code.GDGoal5Objects3);
gdjs.copyArray(runtimeScene.getObjects("Marker"), gdjs.lvel_321Code.GDMarkerObjects3);
{let isConditionTrue_2 = false;
isConditionTrue_2 = false;
isConditionTrue_2 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects3Objects, gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoalObjects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal2Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal3Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal4Objects3ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal5Objects3Objects, false, runtimeScene, false);
if (isConditionTrue_2) {
isConditionTrue_2 = false;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoalObjects3.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoalObjects3[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_2 = true;
        gdjs.lvel_321Code.GDGoalObjects3[k] = gdjs.lvel_321Code.GDGoalObjects3[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoalObjects3.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal2Objects3.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal2Objects3[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_2 = true;
        gdjs.lvel_321Code.GDGoal2Objects3[k] = gdjs.lvel_321Code.GDGoal2Objects3[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal2Objects3.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal3Objects3.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal3Objects3[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_2 = true;
        gdjs.lvel_321Code.GDGoal3Objects3[k] = gdjs.lvel_321Code.GDGoal3Objects3[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal3Objects3.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal4Objects3.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal4Objects3[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_2 = true;
        gdjs.lvel_321Code.GDGoal4Objects3[k] = gdjs.lvel_321Code.GDGoal4Objects3[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal4Objects3.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal5Objects3.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal5Objects3[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_2 = true;
        gdjs.lvel_321Code.GDGoal5Objects3[k] = gdjs.lvel_321Code.GDGoal5Objects3[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal5Objects3.length = k;
}
isConditionTrue_1 = isConditionTrue_2;
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.lvel_321Code.GDGoalObjects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDGoalObjects2_1final.indexOf(gdjs.lvel_321Code.GDGoalObjects3[j]) === -1 )
            gdjs.lvel_321Code.GDGoalObjects2_1final.push(gdjs.lvel_321Code.GDGoalObjects3[j]);
    }
    for (let j = 0, jLen = gdjs.lvel_321Code.GDGoal2Objects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDGoal2Objects2_1final.indexOf(gdjs.lvel_321Code.GDGoal2Objects3[j]) === -1 )
            gdjs.lvel_321Code.GDGoal2Objects2_1final.push(gdjs.lvel_321Code.GDGoal2Objects3[j]);
    }
    for (let j = 0, jLen = gdjs.lvel_321Code.GDGoal3Objects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDGoal3Objects2_1final.indexOf(gdjs.lvel_321Code.GDGoal3Objects3[j]) === -1 )
            gdjs.lvel_321Code.GDGoal3Objects2_1final.push(gdjs.lvel_321Code.GDGoal3Objects3[j]);
    }
    for (let j = 0, jLen = gdjs.lvel_321Code.GDGoal4Objects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDGoal4Objects2_1final.indexOf(gdjs.lvel_321Code.GDGoal4Objects3[j]) === -1 )
            gdjs.lvel_321Code.GDGoal4Objects2_1final.push(gdjs.lvel_321Code.GDGoal4Objects3[j]);
    }
    for (let j = 0, jLen = gdjs.lvel_321Code.GDGoal5Objects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDGoal5Objects2_1final.indexOf(gdjs.lvel_321Code.GDGoal5Objects3[j]) === -1 )
            gdjs.lvel_321Code.GDGoal5Objects2_1final.push(gdjs.lvel_321Code.GDGoal5Objects3[j]);
    }
    for (let j = 0, jLen = gdjs.lvel_321Code.GDMarkerObjects3.length; j < jLen ; ++j) {
        if ( gdjs.lvel_321Code.GDMarkerObjects2_1final.indexOf(gdjs.lvel_321Code.GDMarkerObjects3[j]) === -1 )
            gdjs.lvel_321Code.GDMarkerObjects2_1final.push(gdjs.lvel_321Code.GDMarkerObjects3[j]);
    }
}
}
{
gdjs.copyArray(gdjs.lvel_321Code.GDGoalObjects2_1final, gdjs.lvel_321Code.GDGoalObjects2);
gdjs.copyArray(gdjs.lvel_321Code.GDGoal2Objects2_1final, gdjs.lvel_321Code.GDGoal2Objects2);
gdjs.copyArray(gdjs.lvel_321Code.GDGoal3Objects2_1final, gdjs.lvel_321Code.GDGoal3Objects2);
gdjs.copyArray(gdjs.lvel_321Code.GDGoal4Objects2_1final, gdjs.lvel_321Code.GDGoal4Objects2);
gdjs.copyArray(gdjs.lvel_321Code.GDGoal5Objects2_1final, gdjs.lvel_321Code.GDGoal5Objects2);
gdjs.copyArray(gdjs.lvel_321Code.GDMarkerObjects2_1final, gdjs.lvel_321Code.GDMarkerObjects2);
gdjs.copyArray(gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2_1final, gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.lvel_321Code.GDMarkerObjects2 */
{for(var i = 0, len = gdjs.lvel_321Code.GDMarkerObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDMarkerObjects2[i].deleteFromScene(runtimeScene);
}
}
{ //Subevents
gdjs.lvel_321Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.lvel_321Code.GDBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("Box2"), gdjs.lvel_321Code.GDBox2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Box3"), gdjs.lvel_321Code.GDBox3Objects2);
gdjs.copyArray(runtimeScene.getObjects("Box4"), gdjs.lvel_321Code.GDBox4Objects2);
gdjs.copyArray(runtimeScene.getObjects("Box5"), gdjs.lvel_321Code.GDBox5Objects2);
gdjs.copyArray(runtimeScene.getObjects("Marker"), gdjs.lvel_321Code.GDMarkerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.lvel_321Code.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDMarkerObjects2Objects, gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDPlayerObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDBox5Objects2Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.lvel_321Code.GDMarkerObjects2 */
{for(var i = 0, len = gdjs.lvel_321Code.GDMarkerObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDMarkerObjects2[i].deleteFromScene(runtimeScene);
}
}
{ //Subevents
gdjs.lvel_321Code.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.lvel_321Code.GDBoxObjects2);
gdjs.copyArray(runtimeScene.getObjects("Goal"), gdjs.lvel_321Code.GDGoalObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBoxObjects2Objects, gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoalObjects2Objects, false, runtimeScene, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoalObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoalObjects2[i].getBehavior("Animation").getAnimationName() == "Empty" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoalObjects2[k] = gdjs.lvel_321Code.GDGoalObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoalObjects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.lvel_321Code.GDBoxObjects2 */
/* Reuse gdjs.lvel_321Code.GDGoalObjects2 */
{for(var i = 0, len = gdjs.lvel_321Code.GDBoxObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBoxObjects2[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.lvel_321Code.GDGoalObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDGoalObjects2[i].getBehavior("Animation").setAnimationName("Filled");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box5"), gdjs.lvel_321Code.GDBox5Objects2);
gdjs.copyArray(runtimeScene.getObjects("Goal5"), gdjs.lvel_321Code.GDGoal5Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBox5Objects2Objects, gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoal5Objects2Objects, false, runtimeScene, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal5Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal5Objects2[i].getBehavior("Animation").getAnimationName() == "Empty" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoal5Objects2[k] = gdjs.lvel_321Code.GDGoal5Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal5Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.lvel_321Code.GDBox5Objects2 */
/* Reuse gdjs.lvel_321Code.GDGoal5Objects2 */
{for(var i = 0, len = gdjs.lvel_321Code.GDBox5Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox5Objects2[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.lvel_321Code.GDGoal5Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDGoal5Objects2[i].getBehavior("Animation").setAnimationName("Filled");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box4"), gdjs.lvel_321Code.GDBox4Objects2);
gdjs.copyArray(runtimeScene.getObjects("Goal4"), gdjs.lvel_321Code.GDGoal4Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBox4Objects2Objects, gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoal4Objects2Objects, false, runtimeScene, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal4Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal4Objects2[i].getBehavior("Animation").getAnimationName() == "Empty" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoal4Objects2[k] = gdjs.lvel_321Code.GDGoal4Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal4Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.lvel_321Code.GDBox4Objects2 */
/* Reuse gdjs.lvel_321Code.GDGoal4Objects2 */
{for(var i = 0, len = gdjs.lvel_321Code.GDBox4Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox4Objects2[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.lvel_321Code.GDGoal4Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDGoal4Objects2[i].getBehavior("Animation").setAnimationName("Filled");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box3"), gdjs.lvel_321Code.GDBox3Objects2);
gdjs.copyArray(runtimeScene.getObjects("Goal3"), gdjs.lvel_321Code.GDGoal3Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBox3Objects2Objects, gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoal3Objects2Objects, false, runtimeScene, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal3Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal3Objects2[i].getBehavior("Animation").getAnimationName() == "Empty" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoal3Objects2[k] = gdjs.lvel_321Code.GDGoal3Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal3Objects2.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.lvel_321Code.GDBox3Objects2 */
/* Reuse gdjs.lvel_321Code.GDGoal3Objects2 */
{for(var i = 0, len = gdjs.lvel_321Code.GDBox3Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox3Objects2[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.lvel_321Code.GDGoal3Objects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDGoal3Objects2[i].getBehavior("Animation").setAnimationName("Filled");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box2"), gdjs.lvel_321Code.GDBox2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Goal2"), gdjs.lvel_321Code.GDGoal2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDBox2Objects1Objects, gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoal2Objects1Objects, false, runtimeScene, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal2Objects1.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal2Objects1[i].getBehavior("Animation").getAnimationName() == "Empty" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoal2Objects1[k] = gdjs.lvel_321Code.GDGoal2Objects1[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal2Objects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.lvel_321Code.GDBox2Objects1 */
/* Reuse gdjs.lvel_321Code.GDGoal2Objects1 */
{for(var i = 0, len = gdjs.lvel_321Code.GDBox2Objects1.length ;i < len;++i) {
    gdjs.lvel_321Code.GDBox2Objects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.lvel_321Code.GDGoal2Objects1.length ;i < len;++i) {
    gdjs.lvel_321Code.GDGoal2Objects1[i].getBehavior("Animation").setAnimationName("Filled");
}
}}

}


};gdjs.lvel_321Code.eventsList7 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("ResetGameButton"), gdjs.lvel_321Code.GDResetGameButtonObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDResetGameButtonObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDResetGameButtonObjects2[i].IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDResetGameButtonObjects2[k] = gdjs.lvel_321Code.GDResetGameButtonObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDResetGameButtonObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), false);
}}

}


{



}


};gdjs.lvel_321Code.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("timer"), gdjs.lvel_321Code.GDtimerObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(200 - gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSeconds(runtimeScene, "timerr"));
}{for(var i = 0, len = gdjs.lvel_321Code.GDtimerObjects2.length ;i < len;++i) {
    gdjs.lvel_321Code.GDtimerObjects2[i].getBehavior("Text").setText("Timer:" + gdjs.evtTools.common.toString(Math.round(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3)))));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "timerr") >= 200;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pauseTimer(runtimeScene, "timerr");
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "kamu kalah", false);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoalObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal5Objects2Objects = Hashtable.newFrom({"Goal": gdjs.lvel_321Code.GDGoalObjects2, "Goal2": gdjs.lvel_321Code.GDGoal2Objects2, "Goal3": gdjs.lvel_321Code.GDGoal3Objects2, "Goal4": gdjs.lvel_321Code.GDGoal4Objects2, "Goal5": gdjs.lvel_321Code.GDGoal5Objects2});
gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoalObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal5Objects2Objects = Hashtable.newFrom({"Goal": gdjs.lvel_321Code.GDGoalObjects2, "Goal2": gdjs.lvel_321Code.GDGoal2Objects2, "Goal3": gdjs.lvel_321Code.GDGoal3Objects2, "Goal4": gdjs.lvel_321Code.GDGoal4Objects2, "Goal5": gdjs.lvel_321Code.GDGoal5Objects2});
gdjs.lvel_321Code.eventsList9 = function(runtimeScene) {

{



}


{

gdjs.copyArray(runtimeScene.getObjects("Goal"), gdjs.lvel_321Code.GDGoalObjects2);
gdjs.copyArray(runtimeScene.getObjects("Goal2"), gdjs.lvel_321Code.GDGoal2Objects2);
gdjs.copyArray(runtimeScene.getObjects("Goal3"), gdjs.lvel_321Code.GDGoal3Objects2);
gdjs.copyArray(runtimeScene.getObjects("Goal4"), gdjs.lvel_321Code.GDGoal4Objects2);
gdjs.copyArray(runtimeScene.getObjects("Goal5"), gdjs.lvel_321Code.GDGoal5Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.camera.layerIsVisible(runtimeScene, "WinGame"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoalObjects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoalObjects2[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoalObjects2[k] = gdjs.lvel_321Code.GDGoalObjects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoalObjects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal2Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal2Objects2[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoal2Objects2[k] = gdjs.lvel_321Code.GDGoal2Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal2Objects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal3Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal3Objects2[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoal3Objects2[k] = gdjs.lvel_321Code.GDGoal3Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal3Objects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal4Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal4Objects2[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoal4Objects2[k] = gdjs.lvel_321Code.GDGoal4Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal4Objects2.length = k;
for (var i = 0, k = 0, l = gdjs.lvel_321Code.GDGoal5Objects2.length;i<l;++i) {
    if ( gdjs.lvel_321Code.GDGoal5Objects2[i].getBehavior("Animation").getAnimationName() == "Filled" ) {
        isConditionTrue_0 = true;
        gdjs.lvel_321Code.GDGoal5Objects2[k] = gdjs.lvel_321Code.GDGoal5Objects2[i];
        ++k;
    }
}
gdjs.lvel_321Code.GDGoal5Objects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.object.getSceneInstancesCount((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : runtimeScene), gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoalObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal5Objects2Objects) == gdjs.evtTools.object.getPickedInstancesCount(gdjs.lvel_321Code.mapOfGDgdjs_9546lvel_9595321Code_9546GDGoalObjects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal2Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal3Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal4Objects2ObjectsGDgdjs_9546lvel_9595321Code_9546GDGoal5Objects2Objects));
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "win 1", false);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};gdjs.lvel_321Code.eventsList10 = function(runtimeScene) {

{


gdjs.lvel_321Code.eventsList0(runtimeScene);
}


{


gdjs.lvel_321Code.eventsList2(runtimeScene);
}


{


gdjs.lvel_321Code.eventsList6(runtimeScene);
}


{



}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}}

}


{


gdjs.lvel_321Code.eventsList7(runtimeScene);
}


{


gdjs.lvel_321Code.eventsList8(runtimeScene);
}


{


gdjs.lvel_321Code.eventsList9(runtimeScene);
}


};

gdjs.lvel_321Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.lvel_321Code.GDPlayerObjects1.length = 0;
gdjs.lvel_321Code.GDPlayerObjects2.length = 0;
gdjs.lvel_321Code.GDPlayerObjects3.length = 0;
gdjs.lvel_321Code.GDBoxObjects1.length = 0;
gdjs.lvel_321Code.GDBoxObjects2.length = 0;
gdjs.lvel_321Code.GDBoxObjects3.length = 0;
gdjs.lvel_321Code.GDMarkerObjects1.length = 0;
gdjs.lvel_321Code.GDMarkerObjects2.length = 0;
gdjs.lvel_321Code.GDMarkerObjects3.length = 0;
gdjs.lvel_321Code.GDbgObjects1.length = 0;
gdjs.lvel_321Code.GDbgObjects2.length = 0;
gdjs.lvel_321Code.GDbgObjects3.length = 0;
gdjs.lvel_321Code.GDGoalObjects1.length = 0;
gdjs.lvel_321Code.GDGoalObjects2.length = 0;
gdjs.lvel_321Code.GDGoalObjects3.length = 0;
gdjs.lvel_321Code.GDResetGameButtonObjects1.length = 0;
gdjs.lvel_321Code.GDResetGameButtonObjects2.length = 0;
gdjs.lvel_321Code.GDResetGameButtonObjects3.length = 0;
gdjs.lvel_321Code.GDYouWinObjects1.length = 0;
gdjs.lvel_321Code.GDYouWinObjects2.length = 0;
gdjs.lvel_321Code.GDYouWinObjects3.length = 0;
gdjs.lvel_321Code.GDUpKeyObjects1.length = 0;
gdjs.lvel_321Code.GDUpKeyObjects2.length = 0;
gdjs.lvel_321Code.GDUpKeyObjects3.length = 0;
gdjs.lvel_321Code.GDRightKeyObjects1.length = 0;
gdjs.lvel_321Code.GDRightKeyObjects2.length = 0;
gdjs.lvel_321Code.GDRightKeyObjects3.length = 0;
gdjs.lvel_321Code.GDLeftKeyObjects1.length = 0;
gdjs.lvel_321Code.GDLeftKeyObjects2.length = 0;
gdjs.lvel_321Code.GDLeftKeyObjects3.length = 0;
gdjs.lvel_321Code.GDDownKeyObjects1.length = 0;
gdjs.lvel_321Code.GDDownKeyObjects2.length = 0;
gdjs.lvel_321Code.GDDownKeyObjects3.length = 0;
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects1.length = 0;
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2.length = 0;
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects3.length = 0;
gdjs.lvel_321Code.GDBox2Objects1.length = 0;
gdjs.lvel_321Code.GDBox2Objects2.length = 0;
gdjs.lvel_321Code.GDBox2Objects3.length = 0;
gdjs.lvel_321Code.GDBox3Objects1.length = 0;
gdjs.lvel_321Code.GDBox3Objects2.length = 0;
gdjs.lvel_321Code.GDBox3Objects3.length = 0;
gdjs.lvel_321Code.GDBox4Objects1.length = 0;
gdjs.lvel_321Code.GDBox4Objects2.length = 0;
gdjs.lvel_321Code.GDBox4Objects3.length = 0;
gdjs.lvel_321Code.GDBox5Objects1.length = 0;
gdjs.lvel_321Code.GDBox5Objects2.length = 0;
gdjs.lvel_321Code.GDBox5Objects3.length = 0;
gdjs.lvel_321Code.GDGoal2Objects1.length = 0;
gdjs.lvel_321Code.GDGoal2Objects2.length = 0;
gdjs.lvel_321Code.GDGoal2Objects3.length = 0;
gdjs.lvel_321Code.GDGoal3Objects1.length = 0;
gdjs.lvel_321Code.GDGoal3Objects2.length = 0;
gdjs.lvel_321Code.GDGoal3Objects3.length = 0;
gdjs.lvel_321Code.GDGoal4Objects1.length = 0;
gdjs.lvel_321Code.GDGoal4Objects2.length = 0;
gdjs.lvel_321Code.GDGoal4Objects3.length = 0;
gdjs.lvel_321Code.GDGoal5Objects1.length = 0;
gdjs.lvel_321Code.GDGoal5Objects2.length = 0;
gdjs.lvel_321Code.GDGoal5Objects3.length = 0;
gdjs.lvel_321Code.GDtimerObjects1.length = 0;
gdjs.lvel_321Code.GDtimerObjects2.length = 0;
gdjs.lvel_321Code.GDtimerObjects3.length = 0;

gdjs.lvel_321Code.eventsList10(runtimeScene);
gdjs.lvel_321Code.GDPlayerObjects1.length = 0;
gdjs.lvel_321Code.GDPlayerObjects2.length = 0;
gdjs.lvel_321Code.GDPlayerObjects3.length = 0;
gdjs.lvel_321Code.GDBoxObjects1.length = 0;
gdjs.lvel_321Code.GDBoxObjects2.length = 0;
gdjs.lvel_321Code.GDBoxObjects3.length = 0;
gdjs.lvel_321Code.GDMarkerObjects1.length = 0;
gdjs.lvel_321Code.GDMarkerObjects2.length = 0;
gdjs.lvel_321Code.GDMarkerObjects3.length = 0;
gdjs.lvel_321Code.GDbgObjects1.length = 0;
gdjs.lvel_321Code.GDbgObjects2.length = 0;
gdjs.lvel_321Code.GDbgObjects3.length = 0;
gdjs.lvel_321Code.GDGoalObjects1.length = 0;
gdjs.lvel_321Code.GDGoalObjects2.length = 0;
gdjs.lvel_321Code.GDGoalObjects3.length = 0;
gdjs.lvel_321Code.GDResetGameButtonObjects1.length = 0;
gdjs.lvel_321Code.GDResetGameButtonObjects2.length = 0;
gdjs.lvel_321Code.GDResetGameButtonObjects3.length = 0;
gdjs.lvel_321Code.GDYouWinObjects1.length = 0;
gdjs.lvel_321Code.GDYouWinObjects2.length = 0;
gdjs.lvel_321Code.GDYouWinObjects3.length = 0;
gdjs.lvel_321Code.GDUpKeyObjects1.length = 0;
gdjs.lvel_321Code.GDUpKeyObjects2.length = 0;
gdjs.lvel_321Code.GDUpKeyObjects3.length = 0;
gdjs.lvel_321Code.GDRightKeyObjects1.length = 0;
gdjs.lvel_321Code.GDRightKeyObjects2.length = 0;
gdjs.lvel_321Code.GDRightKeyObjects3.length = 0;
gdjs.lvel_321Code.GDLeftKeyObjects1.length = 0;
gdjs.lvel_321Code.GDLeftKeyObjects2.length = 0;
gdjs.lvel_321Code.GDLeftKeyObjects3.length = 0;
gdjs.lvel_321Code.GDDownKeyObjects1.length = 0;
gdjs.lvel_321Code.GDDownKeyObjects2.length = 0;
gdjs.lvel_321Code.GDDownKeyObjects3.length = 0;
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects1.length = 0;
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects2.length = 0;
gdjs.lvel_321Code.GDTilemap_9595ObstaclesObjects3.length = 0;
gdjs.lvel_321Code.GDBox2Objects1.length = 0;
gdjs.lvel_321Code.GDBox2Objects2.length = 0;
gdjs.lvel_321Code.GDBox2Objects3.length = 0;
gdjs.lvel_321Code.GDBox3Objects1.length = 0;
gdjs.lvel_321Code.GDBox3Objects2.length = 0;
gdjs.lvel_321Code.GDBox3Objects3.length = 0;
gdjs.lvel_321Code.GDBox4Objects1.length = 0;
gdjs.lvel_321Code.GDBox4Objects2.length = 0;
gdjs.lvel_321Code.GDBox4Objects3.length = 0;
gdjs.lvel_321Code.GDBox5Objects1.length = 0;
gdjs.lvel_321Code.GDBox5Objects2.length = 0;
gdjs.lvel_321Code.GDBox5Objects3.length = 0;
gdjs.lvel_321Code.GDGoal2Objects1.length = 0;
gdjs.lvel_321Code.GDGoal2Objects2.length = 0;
gdjs.lvel_321Code.GDGoal2Objects3.length = 0;
gdjs.lvel_321Code.GDGoal3Objects1.length = 0;
gdjs.lvel_321Code.GDGoal3Objects2.length = 0;
gdjs.lvel_321Code.GDGoal3Objects3.length = 0;
gdjs.lvel_321Code.GDGoal4Objects1.length = 0;
gdjs.lvel_321Code.GDGoal4Objects2.length = 0;
gdjs.lvel_321Code.GDGoal4Objects3.length = 0;
gdjs.lvel_321Code.GDGoal5Objects1.length = 0;
gdjs.lvel_321Code.GDGoal5Objects2.length = 0;
gdjs.lvel_321Code.GDGoal5Objects3.length = 0;
gdjs.lvel_321Code.GDtimerObjects1.length = 0;
gdjs.lvel_321Code.GDtimerObjects2.length = 0;
gdjs.lvel_321Code.GDtimerObjects3.length = 0;


return;

}

gdjs['lvel_321Code'] = gdjs.lvel_321Code;
