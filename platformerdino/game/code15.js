gdjs.Level_324Code = {};
gdjs.Level_324Code.localVariables = [];
gdjs.Level_324Code.idToCallbackMap = new Map();
gdjs.Level_324Code.GDGroundObjects1_1final = [];

gdjs.Level_324Code.GDOrnithomimusObjects1_1final = [];

gdjs.Level_324Code.GDPlatformsObjects1_1final = [];

gdjs.Level_324Code.GDGroundObjects1= [];
gdjs.Level_324Code.GDGroundObjects2= [];
gdjs.Level_324Code.GDGroundObjects3= [];
gdjs.Level_324Code.GDPlatformsObjects1= [];
gdjs.Level_324Code.GDPlatformsObjects2= [];
gdjs.Level_324Code.GDPlatformsObjects3= [];
gdjs.Level_324Code.GDWinObjects1= [];
gdjs.Level_324Code.GDWinObjects2= [];
gdjs.Level_324Code.GDWinObjects3= [];
gdjs.Level_324Code.GDSpikeObjects1= [];
gdjs.Level_324Code.GDSpikeObjects2= [];
gdjs.Level_324Code.GDSpikeObjects3= [];
gdjs.Level_324Code.GDTreesObjects1= [];
gdjs.Level_324Code.GDTreesObjects2= [];
gdjs.Level_324Code.GDTreesObjects3= [];
gdjs.Level_324Code.GDFall_9595DeathObjects1= [];
gdjs.Level_324Code.GDFall_9595DeathObjects2= [];
gdjs.Level_324Code.GDFall_9595DeathObjects3= [];
gdjs.Level_324Code.GDYou_9595Win_9595Objects1= [];
gdjs.Level_324Code.GDYou_9595Win_9595Objects2= [];
gdjs.Level_324Code.GDYou_9595Win_9595Objects3= [];
gdjs.Level_324Code.GDSlicerObjects1= [];
gdjs.Level_324Code.GDSlicerObjects2= [];
gdjs.Level_324Code.GDSlicerObjects3= [];
gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1= [];
gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects2= [];
gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects3= [];
gdjs.Level_324Code.GDSlicer_9595AlarmObjects1= [];
gdjs.Level_324Code.GDSlicer_9595AlarmObjects2= [];
gdjs.Level_324Code.GDSlicer_9595AlarmObjects3= [];
gdjs.Level_324Code.GDHintsObjects1= [];
gdjs.Level_324Code.GDHintsObjects2= [];
gdjs.Level_324Code.GDHintsObjects3= [];
gdjs.Level_324Code.GDOrnithomimusObjects1= [];
gdjs.Level_324Code.GDOrnithomimusObjects2= [];
gdjs.Level_324Code.GDOrnithomimusObjects3= [];
gdjs.Level_324Code.GDjumpboostObjects1= [];
gdjs.Level_324Code.GDjumpboostObjects2= [];
gdjs.Level_324Code.GDjumpboostObjects3= [];
gdjs.Level_324Code.GDDroneObjects1= [];
gdjs.Level_324Code.GDDroneObjects2= [];
gdjs.Level_324Code.GDDroneObjects3= [];
gdjs.Level_324Code.GDDrone_9595AlarmObjects1= [];
gdjs.Level_324Code.GDDrone_9595AlarmObjects2= [];
gdjs.Level_324Code.GDDrone_9595AlarmObjects3= [];


gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSpikeObjects1Objects = Hashtable.newFrom({"Spike": gdjs.Level_324Code.GDSpikeObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDWinObjects1Objects = Hashtable.newFrom({"Win": gdjs.Level_324Code.GDWinObjects1});
gdjs.Level_324Code.asyncCallback28939836 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level_324Code.localVariables);
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Level 5");
}
gdjs.Level_324Code.localVariables.length = 0;
}
gdjs.Level_324Code.idToCallbackMap.set(28939836, gdjs.Level_324Code.asyncCallback28939836);
gdjs.Level_324Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level_324Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Level_324Code.asyncCallback28939836(runtimeScene, asyncObjectsList)), 28939836, asyncObjectsList);
}
}

}


};gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDWinObjects1Objects = Hashtable.newFrom({"Win": gdjs.Level_324Code.GDWinObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDWinObjects1Objects = Hashtable.newFrom({"Win": gdjs.Level_324Code.GDWinObjects1});
gdjs.Level_324Code.asyncCallback28948804 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level_324Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects2);

{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects2.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects2[i].getBehavior("Animation").setAnimationName("Idle");
}
}
gdjs.Level_324Code.localVariables.length = 0;
}
gdjs.Level_324Code.idToCallbackMap.set(28948804, gdjs.Level_324Code.asyncCallback28948804);
gdjs.Level_324Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level_324Code.localVariables);
for (const obj of gdjs.Level_324Code.GDOrnithomimusObjects1) asyncObjectsList.addObject("Ornithomimus", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Level_324Code.asyncCallback28948804(runtimeScene, asyncObjectsList)), 28948804, asyncObjectsList);
}
}

}


};gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDFall_95959595DeathObjects1Objects = Hashtable.newFrom({"Fall_Death": gdjs.Level_324Code.GDFall_9595DeathObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects = Hashtable.newFrom({"Slicer": gdjs.Level_324Code.GDSlicerObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSpikeObjects1Objects = Hashtable.newFrom({"Spike": gdjs.Level_324Code.GDSpikeObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects = Hashtable.newFrom({"Slicer": gdjs.Level_324Code.GDSlicerObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDFall_95959595DeathObjects1Objects = Hashtable.newFrom({"Fall_Death": gdjs.Level_324Code.GDFall_9595DeathObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicer_95959595AlarmObjects1Objects = Hashtable.newFrom({"Slicer_Alarm": gdjs.Level_324Code.GDSlicer_9595AlarmObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects = Hashtable.newFrom({"Slicer": gdjs.Level_324Code.GDSlicerObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects = Hashtable.newFrom({"Slicer": gdjs.Level_324Code.GDSlicerObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects = Hashtable.newFrom({"Slicer": gdjs.Level_324Code.GDSlicerObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects = Hashtable.newFrom({"Slicer": gdjs.Level_324Code.GDSlicerObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects = Hashtable.newFrom({"Slicer": gdjs.Level_324Code.GDSlicerObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects = Hashtable.newFrom({"Slicer": gdjs.Level_324Code.GDSlicerObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects2});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDGroundObjects2Objects = Hashtable.newFrom({"Ground": gdjs.Level_324Code.GDGroundObjects2});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects2});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDPlatformsObjects2Objects = Hashtable.newFrom({"Platforms": gdjs.Level_324Code.GDPlatformsObjects2});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDjumpboostObjects1Objects = Hashtable.newFrom({"jumpboost": gdjs.Level_324Code.GDjumpboostObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDjumpboostObjects1Objects = Hashtable.newFrom({"jumpboost": gdjs.Level_324Code.GDjumpboostObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects2});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDGroundObjects2Objects = Hashtable.newFrom({"Ground": gdjs.Level_324Code.GDGroundObjects2});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects2});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDPlatformsObjects2Objects = Hashtable.newFrom({"Platforms": gdjs.Level_324Code.GDPlatformsObjects2});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDjumpboostObjects1Objects = Hashtable.newFrom({"jumpboost": gdjs.Level_324Code.GDjumpboostObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDrone_95959595AlarmObjects1Objects = Hashtable.newFrom({"Drone_Alarm": gdjs.Level_324Code.GDDrone_9595AlarmObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects2Objects = Hashtable.newFrom({"Drone": gdjs.Level_324Code.GDDroneObjects2});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects2});
gdjs.Level_324Code.eventsList2 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects2);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects2);

elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects2Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects, 10, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDDroneObjects2 */
{for(var i = 0, len = gdjs.Level_324Code.GDDroneObjects2.length ;i < len;++i) {
    gdjs.Level_324Code.GDDroneObjects2[i].clearForces();
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
{for(var i = 0, len = gdjs.Level_324Code.GDDroneObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDDroneObjects1[i].addForceTowardObject((gdjs.Level_324Code.GDOrnithomimusObjects1.length !== 0 ? gdjs.Level_324Code.GDOrnithomimusObjects1[0] : null), 200, 0);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects = Hashtable.newFrom({"Drone": gdjs.Level_324Code.GDDroneObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects = Hashtable.newFrom({"Drone": gdjs.Level_324Code.GDDroneObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects = Hashtable.newFrom({"Drone": gdjs.Level_324Code.GDDroneObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects = Hashtable.newFrom({"Drone": gdjs.Level_324Code.GDDroneObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects = Hashtable.newFrom({"Ornithomimus": gdjs.Level_324Code.GDOrnithomimusObjects1});
gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects = Hashtable.newFrom({"Drone": gdjs.Level_324Code.GDDroneObjects1});
gdjs.Level_324Code.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus_Health"), gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1[i].setBBText("HP: 100");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "slicer_cooldown");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Ornithomimus Kick");
}
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].resetTimer("Ornithomimus Kick");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Ornithomimus Peck");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Ornithomimus Heal");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(100);
}
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].returnVariable(gdjs.Level_324Code.GDSlicerObjects1[i].getVariables().getFromIndex(0)).setNumber(150);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(7).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Ornithomimus Heal") >= 10;
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).add(5);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Ornithomimus Heal");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Spike"), gdjs.Level_324Code.GDSpikeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSpikeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setString("Level 4");
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "You Died");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Win"), gdjs.Level_324Code.GDWinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDWinObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
gdjs.copyArray(runtimeScene.getObjects("You_Win_"), gdjs.Level_324Code.GDYou_9595Win_9595Objects1);
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").setGravity(50000);
}
}
{for(var i = 0, len = gdjs.Level_324Code.GDYou_9595Win_9595Objects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDYou_9595Win_9595Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Level_324Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Win"), gdjs.Level_324Code.GDWinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDWinObjects1Objects, true, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Flippable").flipX(false);
}
}
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Win"), gdjs.Level_324Code.GDWinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDWinObjects1Objects, true, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Flippable").flipX(true);
}
}
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").getCurrentSpeed() == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{gdjs.Level_324Code.GDOrnithomimusObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(gdjs.Level_324Code.GDOrnithomimusObjects1, gdjs.Level_324Code.GDOrnithomimusObjects2);

for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects2.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects2[i].getBehavior("Animation").getAnimationName() == "Run" ) {
        isConditionTrue_1 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects2[k] = gdjs.Level_324Code.GDOrnithomimusObjects2[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Level_324Code.GDOrnithomimusObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDOrnithomimusObjects1_1final.indexOf(gdjs.Level_324Code.GDOrnithomimusObjects2[j]) === -1 )
            gdjs.Level_324Code.GDOrnithomimusObjects1_1final.push(gdjs.Level_324Code.GDOrnithomimusObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Level_324Code.GDOrnithomimusObjects1, gdjs.Level_324Code.GDOrnithomimusObjects2);

for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects2.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects2[i].getBehavior("Animation").getAnimationName() == "Jump" ) {
        isConditionTrue_1 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects2[k] = gdjs.Level_324Code.GDOrnithomimusObjects2[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Level_324Code.GDOrnithomimusObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDOrnithomimusObjects1_1final.indexOf(gdjs.Level_324Code.GDOrnithomimusObjects2[j]) === -1 )
            gdjs.Level_324Code.GDOrnithomimusObjects1_1final.push(gdjs.Level_324Code.GDOrnithomimusObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Level_324Code.GDOrnithomimusObjects1_1final, gdjs.Level_324Code.GDOrnithomimusObjects1);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").getCurrentSpeed() != 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() != "Run" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() != "Kick" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() != "Peck" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() != "Running Peck" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Run");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() != "Jump" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Jump");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "f");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Kick");
}
}
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").setCurrentSpeed(0);
}
}

{ //Subevents
gdjs.Level_324Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fall_Death"), gdjs.Level_324Code.GDFall_9595DeathObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDFall_95959595DeathObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setString("Level 4");
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "You Died");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").isFalling() ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() != "Jump" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Jump");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDSlicerObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDSlicerObjects1[i].getVariableNumber(gdjs.Level_324Code.GDSlicerObjects1[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDSlicerObjects1[k] = gdjs.Level_324Code.GDSlicerObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDSlicerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Spike"), gdjs.Level_324Code.GDSpikeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSpikeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fall_Death"), gdjs.Level_324Code.GDFall_9595DeathObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDFall_95959595DeathObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus_Health"), gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1);
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1[i].setPosition(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0) - (gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1[i].getWidth()) / 2,gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) - 500);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").getCurrentSpeed() == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() == "Idle" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Peck");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() == "Peck" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").getCurrentSpeed() != 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( !(gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").isFalling()) ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( !(gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").isJumping()) ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName(gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() + ("Running Peck"));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() == "Kick" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").setCurrentSpeed(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer_Alarm"), gdjs.Level_324Code.GDSlicer_9595AlarmObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicer_95959595AlarmObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(2).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].getBehavior("PlatformerObject").setCurrentSpeed(0);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setBoolean(false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Level_324Code.GDOrnithomimusObjects1.length === 0 ) ? 0 :gdjs.Level_324Code.GDOrnithomimusObjects1[0].getPointX("")) > (( gdjs.Level_324Code.GDSlicerObjects1.length === 0 ) ? 0 :gdjs.Level_324Code.GDSlicerObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(2).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].getBehavior("PlatformerObject").setCurrentSpeed(450);
}
}
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.Level_324Code.GDOrnithomimusObjects1.length === 0 ) ? 0 :gdjs.Level_324Code.GDOrnithomimusObjects1[0].getPointX("")) < (( gdjs.Level_324Code.GDSlicerObjects1.length === 0 ) ? 0 :gdjs.Level_324Code.GDSlicerObjects1[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(2).getAsBoolean();
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].getBehavior("PlatformerObject").setCurrentSpeed(-450);
}
}
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].getBehavior("Animation").setAnimationName("Attack");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].getBehavior("Animation").setAnimationName("Drive");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDSlicerObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDSlicerObjects1[i].getBehavior("Animation").getAnimationName() == "Attack" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDSlicerObjects1[k] = gdjs.Level_324Code.GDSlicerObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDSlicerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "slicer_cooldown") > 3;
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "slicer_cooldown");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).sub(15);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() == "Kick" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getTimerElapsedTimeInSecondsOrNaN("Ornithomimus Kick") > 1 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].resetTimer("Ornithomimus Kick");
}
}
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].returnVariable(gdjs.Level_324Code.GDSlicerObjects1[i].getVariables().getFromIndex(0)).sub(15);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus_Health"), gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1);
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1[i].setBBText("HP: " + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber()));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() >= 100);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(100);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(0).setString("Level 4");
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "You Died");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "r");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus_Health"), gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1);
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1[i].setBBText("HP: 100");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "slicer_cooldown");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Ornithomimus Kick");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Ornithomimus Peck");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Ornithomimus Heal");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(100);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level 4", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("Slicer"), gdjs.Level_324Code.GDSlicerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() == "Peck" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDSlicerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getTimerElapsedTimeInSecondsOrNaN("Ornithomimus Peck") > 1 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
/* Reuse gdjs.Level_324Code.GDSlicerObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDSlicerObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDSlicerObjects1[i].returnVariable(gdjs.Level_324Code.GDSlicerObjects1[i].getVariables().getFromIndex(0)).sub(5);
}
}
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].resetTimer("Ornithomimus Peck");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() == "Run" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Running Peck");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").getAnimationName() == "Running Peck" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").getCurrentSpeed() == 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Peck");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
if (isConditionTrue_0) {
{gdjs.evtTools.variable.toggleVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( !(gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Peck");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.Level_324Code.GDGroundObjects1.length = 0;

gdjs.Level_324Code.GDPlatformsObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{gdjs.Level_324Code.GDGroundObjects1_1final.length = 0;
gdjs.Level_324Code.GDOrnithomimusObjects1_1final.length = 0;
gdjs.Level_324Code.GDPlatformsObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Ground"), gdjs.Level_324Code.GDGroundObjects2);
gdjs.copyArray(gdjs.Level_324Code.GDOrnithomimusObjects1, gdjs.Level_324Code.GDOrnithomimusObjects2);

isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDGroundObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Level_324Code.GDGroundObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDGroundObjects1_1final.indexOf(gdjs.Level_324Code.GDGroundObjects2[j]) === -1 )
            gdjs.Level_324Code.GDGroundObjects1_1final.push(gdjs.Level_324Code.GDGroundObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Level_324Code.GDOrnithomimusObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDOrnithomimusObjects1_1final.indexOf(gdjs.Level_324Code.GDOrnithomimusObjects2[j]) === -1 )
            gdjs.Level_324Code.GDOrnithomimusObjects1_1final.push(gdjs.Level_324Code.GDOrnithomimusObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Level_324Code.GDOrnithomimusObjects1, gdjs.Level_324Code.GDOrnithomimusObjects2);

gdjs.copyArray(runtimeScene.getObjects("Platforms"), gdjs.Level_324Code.GDPlatformsObjects2);
isConditionTrue_1 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDPlatformsObjects2Objects, false, runtimeScene, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Level_324Code.GDOrnithomimusObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDOrnithomimusObjects1_1final.indexOf(gdjs.Level_324Code.GDOrnithomimusObjects2[j]) === -1 )
            gdjs.Level_324Code.GDOrnithomimusObjects1_1final.push(gdjs.Level_324Code.GDOrnithomimusObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Level_324Code.GDPlatformsObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDPlatformsObjects1_1final.indexOf(gdjs.Level_324Code.GDPlatformsObjects2[j]) === -1 )
            gdjs.Level_324Code.GDPlatformsObjects1_1final.push(gdjs.Level_324Code.GDPlatformsObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Level_324Code.GDGroundObjects1_1final, gdjs.Level_324Code.GDGroundObjects1);
gdjs.copyArray(gdjs.Level_324Code.GDOrnithomimusObjects1_1final, gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(gdjs.Level_324Code.GDPlatformsObjects1_1final, gdjs.Level_324Code.GDPlatformsObjects1);
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("Animation").setAnimationName("Running Peck");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("jumpboost"), gdjs.Level_324Code.GDjumpboostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDjumpboostObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(runtimeScene.getObjects("jumpboost"), gdjs.Level_324Code.GDjumpboostObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDjumpboostObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").setJumpSpeed(gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").getJumpSpeed() + (100));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("jumpboost"), gdjs.Level_324Code.GDjumpboostObjects1);
gdjs.Level_324Code.GDGroundObjects1.length = 0;

gdjs.Level_324Code.GDOrnithomimusObjects1.length = 0;

gdjs.Level_324Code.GDPlatformsObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.Level_324Code.GDGroundObjects1_1final.length = 0;
gdjs.Level_324Code.GDOrnithomimusObjects1_1final.length = 0;
gdjs.Level_324Code.GDPlatformsObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Ground"), gdjs.Level_324Code.GDGroundObjects2);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects2);
isConditionTrue_1 = gdjs.evtTools.platform.isOnPlatform(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects, "PlatformerObject", gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDGroundObjects2Objects, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Level_324Code.GDGroundObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDGroundObjects1_1final.indexOf(gdjs.Level_324Code.GDGroundObjects2[j]) === -1 )
            gdjs.Level_324Code.GDGroundObjects1_1final.push(gdjs.Level_324Code.GDGroundObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Level_324Code.GDOrnithomimusObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDOrnithomimusObjects1_1final.indexOf(gdjs.Level_324Code.GDOrnithomimusObjects2[j]) === -1 )
            gdjs.Level_324Code.GDOrnithomimusObjects1_1final.push(gdjs.Level_324Code.GDOrnithomimusObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects2);
gdjs.copyArray(runtimeScene.getObjects("Platforms"), gdjs.Level_324Code.GDPlatformsObjects2);
isConditionTrue_1 = gdjs.evtTools.platform.isOnPlatform(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects2Objects, "PlatformerObject", gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDPlatformsObjects2Objects, false);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.Level_324Code.GDOrnithomimusObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDOrnithomimusObjects1_1final.indexOf(gdjs.Level_324Code.GDOrnithomimusObjects2[j]) === -1 )
            gdjs.Level_324Code.GDOrnithomimusObjects1_1final.push(gdjs.Level_324Code.GDOrnithomimusObjects2[j]);
    }
    for (let j = 0, jLen = gdjs.Level_324Code.GDPlatformsObjects2.length; j < jLen ; ++j) {
        if ( gdjs.Level_324Code.GDPlatformsObjects1_1final.indexOf(gdjs.Level_324Code.GDPlatformsObjects2[j]) === -1 )
            gdjs.Level_324Code.GDPlatformsObjects1_1final.push(gdjs.Level_324Code.GDPlatformsObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.Level_324Code.GDGroundObjects1_1final, gdjs.Level_324Code.GDGroundObjects1);
gdjs.copyArray(gdjs.Level_324Code.GDOrnithomimusObjects1_1final, gdjs.Level_324Code.GDOrnithomimusObjects1);
gdjs.copyArray(gdjs.Level_324Code.GDPlatformsObjects1_1final, gdjs.Level_324Code.GDPlatformsObjects1);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDjumpboostObjects1Objects, true, runtimeScene, false);
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDOrnithomimusObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDOrnithomimusObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").setJumpSpeed(900);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "HealCode_cooldown");
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "h");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "HealCode_cooldown") > 2;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "HealCode_cooldown");
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).add(25);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Drone_Alarm"), gdjs.Level_324Code.GDDrone_9595AlarmObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDrone_95959595AlarmObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(28987988);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Level_324Code.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDDroneObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDDroneObjects1[i].getAverageForce().getLength() != 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDDroneObjects1[k] = gdjs.Level_324Code.GDDroneObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDDroneObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDDroneObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDDroneObjects1[i].getBehavior("Animation").getAnimationName() != "Attack" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDDroneObjects1[k] = gdjs.Level_324Code.GDDroneObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDDroneObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDDroneObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDDroneObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDDroneObjects1[i].getBehavior("Animation").setAnimationName("Fly");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, 80, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDDroneObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDDroneObjects1[i].getBehavior("Animation").getAnimationName() != "Attack" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDDroneObjects1[k] = gdjs.Level_324Code.GDDroneObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDDroneObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDDroneObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDDroneObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDDroneObjects1[i].getBehavior("Animation").setAnimationName("Attack");
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "DroneAttack");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDDroneObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDDroneObjects1[i].getBehavior("Animation").getAnimationName() == "Attack" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDDroneObjects1[k] = gdjs.Level_324Code.GDDroneObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDDroneObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, 80, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "DroneAttack") > 0.5;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDDroneObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDDroneObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDDroneObjects1[i].getBehavior("Animation").setAnimationName("Fly");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDDroneObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDDroneObjects1[i].getBehavior("Animation").getAnimationName() == "Attack" ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDDroneObjects1[k] = gdjs.Level_324Code.GDDroneObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDDroneObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.distanceTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, 80, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Drone Cooldown") > 1;
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Drone Cooldown");
}
{runtimeScene.getGame().getVariables().getFromIndex(3).sub(3);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Drone Cooldown");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getAsNumber() > 100);
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(100);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects1);
{for(var i = 0, len = gdjs.Level_324Code.GDDroneObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDDroneObjects1[i].returnVariable(gdjs.Level_324Code.GDDroneObjects1[i].getVariables().getFromIndex(0)).setNumber(30);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDDroneObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDDroneObjects1[i].getVariableNumber(gdjs.Level_324Code.GDDroneObjects1[i].getVariables().getFromIndex(0)) <= 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDDroneObjects1[k] = gdjs.Level_324Code.GDDroneObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDDroneObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDDroneObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDDroneObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDDroneObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").getCurrentSpeed() > 0 ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Level_324Code.GDOrnithomimusObjects1.length;i<l;++i) {
    if ( gdjs.Level_324Code.GDOrnithomimusObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Level_324Code.GDOrnithomimusObjects1[k] = gdjs.Level_324Code.GDOrnithomimusObjects1[i];
        ++k;
    }
}
gdjs.Level_324Code.GDOrnithomimusObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Crit");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Crit") >= 4;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Ornithomimus Peck") > 1;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDDroneObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDDroneObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDDroneObjects1[i].returnVariable(gdjs.Level_324Code.GDDroneObjects1[i].getVariables().getFromIndex(0)).sub(30);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Ornithomimus Peck");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Drone"), gdjs.Level_324Code.GDDroneObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ornithomimus"), gdjs.Level_324Code.GDOrnithomimusObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDOrnithomimusObjects1Objects, gdjs.Level_324Code.mapOfGDgdjs_9546Level_9595324Code_9546GDDroneObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Ornithomimus Peck") > 1;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Level_324Code.GDDroneObjects1 */
{for(var i = 0, len = gdjs.Level_324Code.GDDroneObjects1.length ;i < len;++i) {
    gdjs.Level_324Code.GDDroneObjects1[i].returnVariable(gdjs.Level_324Code.GDDroneObjects1[i].getVariables().getFromIndex(0)).sub(5);
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Ornithomimus Peck");
}
}

}


};

gdjs.Level_324Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Level_324Code.GDGroundObjects1.length = 0;
gdjs.Level_324Code.GDGroundObjects2.length = 0;
gdjs.Level_324Code.GDGroundObjects3.length = 0;
gdjs.Level_324Code.GDPlatformsObjects1.length = 0;
gdjs.Level_324Code.GDPlatformsObjects2.length = 0;
gdjs.Level_324Code.GDPlatformsObjects3.length = 0;
gdjs.Level_324Code.GDWinObjects1.length = 0;
gdjs.Level_324Code.GDWinObjects2.length = 0;
gdjs.Level_324Code.GDWinObjects3.length = 0;
gdjs.Level_324Code.GDSpikeObjects1.length = 0;
gdjs.Level_324Code.GDSpikeObjects2.length = 0;
gdjs.Level_324Code.GDSpikeObjects3.length = 0;
gdjs.Level_324Code.GDTreesObjects1.length = 0;
gdjs.Level_324Code.GDTreesObjects2.length = 0;
gdjs.Level_324Code.GDTreesObjects3.length = 0;
gdjs.Level_324Code.GDFall_9595DeathObjects1.length = 0;
gdjs.Level_324Code.GDFall_9595DeathObjects2.length = 0;
gdjs.Level_324Code.GDFall_9595DeathObjects3.length = 0;
gdjs.Level_324Code.GDYou_9595Win_9595Objects1.length = 0;
gdjs.Level_324Code.GDYou_9595Win_9595Objects2.length = 0;
gdjs.Level_324Code.GDYou_9595Win_9595Objects3.length = 0;
gdjs.Level_324Code.GDSlicerObjects1.length = 0;
gdjs.Level_324Code.GDSlicerObjects2.length = 0;
gdjs.Level_324Code.GDSlicerObjects3.length = 0;
gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1.length = 0;
gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects2.length = 0;
gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects3.length = 0;
gdjs.Level_324Code.GDSlicer_9595AlarmObjects1.length = 0;
gdjs.Level_324Code.GDSlicer_9595AlarmObjects2.length = 0;
gdjs.Level_324Code.GDSlicer_9595AlarmObjects3.length = 0;
gdjs.Level_324Code.GDHintsObjects1.length = 0;
gdjs.Level_324Code.GDHintsObjects2.length = 0;
gdjs.Level_324Code.GDHintsObjects3.length = 0;
gdjs.Level_324Code.GDOrnithomimusObjects1.length = 0;
gdjs.Level_324Code.GDOrnithomimusObjects2.length = 0;
gdjs.Level_324Code.GDOrnithomimusObjects3.length = 0;
gdjs.Level_324Code.GDjumpboostObjects1.length = 0;
gdjs.Level_324Code.GDjumpboostObjects2.length = 0;
gdjs.Level_324Code.GDjumpboostObjects3.length = 0;
gdjs.Level_324Code.GDDroneObjects1.length = 0;
gdjs.Level_324Code.GDDroneObjects2.length = 0;
gdjs.Level_324Code.GDDroneObjects3.length = 0;
gdjs.Level_324Code.GDDrone_9595AlarmObjects1.length = 0;
gdjs.Level_324Code.GDDrone_9595AlarmObjects2.length = 0;
gdjs.Level_324Code.GDDrone_9595AlarmObjects3.length = 0;

gdjs.Level_324Code.eventsList3(runtimeScene);
gdjs.Level_324Code.GDGroundObjects1.length = 0;
gdjs.Level_324Code.GDGroundObjects2.length = 0;
gdjs.Level_324Code.GDGroundObjects3.length = 0;
gdjs.Level_324Code.GDPlatformsObjects1.length = 0;
gdjs.Level_324Code.GDPlatformsObjects2.length = 0;
gdjs.Level_324Code.GDPlatformsObjects3.length = 0;
gdjs.Level_324Code.GDWinObjects1.length = 0;
gdjs.Level_324Code.GDWinObjects2.length = 0;
gdjs.Level_324Code.GDWinObjects3.length = 0;
gdjs.Level_324Code.GDSpikeObjects1.length = 0;
gdjs.Level_324Code.GDSpikeObjects2.length = 0;
gdjs.Level_324Code.GDSpikeObjects3.length = 0;
gdjs.Level_324Code.GDTreesObjects1.length = 0;
gdjs.Level_324Code.GDTreesObjects2.length = 0;
gdjs.Level_324Code.GDTreesObjects3.length = 0;
gdjs.Level_324Code.GDFall_9595DeathObjects1.length = 0;
gdjs.Level_324Code.GDFall_9595DeathObjects2.length = 0;
gdjs.Level_324Code.GDFall_9595DeathObjects3.length = 0;
gdjs.Level_324Code.GDYou_9595Win_9595Objects1.length = 0;
gdjs.Level_324Code.GDYou_9595Win_9595Objects2.length = 0;
gdjs.Level_324Code.GDYou_9595Win_9595Objects3.length = 0;
gdjs.Level_324Code.GDSlicerObjects1.length = 0;
gdjs.Level_324Code.GDSlicerObjects2.length = 0;
gdjs.Level_324Code.GDSlicerObjects3.length = 0;
gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects1.length = 0;
gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects2.length = 0;
gdjs.Level_324Code.GDOrnithomimus_9595HealthObjects3.length = 0;
gdjs.Level_324Code.GDSlicer_9595AlarmObjects1.length = 0;
gdjs.Level_324Code.GDSlicer_9595AlarmObjects2.length = 0;
gdjs.Level_324Code.GDSlicer_9595AlarmObjects3.length = 0;
gdjs.Level_324Code.GDHintsObjects1.length = 0;
gdjs.Level_324Code.GDHintsObjects2.length = 0;
gdjs.Level_324Code.GDHintsObjects3.length = 0;
gdjs.Level_324Code.GDOrnithomimusObjects1.length = 0;
gdjs.Level_324Code.GDOrnithomimusObjects2.length = 0;
gdjs.Level_324Code.GDOrnithomimusObjects3.length = 0;
gdjs.Level_324Code.GDjumpboostObjects1.length = 0;
gdjs.Level_324Code.GDjumpboostObjects2.length = 0;
gdjs.Level_324Code.GDjumpboostObjects3.length = 0;
gdjs.Level_324Code.GDDroneObjects1.length = 0;
gdjs.Level_324Code.GDDroneObjects2.length = 0;
gdjs.Level_324Code.GDDroneObjects3.length = 0;
gdjs.Level_324Code.GDDrone_9595AlarmObjects1.length = 0;
gdjs.Level_324Code.GDDrone_9595AlarmObjects2.length = 0;
gdjs.Level_324Code.GDDrone_9595AlarmObjects3.length = 0;


return;

}

gdjs['Level_324Code'] = gdjs.Level_324Code;
