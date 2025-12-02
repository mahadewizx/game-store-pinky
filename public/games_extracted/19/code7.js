gdjs.kamu_32kalah2Code = {};
gdjs.kamu_32kalah2Code.localVariables = [];
gdjs.kamu_32kalah2Code.GDNewTiledSpriteObjects1= [];
gdjs.kamu_32kalah2Code.GDNewTiledSpriteObjects2= [];
gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects1= [];
gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects2= [];


gdjs.kamu_32kalah2Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "game-over-39-199830.mp3", true, 100, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("BlackDecoratedButton"), gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects1.length;i<l;++i) {
    if ( gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects1[i].getBehavior("ButtonFSM").IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects1[k] = gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects1[i];
        ++k;
    }
}
gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "lvel2", false);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.kamu_32kalah2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.kamu_32kalah2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.kamu_32kalah2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects1.length = 0;
gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects2.length = 0;

gdjs.kamu_32kalah2Code.eventsList0(runtimeScene);
gdjs.kamu_32kalah2Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.kamu_32kalah2Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects1.length = 0;
gdjs.kamu_32kalah2Code.GDBlackDecoratedButtonObjects2.length = 0;


return;

}

gdjs['kamu_32kalah2Code'] = gdjs.kamu_32kalah2Code;
