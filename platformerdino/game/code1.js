gdjs.Start_32ScreenCode = {};
gdjs.Start_32ScreenCode.localVariables = [];
gdjs.Start_32ScreenCode.idToCallbackMap = new Map();
gdjs.Start_32ScreenCode.GDGroundObjects1= [];
gdjs.Start_32ScreenCode.GDGroundObjects2= [];
gdjs.Start_32ScreenCode.GDTreesObjects1= [];
gdjs.Start_32ScreenCode.GDTreesObjects2= [];
gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1= [];
gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects2= [];
gdjs.Start_32ScreenCode.GDTitleObjects1= [];
gdjs.Start_32ScreenCode.GDTitleObjects2= [];
gdjs.Start_32ScreenCode.GDExitObjects1= [];
gdjs.Start_32ScreenCode.GDExitObjects2= [];


gdjs.Start_32ScreenCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Start_Button"), gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length;i<l;++i) {
    if ( gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[k] = gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[i];
        ++k;
    }
}
gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "DinoSelect", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Start_Button"), gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length;i<l;++i) {
    if ( gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[i].IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[k] = gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[i];
        ++k;
    }
}
gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1 */
{for(var i = 0, len = gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length ;i < len;++i) {
    gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[i].getBehavior("Effect").enableEffect("Glow", true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Start_Button"), gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length;i<l;++i) {
    if ( gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[i].IsIdle(null) ) {
        isConditionTrue_0 = true;
        gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[k] = gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[i];
        ++k;
    }
}
gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1 */
{for(var i = 0, len = gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length ;i < len;++i) {
    gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1[i].getBehavior("Effect").enableEffect("Glow", false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.Start_32ScreenCode.GDExitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Start_32ScreenCode.GDExitObjects1.length;i<l;++i) {
    if ( gdjs.Start_32ScreenCode.GDExitObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Start_32ScreenCode.GDExitObjects1[k] = gdjs.Start_32ScreenCode.GDExitObjects1[i];
        ++k;
    }
}
gdjs.Start_32ScreenCode.GDExitObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


};

gdjs.Start_32ScreenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Start_32ScreenCode.GDGroundObjects1.length = 0;
gdjs.Start_32ScreenCode.GDGroundObjects2.length = 0;
gdjs.Start_32ScreenCode.GDTreesObjects1.length = 0;
gdjs.Start_32ScreenCode.GDTreesObjects2.length = 0;
gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length = 0;
gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects2.length = 0;
gdjs.Start_32ScreenCode.GDTitleObjects1.length = 0;
gdjs.Start_32ScreenCode.GDTitleObjects2.length = 0;
gdjs.Start_32ScreenCode.GDExitObjects1.length = 0;
gdjs.Start_32ScreenCode.GDExitObjects2.length = 0;

gdjs.Start_32ScreenCode.eventsList0(runtimeScene);
gdjs.Start_32ScreenCode.GDGroundObjects1.length = 0;
gdjs.Start_32ScreenCode.GDGroundObjects2.length = 0;
gdjs.Start_32ScreenCode.GDTreesObjects1.length = 0;
gdjs.Start_32ScreenCode.GDTreesObjects2.length = 0;
gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects1.length = 0;
gdjs.Start_32ScreenCode.GDStart_9595ButtonObjects2.length = 0;
gdjs.Start_32ScreenCode.GDTitleObjects1.length = 0;
gdjs.Start_32ScreenCode.GDTitleObjects2.length = 0;
gdjs.Start_32ScreenCode.GDExitObjects1.length = 0;
gdjs.Start_32ScreenCode.GDExitObjects2.length = 0;


return;

}

gdjs['Start_32ScreenCode'] = gdjs.Start_32ScreenCode;
