gdjs.win3Code = {};
gdjs.win3Code.localVariables = [];
gdjs.win3Code.GDNewTiledSpriteObjects1= [];
gdjs.win3Code.GDNewTiledSpriteObjects2= [];
gdjs.win3Code.GDnextObjects1= [];
gdjs.win3Code.GDnextObjects2= [];
gdjs.win3Code.GDbsckObjects1= [];
gdjs.win3Code.GDbsckObjects2= [];


gdjs.win3Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "brass-fanfare-with-timpani-and-winchimes-reverberated-146260.mp3", true, 100, 1);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("next"), gdjs.win3Code.GDnextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.win3Code.GDnextObjects1.length;i<l;++i) {
    if ( gdjs.win3Code.GDnextObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.win3Code.GDnextObjects1[k] = gdjs.win3Code.GDnextObjects1[i];
        ++k;
    }
}
gdjs.win3Code.GDnextObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "utama", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("bsck"), gdjs.win3Code.GDbsckObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.win3Code.GDbsckObjects1.length;i<l;++i) {
    if ( gdjs.win3Code.GDbsckObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.win3Code.GDbsckObjects1[k] = gdjs.win3Code.GDbsckObjects1[i];
        ++k;
    }
}
gdjs.win3Code.GDbsckObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "win3", false);
}}

}


};

gdjs.win3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.win3Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.win3Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.win3Code.GDnextObjects1.length = 0;
gdjs.win3Code.GDnextObjects2.length = 0;
gdjs.win3Code.GDbsckObjects1.length = 0;
gdjs.win3Code.GDbsckObjects2.length = 0;

gdjs.win3Code.eventsList0(runtimeScene);
gdjs.win3Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.win3Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.win3Code.GDnextObjects1.length = 0;
gdjs.win3Code.GDnextObjects2.length = 0;
gdjs.win3Code.GDbsckObjects1.length = 0;
gdjs.win3Code.GDbsckObjects2.length = 0;


return;

}

gdjs['win3Code'] = gdjs.win3Code;
