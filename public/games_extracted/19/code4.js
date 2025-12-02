gdjs.petunjukCode = {};
gdjs.petunjukCode.localVariables = [];
gdjs.petunjukCode.GDNewTiledSpriteObjects1= [];
gdjs.petunjukCode.GDNewTiledSpriteObjects2= [];
gdjs.petunjukCode.GDBackObjects1= [];
gdjs.petunjukCode.GDBackObjects2= [];
gdjs.petunjukCode.GDNextObjects1= [];
gdjs.petunjukCode.GDNextObjects2= [];


gdjs.petunjukCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "game-music-8-bit-console-play-background-intro-theme-350759.mp3", false, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.petunjukCode.GDBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.petunjukCode.GDBackObjects1.length;i<l;++i) {
    if ( gdjs.petunjukCode.GDBackObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.petunjukCode.GDBackObjects1[k] = gdjs.petunjukCode.GDBackObjects1[i];
        ++k;
    }
}
gdjs.petunjukCode.GDBackObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "utama", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Next"), gdjs.petunjukCode.GDNextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.petunjukCode.GDNextObjects1.length;i<l;++i) {
    if ( gdjs.petunjukCode.GDNextObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.petunjukCode.GDNextObjects1[k] = gdjs.petunjukCode.GDNextObjects1[i];
        ++k;
    }
}
gdjs.petunjukCode.GDNextObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "lvel 1", false);
}}

}


};

gdjs.petunjukCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.petunjukCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.petunjukCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.petunjukCode.GDBackObjects1.length = 0;
gdjs.petunjukCode.GDBackObjects2.length = 0;
gdjs.petunjukCode.GDNextObjects1.length = 0;
gdjs.petunjukCode.GDNextObjects2.length = 0;

gdjs.petunjukCode.eventsList0(runtimeScene);
gdjs.petunjukCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.petunjukCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.petunjukCode.GDBackObjects1.length = 0;
gdjs.petunjukCode.GDBackObjects2.length = 0;
gdjs.petunjukCode.GDNextObjects1.length = 0;
gdjs.petunjukCode.GDNextObjects2.length = 0;


return;

}

gdjs['petunjukCode'] = gdjs.petunjukCode;
