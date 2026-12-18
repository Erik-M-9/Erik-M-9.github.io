gdjs.Loading_32ScreenCode = {};
gdjs.Loading_32ScreenCode.localVariables = [];
gdjs.Loading_32ScreenCode.idToCallbackMap = new Map();
gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects1= [];
gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects2= [];


gdjs.Loading_32ScreenCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Loading_Screen"), gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects1.length;i<l;++i) {
    if ( gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_0 = true;
        gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects1[k] = gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects1[i];
        ++k;
    }
}
gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Start Screen", false);
}
}

}


};

gdjs.Loading_32ScreenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects1.length = 0;
gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects2.length = 0;

gdjs.Loading_32ScreenCode.eventsList0(runtimeScene);
gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects1.length = 0;
gdjs.Loading_32ScreenCode.GDLoading_9595ScreenObjects2.length = 0;


return;

}

gdjs['Loading_32ScreenCode'] = gdjs.Loading_32ScreenCode;
