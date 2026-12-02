/** Clinical summary (allergies, problems, medications), staff tasks, quick phrases */
const csEn = {
  title: 'Clinical summary', add: 'Add',
  allergies: {
    title: 'Allergies', add: 'Add allergy', substance: 'Substance / medicine', category: 'Type', reaction: 'Reaction', severity: 'Severity',
    notedOn: 'Noted on', none: 'No allergies recorded', nka: 'No known allergies', nkaConfirm: 'Patient confirmed no known allergies',
    unknown: 'Allergies not recorded yet: ask the patient', banner: 'ALLERGIES', inactive: 'Mark inactive', reactivate: 'Mark active',
    nkaBlocked: 'Remove or inactivate the listed allergies first',
    categoryV: { drug: 'Medicine', food: 'Food', latex: 'Latex', environmental: 'Environmental', other: 'Other' },
    severityV: { mild: 'Mild', moderate: 'Moderate', severe: 'Severe', anaphylaxis: 'Anaphylaxis' },
  },
  problems: {
    title: 'Diagnoses & problems', add: 'Add diagnosis', description: 'Diagnosis', code: 'ICD-10 code', codeHelp: 'Optional. Pick from the list or type a code, e.g. O24.4',
    pick: 'Common diagnoses (ICD-10, WHO)', onset: 'Onset', resolved: 'Resolved', resolve: 'Mark resolved', resolvedOn: 'Resolved on',
    none: 'No diagnoses recorded', thisPregnancy: 'Linked to the current pregnancy', showResolved: 'Show resolved ({{count}})', badCode: 'ICD-10 code format is invalid (e.g. O24.4)',
  },
  meds: {
    title: 'Current medications', add: 'Add medication', name: 'Medication', dose: 'Dose', route: 'Route', frequency: 'Frequency',
    indication: 'Indication', start: 'Started', stop: 'Stop', stoppedOn: 'Stopped on', none: 'No medications recorded', showStopped: 'Show stopped ({{count}})',
    routeV: { oral: 'Oral', iv: 'IV', im: 'IM', sc: 'SC', vaginal: 'Vaginal', topical: 'Topical', inhaled: 'Inhaled', rectal: 'Rectal', other: 'Other' },
  },
  error: 'Entered in error', errorConfirm: 'Mark this entry as entered in error? It will be hidden but kept in the audit record.',
  tasks: {
    title: 'Tasks', nav: 'Tasks', new: 'New task', taskTitle: 'Task', details: 'Details', assignTo: 'Assign to', nobody: 'Unassigned',
    due: 'Due', priority: 'Priority', clinic: 'Clinic', patient: 'Patient', noPatient: 'Not about a patient',
    priorityV: { routine: 'Routine', urgent: 'Urgent' }, statusV: { open: 'Open', done: 'Done', cancelled: 'Cancelled' },
    mine: 'Assigned to me', all: 'All clinic tasks', open: 'Open', done: 'Done', any: 'All',
    complete: 'Mark done', reopen: 'Reopen', cancel: 'Cancel task', overdue: 'Overdue', dueToday: 'Due today',
    none: 'No tasks here.', forPatient: 'Tasks for this patient', createdBy: 'From {{name}}', completedBy: 'Done by {{name}}',
    help: 'Follow-ups for the team: results to chase, patients to call, forms to complete.',
  },
  phrases: {
    title: 'My quick phrases', button: 'Phrases', help: 'Short texts you use often. Tap one in a visit form to insert it. Only you can see your phrases.',
    add: 'Add phrase', field: 'Use in', phrase: 'Text', none: 'No phrases yet. Add some below or save one from a visit form.',
    saveCurrent: 'Save this text as a phrase', saved: 'Saved', empty: 'No phrases for this field yet',
    fieldV: { any: 'Any field', complaint: 'Complaint', assessment: 'Assessment', plan: 'Plan' },
  },
};
export default csEn;
