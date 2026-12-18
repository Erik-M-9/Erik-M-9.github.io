gdjs.Win_33Code = {};
gdjs.Win_33Code.localVariables = [];
gdjs.Win_33Code.idToCallbackMap = new Map();
gdjs.Win_33Code.GDWinObjects1= [];
gdjs.Win_33Code.GDWinObjects2= [];
gdjs.Win_33Code.GDQuestionObjects1= [];
gdjs.Win_33Code.GDQuestionObjects2= [];
gdjs.Win_33Code.GDOrnithomimusObjects1= [];
gdjs.Win_33Code.GDOrnithomimusObjects2= [];
gdjs.Win_33Code.GDYi_9595QiObjects1= [];
gdjs.Win_33Code.GDYi_9595QiObjects2= [];
gdjs.Win_33Code.GDKentrosaurusObjects1= [];
gdjs.Win_33Code.GDKentrosaurusObjects2= [];


gdjs.Win_33Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Win_33Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Win_33Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Win_33Code.GDOrnithomimusObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Win_33Code.GDOrnithomimusObjects1[k] = gdjs.Win_33Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Win_33Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Yi_Qi"), gdjs.Win_33Code.GDYi_9595QiObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Win_33Code.GDYi_9595QiObjects1.length;i<l;++i) {
    if ( gdjs.Win_33Code.GDYi_9595QiObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Win_33Code.GDYi_9595QiObjects1[k] = gdjs.Win_33Code.GDYi_9595QiObjects1[i];
        ++k;
    }
}
gdjs.Win_33Code.GDYi_9595QiObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1_2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Kentrosaurus"), gdjs.Win_33Code.GDKentrosaurusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Win_33Code.GDKentrosaurusObjects1.length;i<l;++i) {
    if ( gdjs.Win_33Code.GDKentrosaurusObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Win_33Code.GDKentrosaurusObjects1[k] = gdjs.Win_33Code.GDKentrosaurusObjects1[i];
        ++k;
    }
}
gdjs.Win_33Code.GDKentrosaurusObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1_3", false);
}
}

}


};

gdjs.Win_33Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Win_33Code.GDWinObjects1.length = 0;
gdjs.Win_33Code.GDWinObjects2.length = 0;
gdjs.Win_33Code.GDQuestionObjects1.length = 0;
gdjs.Win_33Code.GDQuestionObjects2.length = 0;
gdjs.Win_33Code.GDOrnithomimusObjects1.length = 0;
gdjs.Win_33Code.GDOrnithomimusObjects2.length = 0;
gdjs.Win_33Code.GDYi_9595QiObjects1.length = 0;
gdjs.Win_33Code.GDYi_9595QiObjects2.length = 0;
gdjs.Win_33Code.GDKentrosaurusObjects1.length = 0;
gdjs.Win_33Code.GDKentrosaurusObjects2.length = 0;

gdjs.Win_33Code.eventsList0(runtimeScene);
gdjs.Win_33Code.GDWinObjects1.length = 0;
gdjs.Win_33Code.GDWinObjects2.length = 0;
gdjs.Win_33Code.GDQuestionObjects1.length = 0;
gdjs.Win_33Code.GDQuestionObjects2.length = 0;
gdjs.Win_33Code.GDOrnithomimusObjects1.length = 0;
gdjs.Win_33Code.GDOrnithomimusObjects2.length = 0;
gdjs.Win_33Code.GDYi_9595QiObjects1.length = 0;
gdjs.Win_33Code.GDYi_9595QiObjects2.length = 0;
gdjs.Win_33Code.GDKentrosaurusObjects1.length = 0;
gdjs.Win_33Code.GDKentrosaurusObjects2.length = 0;


return;

}

gdjs['Win_33Code'] = gdjs.Win_33Code;
