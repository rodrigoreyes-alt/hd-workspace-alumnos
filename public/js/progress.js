/*
  PROGRESO SINCRONIZADO
  Esta memoria sirve para pintar la interfaz. La fuente oficial siempre es D1;
  recargar o cambiar de computadora vuelve a descargar el estado del alumno.
*/
window.HD = window.HD || {};

window.HD.progress = {
  state: { version: 3, completedActivities: [], activityStates: {}, lastActivity: null },
  diagnosticSummary: null,

  async init() {
    if (window.HD.auth.user?.role !== "student") return;
    const payload = await window.HD.api.request("/api/progress");
    this.state = payload.state;
    this.diagnosticSummary = payload.summary;
  },

  getState() {
    return this.state;
  },

  getActivityState(activityId) {
    return this.state.activityStates[activityId] || {
      currentStep: 0, completedSteps: [], attemptsByStep: {}, answersByStep: {}, optionOrderByStep: {}
    };
  },

  saveActivityState(activityId, activityState) {
    this.state.activityStates[activityId] = activityState;
    this.state.lastActivity = activityId;
  },

  completeActivity(activityId) {
    if (!this.state.completedActivities.includes(activityId)) this.state.completedActivities.push(activityId);
    this.state.lastActivity = activityId;
  },

  isCompleted(activityId) {
    return this.state.completedActivities.includes(activityId);
  },

  applyAnswerResult(activityId, stepId, result) {
    const activityState = this.getActivityState(activityId);
    activityState.attemptsByStep[stepId] = result.attemptCount;
    if (result.correct && !activityState.completedSteps.includes(stepId)) activityState.completedSteps.push(stepId);
    this.saveActivityState(activityId, activityState);
    if (result.activityCompleted) this.completeActivity(activityId);
    if (result.routeCompleted) {
      this.diagnosticSummary ||= {};
      this.diagnosticSummary.routeCompleted = true;
      this.diagnosticSummary.verificationCode = result.verificationCode;
    }
  },

  getSummary(gradeId = window.HD.auth.gradeId()) {
    const routeActivities = window.HD_DATA?.prerequisites?.[gradeId] || [];
    const diagnosticActivities = routeActivities.filter((activity) => !activity.isIntegrator);
    const routeIds = routeActivities.map((activity) => activity.id);
    const diagnosticIds = diagnosticActivities.map((activity) => activity.id);
    const completedRouteItems = this.state.completedActivities.filter((id) => routeIds.includes(id)).length;
    const completed = this.state.completedActivities.filter((id) => diagnosticIds.includes(id)).length;
    return {
      completed,
      total: diagnosticActivities.length,
      percentage: routeActivities.length ? Math.round((completedRouteItems / routeActivities.length) * 100) : 0,
      lastActivity: routeIds.includes(this.state.lastActivity) ? this.state.lastActivity : null,
      diagnostic: this.diagnosticSummary
    };
  }
};
