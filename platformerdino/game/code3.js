gdjs.You_32DiedCode = {};
gdjs.You_32DiedCode.localVariables = [];
gdjs.You_32DiedCode.idToCallbackMap = new Map();
gdjs.You_32DiedCode.GDOOFObjects1= [];
gdjs.You_32DiedCode.GDOOFObjects2= [];
gdjs.You_32DiedCode.GDGreenButtonObjects1= [];
gdjs.You_32DiedCode.GDGreenButtonObjects2= [];
gdjs.You_32DiedCode.GDGreenButton2Objects1= [];
gdjs.You_32DiedCode.GDGreenButton2Objects2= [];


gdjs.You_32DiedCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("GreenButton"), gdjs.You_32DiedCode.GDGreenButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.You_32DiedCode.GDGreenButtonObjects1.length;i<l;++i) {
    if ( gdjs.You_32DiedCode.GDGreenButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.You_32DiedCode.GDGreenButtonObjects1[k] = gdjs.You_32DiedCode.GDGreenButtonObjects1[i];
        ++k;
    }
}
gdjs.You_32DiedCode.GDGreenButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, runtimeScene.getGame().getVariables().getFromIndex(0).getAsString(), true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GreenButton2"), gdjs.You_32DiedCode.GDGreenButton2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.You_32DiedCode.GDGreenButton2Objects1.length;i<l;++i) {
    if ( gdjs.You_32DiedCode.GDGreenButton2Objects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.You_32DiedCode.GDGreenButton2Objects1[k] = gdjs.You_32DiedCode.GDGreenButton2Objects1[i];
        ++k;
    }
}
gdjs.You_32DiedCode.GDGreenButton2Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "DinoSelect", false);
}
}

}


};

gdjs.You_32DiedCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.You_32DiedCode.GDOOFObjects1.length = 0;
gdjs.You_32DiedCode.GDOOFObjects2.length = 0;
gdjs.You_32DiedCode.GDGreenButtonObjects1.length = 0;
gdjs.You_32DiedCode.GDGreenButtonObjects2.length = 0;
gdjs.You_32DiedCode.GDGreenButton2Objects1.length = 0;
gdjs.You_32DiedCode.GDGreenButton2Objects2.length = 0;

gdjs.You_32DiedCode.eventsList0(runtimeScene);
gdjs.You_32DiedCode.GDOOFObjects1.length = 0;
gdjs.You_32DiedCode.GDOOFObjects2.length = 0;
gdjs.You_32DiedCode.GDGreenButtonObjects1.length = 0;
gdjs.You_32DiedCode.GDGreenButtonObjects2.length = 0;
gdjs.You_32DiedCode.GDGreenButton2Objects1.length = 0;
gdjs.You_32DiedCode.GDGreenButton2Objects2.length = 0;


return;

}

gdjs['You_32DiedCode'] = gdjs.You_32DiedCode;
