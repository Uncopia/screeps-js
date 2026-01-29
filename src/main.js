module.exports.loop = function () {
  // cleanup dead creeps
  for (const name in Memory.creeps) {
    if (!Game.creeps[name]) delete Memory.creeps[name];
  }

  if (Game.time % 10 === 0) {
    console.log(`Tick ${Game.time} | Creeps: ${Object.keys(Game.creeps).length}`);
  }
};
