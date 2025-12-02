gdjs.win2Code = {};
gdjs.win2Code.localVariables = [];
gdjs.win2Code.GDNewTiledSpriteObjects1= [];
gdjs.win2Code.GDNewTiledSpriteObjects2= [];
gdjs.win2Code.GDnextrObjects1= [];
gdjs.win2Code.GDnextrObjects2= [];
gdjs.win2Code.GDbackObjects1= [];
gdjs.win2Code.GDbackObjects2= [];


gdjs.win2Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "next-level-160613.mp3", true, 100, 1);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("nextr"), gdjs.win2Code.GDnextrObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.win2Code.GDnextrObjects1.length;i<l;++i) {
    if ( gdjs.win2Code.GDnextrObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.win2Code.GDnextrObjects1[k] = gdjs.win2Code.GDnextrObjects1[i];
        ++k;
    }
}
gdjs.win2Code.GDnextrObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "lvel3", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.win2Code.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.win2Code.GDbackObjects1.length;i<l;++i) {
    if ( gdjs.win2Code.GDbackObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.win2Code.GDbackObjects1[k] = gdjs.win2Code.GDbackObjects1[i];
        ++k;
    }
}
gdjs.win2Code.GDbackObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "lvel2", false);
}}

}


};

gdjs.win2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.win2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.win2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.win2Code.GDnextrObjects1.length = 0;
gdjs.win2Code.GDnextrObjects2.length = 0;
gdjs.win2Code.GDbackObjects1.length = 0;
gdjs.win2Code.GDbackObjects2.length = 0;

gdjs.win2Code.eventsList0(runtimeScene);
gdjs.win2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.win2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.win2Code.GDnextrObjects1.length = 0;
gdjs.win2Code.GDnextrObjects2.length = 0;
gdjs.win2Code.GDbackObjects1.length = 0;
gdjs.win2Code.GDbackObjects2.length = 0;


return;

}

gdjs['win2Code'] = gdjs.win2Code;
