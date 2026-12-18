gdjs.DinoSelectCode = {};
gdjs.DinoSelectCode.localVariables = [];
gdjs.DinoSelectCode.idToCallbackMap = new Map();
gdjs.DinoSelectCode.GDO_9595selectObjects1= [];
gdjs.DinoSelectCode.GDO_9595selectObjects2= [];
gdjs.DinoSelectCode.GDYi_9595selectObjects1= [];
gdjs.DinoSelectCode.GDYi_9595selectObjects2= [];
gdjs.DinoSelectCode.GDK_9595selectObjects1= [];
gdjs.DinoSelectCode.GDK_9595selectObjects2= [];
gdjs.DinoSelectCode.GDOrnithomimusObjects1= [];
gdjs.DinoSelectCode.GDOrnithomimusObjects2= [];
gdjs.DinoSelectCode.GDChoose_9595your_9595dinoObjects1= [];
gdjs.DinoSelectCode.GDChoose_9595your_9595dinoObjects2= [];
gdjs.DinoSelectCode.GDOObjects1= [];
gdjs.DinoSelectCode.GDOObjects2= [];
gdjs.DinoSelectCode.GDYiObjects1= [];
gdjs.DinoSelectCode.GDYiObjects2= [];
gdjs.DinoSelectCode.GDKObjects1= [];
gdjs.DinoSelectCode.GDKObjects2= [];
gdjs.DinoSelectCode.GDYi_9595QiObjects1= [];
gdjs.DinoSelectCode.GDYi_9595QiObjects2= [];
gdjs.DinoSelectCode.GDKenrosaurusObjects1= [];
gdjs.DinoSelectCode.GDKenrosaurusObjects2= [];
gdjs.DinoSelectCode.GDBackObjects1= [];
gdjs.DinoSelectCode.GDBackObjects2= [];


gdjs.DinoSelectCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("O_select"), gdjs.DinoSelectCode.GDO_9595selectObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DinoSelectCode.GDO_9595selectObjects1.length;i<l;++i) {
    if ( gdjs.DinoSelectCode.GDO_9595selectObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DinoSelectCode.GDO_9595selectObjects1[k] = gdjs.DinoSelectCode.GDO_9595selectObjects1[i];
        ++k;
    }
}
gdjs.DinoSelectCode.GDO_9595selectObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Level 1");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Yi_select"), gdjs.DinoSelectCode.GDYi_9595selectObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DinoSelectCode.GDYi_9595selectObjects1.length;i<l;++i) {
    if ( gdjs.DinoSelectCode.GDYi_9595selectObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DinoSelectCode.GDYi_9595selectObjects1[k] = gdjs.DinoSelectCode.GDYi_9595selectObjects1[i];
        ++k;
    }
}
gdjs.DinoSelectCode.GDYi_9595selectObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1_2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("K_select"), gdjs.DinoSelectCode.GDK_9595selectObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DinoSelectCode.GDK_9595selectObjects1.length;i<l;++i) {
    if ( gdjs.DinoSelectCode.GDK_9595selectObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DinoSelectCode.GDK_9595selectObjects1[k] = gdjs.DinoSelectCode.GDK_9595selectObjects1[i];
        ++k;
    }
}
gdjs.DinoSelectCode.GDK_9595selectObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 1_3", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.DinoSelectCode.GDBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DinoSelectCode.GDBackObjects1.length;i<l;++i) {
    if ( gdjs.DinoSelectCode.GDBackObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DinoSelectCode.GDBackObjects1[k] = gdjs.DinoSelectCode.GDBackObjects1[i];
        ++k;
    }
}
gdjs.DinoSelectCode.GDBackObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Start Screen", false);
}
}

}


};

gdjs.DinoSelectCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.DinoSelectCode.GDO_9595selectObjects1.length = 0;
gdjs.DinoSelectCode.GDO_9595selectObjects2.length = 0;
gdjs.DinoSelectCode.GDYi_9595selectObjects1.length = 0;
gdjs.DinoSelectCode.GDYi_9595selectObjects2.length = 0;
gdjs.DinoSelectCode.GDK_9595selectObjects1.length = 0;
gdjs.DinoSelectCode.GDK_9595selectObjects2.length = 0;
gdjs.DinoSelectCode.GDOrnithomimusObjects1.length = 0;
gdjs.DinoSelectCode.GDOrnithomimusObjects2.length = 0;
gdjs.DinoSelectCode.GDChoose_9595your_9595dinoObjects1.length = 0;
gdjs.DinoSelectCode.GDChoose_9595your_9595dinoObjects2.length = 0;
gdjs.DinoSelectCode.GDOObjects1.length = 0;
gdjs.DinoSelectCode.GDOObjects2.length = 0;
gdjs.DinoSelectCode.GDYiObjects1.length = 0;
gdjs.DinoSelectCode.GDYiObjects2.length = 0;
gdjs.DinoSelectCode.GDKObjects1.length = 0;
gdjs.DinoSelectCode.GDKObjects2.length = 0;
gdjs.DinoSelectCode.GDYi_9595QiObjects1.length = 0;
gdjs.DinoSelectCode.GDYi_9595QiObjects2.length = 0;
gdjs.DinoSelectCode.GDKenrosaurusObjects1.length = 0;
gdjs.DinoSelectCode.GDKenrosaurusObjects2.length = 0;
gdjs.DinoSelectCode.GDBackObjects1.length = 0;
gdjs.DinoSelectCode.GDBackObjects2.length = 0;

gdjs.DinoSelectCode.eventsList0(runtimeScene);
gdjs.DinoSelectCode.GDO_9595selectObjects1.length = 0;
gdjs.DinoSelectCode.GDO_9595selectObjects2.length = 0;
gdjs.DinoSelectCode.GDYi_9595selectObjects1.length = 0;
gdjs.DinoSelectCode.GDYi_9595selectObjects2.length = 0;
gdjs.DinoSelectCode.GDK_9595selectObjects1.length = 0;
gdjs.DinoSelectCode.GDK_9595selectObjects2.length = 0;
gdjs.DinoSelectCode.GDOrnithomimusObjects1.length = 0;
gdjs.DinoSelectCode.GDOrnithomimusObjects2.length = 0;
gdjs.DinoSelectCode.GDChoose_9595your_9595dinoObjects1.length = 0;
gdjs.DinoSelectCode.GDChoose_9595your_9595dinoObjects2.length = 0;
gdjs.DinoSelectCode.GDOObjects1.length = 0;
gdjs.DinoSelectCode.GDOObjects2.length = 0;
gdjs.DinoSelectCode.GDYiObjects1.length = 0;
gdjs.DinoSelectCode.GDYiObjects2.length = 0;
gdjs.DinoSelectCode.GDKObjects1.length = 0;
gdjs.DinoSelectCode.GDKObjects2.length = 0;
gdjs.DinoSelectCode.GDYi_9595QiObjects1.length = 0;
gdjs.DinoSelectCode.GDYi_9595QiObjects2.length = 0;
gdjs.DinoSelectCode.GDKenrosaurusObjects1.length = 0;
gdjs.DinoSelectCode.GDKenrosaurusObjects2.length = 0;
gdjs.DinoSelectCode.GDBackObjects1.length = 0;
gdjs.DinoSelectCode.GDBackObjects2.length = 0;


return;

}

gdjs['DinoSelectCode'] = gdjs.DinoSelectCode;
