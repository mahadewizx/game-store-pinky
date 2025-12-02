gdjs.utamaCode = {};
gdjs.utamaCode.localVariables = [];
gdjs.utamaCode.GDNewTiledSpriteObjects1= [];
gdjs.utamaCode.GDNewTiledSpriteObjects2= [];
gdjs.utamaCode.GDplayObjects1= [];
gdjs.utamaCode.GDplayObjects2= [];


gdjs.utamaCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "game-music-8-bit-console-play-background-intro-theme-350759.mp3", false, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("play"), gdjs.utamaCode.GDplayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.utamaCode.GDplayObjects1.length;i<l;++i) {
    if ( gdjs.utamaCode.GDplayObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.utamaCode.GDplayObjects1[k] = gdjs.utamaCode.GDplayObjects1[i];
        ++k;
    }
}
gdjs.utamaCode.GDplayObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "petunjuk", false);
}{gdjs.evtTools.sound.playSound(runtimeScene, "f5d3ffae911b06f5a36cc912f77f25acdd0a6e0e2fad464b2a524ec3064881f2_Click_03.aac", false, 100, 1);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.utamaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.utamaCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.utamaCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.utamaCode.GDplayObjects1.length = 0;
gdjs.utamaCode.GDplayObjects2.length = 0;

gdjs.utamaCode.eventsList0(runtimeScene);
gdjs.utamaCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.utamaCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.utamaCode.GDplayObjects1.length = 0;
gdjs.utamaCode.GDplayObjects2.length = 0;


return;

}

gdjs['utamaCode'] = gdjs.utamaCode;
