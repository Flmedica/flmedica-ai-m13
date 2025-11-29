let memoryState = {
  lastWorkflow: null,
  lastRunAt: null
};

function setLastWorkflow(summary) {
  memoryState.lastWorkflow = summary;
  memoryState.lastRunAt = new Date().toISOString();
}

function getMemoryState() {
  return memoryState;
}

module.exports = { setLastWorkflow, getMemoryState };
