gdjs.win_321Code = {};
gdjs.win_321Code.localVariables = [];
gdjs.win_321Code.GDNewTiledSpriteObjects1= [];
gdjs.win_321Code.GDNewTiledSpriteObjects2= [];
gdjs.win_321Code.GDnextObjects1= [];
gdjs.win_321Code.GDnextObjects2= [];
gdjs.win_321Code.GDbackObjects1= [];
gdjs.win_321Code.GDbackObjects2= [];


gdjs.win_321Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "next-level-160613.mp3", true, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.win_321Code.GDnextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.win_321Code.GDnextObjects1.length;i<l;++i) {
    if ( gdjs.win_321Code.GDnextObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.win_321Code.GDnextObjects1[k] = gdjs.win_321Code.GDnextObjects1[i];
        ++k;
    }
}
gdjs.win_321Code.GDnextObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "lvel2", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.win_321Code.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.win_321Code.GDbackObjects1.length;i<l;++i) {
    if ( gdjs.win_321Code.GDbackObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.win_321Code.GDbackObjects1[k] = gdjs.win_321Code.GDbackObjects1[i];
        ++k;
    }
}
gdjs.win_321Code.GDbackObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "lvel 1", false);
}}

}


};

gdjs.win_321Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.win_321Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.win_321Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.win_321Code.GDnextObjects1.length = 0;
gdjs.win_321Code.GDnextObjects2.length = 0;
gdjs.win_321Code.GDbackObjects1.length = 0;
gdjs.win_321Code.GDbackObjects2.length = 0;

gdjs.win_321Code.eventsList0(runtimeScene);
gdjs.win_321Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.win_321Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.win_321Code.GDnextObjects1.length = 0;
gdjs.win_321Code.GDnextObjects2.length = 0;
gdjs.win_321Code.GDbackObjects1.length = 0;
gdjs.win_321Code.GDbackObjects2.length = 0;


return;

}

gdjs['win_321Code'] = gdjs.win_321Code;
