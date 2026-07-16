const roles = [
  { id: 'hrbp', name: 'HR BP' },
  { id: 'manager', name: 'Прямой руководитель' },
  { id: 'cb', name: 'Head of C&B' },
  { id: 'manager2', name: 'Руководитель блока' },
  { id: 'hrd', name: 'HR Директор' },
];

const reasons = [
  'Перевод на другой грейд',
  'Перевод в рамках грейда',
  'Исключительное повышение',
  'Выход из декретного отпуска',
];

const statuses = {
  draft: 'Черновик',
  review: 'На согласовании',
  rejected: 'Отклонено',
  approved: 'Согласовано',
};

const budgetOptions = {
  planned: 'Позиция заложена в бюджете',
  new: 'Новая позиция',
  replacement: 'Замена другого сотрудника',
};

const grades = ['12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22'];
const defaultHighGrade = '18';
const midpointDefaultsVersion = '2026-grades-v3';
const defaultMidpointsByYear = {
  2026: {
    12: 104000,
    13: 131000,
    14: 169000,
    15: 219000,
    16: 280000,
    17: 352000,
    18: 470000,
    19: 600000,
    20: 733000,
    21: 941000,
    22: 1139000,
  },
  2025: {
    // 10% ниже уровней 2026 года, с округлением до ближайшей 1 000.
    12: 94000,
    13: 118000,
    14: 152000,
    15: 197000,
    16: 252000,
    17: 317000,
    18: 423000,
    19: 540000,
    20: 660000,
    21: 847000,
    22: 1025000,
  },
};
const currentMidpointYear = '2026';

const users = [
  { id: 'u-hr-1', name: 'Анна Морозова', role: 'hrbp' },
  { id: 'u-hr-2', name: 'Игорь Белов', role: 'hrbp' },
  { id: 'u-mgr-1', name: 'Мария Орлова', role: 'manager' },
  { id: 'u-mgr-2', name: 'Сергей Павлов', role: 'manager' },
  { id: 'u-mgr-3', name: 'Дмитрий Романов', role: 'manager' },
  { id: 'u-top-1', name: 'Олег Кузнецов', role: 'manager2' },
  { id: 'u-top-2', name: 'Наталья Егорова', role: 'manager2' },
  { id: 'u-cb-1', name: 'Елена Соколова', role: 'cb' },
  { id: 'u-hrd-1', name: 'Краснов Андрей', role: 'hrd' },
];

const defaultOrgStructure = [
  { block: 'Блок финансов', manager2Id: 'u-top-1', managerId: 'u-mgr-1', hrbpId: 'u-hr-1' },
  { block: 'Блок финансов', manager2Id: 'u-top-1', managerId: 'u-mgr-2', hrbpId: 'u-hr-1' },
  { block: 'Блок закупок', manager2Id: 'u-top-2', managerId: 'u-mgr-3', hrbpId: 'u-hr-2' },
];

let orgStructure = [];

const positions = [
  { id: 'p-1', title: 'Специалист по закупкам', grade: '14' },
  { id: 'p-2', title: 'Ведущий специалист', grade: '15' },
  { id: 'p-3', title: 'Руководитель группы', grade: '16' },
  { id: 'p-4', title: 'Начальник отдела', grade: '18' },
  { id: 'p-5', title: 'Директор функции', grade: '20' },
];

const legacyGradeMap = {
  A: '12',
  B: '13',
  C: '14',
  D: '15',
  E: '16',
  F: '17',
  G: '18',
  H: '20',
};

const defaultEmployees = [
  { id: 'e-1', name: 'Петров Алексей', positionId: 'p-1', salary: 100000, bonus: 15, lastRaiseDate: '2024-02-01', lastRaisePercent: 8, managerId: 'u-mgr-1', manager2Id: 'u-top-1' },
  { id: 'e-2', name: 'Смирнова Дарья', positionId: 'p-2', salary: 148000, bonus: 20, lastRaiseDate: '2025-01-15', lastRaisePercent: 6, managerId: 'u-mgr-1', manager2Id: 'u-top-1' },
  { id: 'e-3', name: 'Ким Андрей', positionId: 'p-3', salary: 205000, bonus: 25, lastRaiseDate: '2024-09-10', lastRaisePercent: 10, managerId: 'u-mgr-2', manager2Id: 'u-top-1' },
  { id: 'e-4', name: 'Иванова Марина', positionId: 'p-1', salary: 92000, bonus: 10, lastRaiseDate: '2025-03-01', lastRaisePercent: 7, managerId: 'u-mgr-1', manager2Id: 'u-top-1' },
  { id: 'e-5', name: 'Васильев Никита', positionId: 'p-2', salary: 132000, bonus: 15, lastRaiseDate: '2024-11-01', lastRaisePercent: 5, managerId: 'u-mgr-2', manager2Id: 'u-top-1' },
  { id: 'e-6', name: 'Орлова Екатерина', positionId: 'p-3', salary: 218000, bonus: 25, lastRaiseDate: '2025-06-01', lastRaisePercent: 9, managerId: 'u-mgr-1', manager2Id: 'u-top-1' },
  { id: 'e-7', name: 'Громов Павел', positionId: 'p-4', salary: 315000, bonus: 30, lastRaiseDate: '2024-08-01', lastRaisePercent: 12, managerId: 'u-mgr-2', manager2Id: 'u-top-1' },
  { id: 'e-8', name: 'Лебедева Ольга', positionId: 'p-2', salary: 155000, bonus: 20, lastRaiseDate: '2025-02-01', lastRaisePercent: 6, managerId: 'u-mgr-1', manager2Id: 'u-top-1' },
  { id: 'e-9', name: 'Мельников Артём', positionId: 'p-1', salary: 108000, bonus: 15, lastRaiseDate: '2024-12-01', lastRaisePercent: 4, managerId: 'u-mgr-2', manager2Id: 'u-top-1' },
  { id: 'e-10', name: 'Сафонова Полина', positionId: 'p-3', salary: 236000, bonus: 25, lastRaiseDate: '2025-04-01', lastRaisePercent: 8, managerId: 'u-mgr-3', manager2Id: 'u-top-2' },
  { id: 'e-11', name: 'Зайцев Денис', positionId: 'p-5', salary: 520000, bonus: 40, lastRaiseDate: '2024-10-01', lastRaisePercent: 10, managerId: 'u-mgr-3', manager2Id: 'u-top-2' },
  { id: 'e-12', name: 'Назарова Виктория', positionId: 'p-2', salary: 141000, bonus: 15, lastRaiseDate: '2025-05-01', lastRaisePercent: 5, managerId: 'u-mgr-3', manager2Id: 'u-top-2' },
  { id: 'e-13', name: 'Мария Орлова', positionId: 'p-4', salary: 340000, bonus: 30, lastRaiseDate: '2025-02-01', lastRaisePercent: 7, managerId: 'u-top-1', manager2Id: 'u-top-1', userId: 'u-mgr-1' },
  { id: 'e-14', name: 'Сергей Павлов', positionId: 'p-4', salary: 335000, bonus: 30, lastRaiseDate: '2024-12-01', lastRaisePercent: 6, managerId: 'u-top-1', manager2Id: 'u-top-1', userId: 'u-mgr-2' },
  { id: 'e-15', name: 'Дмитрий Романов', positionId: 'p-4', salary: 330000, bonus: 30, lastRaiseDate: '2025-01-01', lastRaisePercent: 6, managerId: 'u-top-2', manager2Id: 'u-top-2', userId: 'u-mgr-3' },
];

let employees = [];

const selectors = {
  role: document.querySelector('#roleSelect'),
  user: document.querySelector('#userSelect'),
  tabs: document.querySelectorAll('.tab'),
  panels: document.querySelectorAll('.tab-panel'),
  requestRows: document.querySelector('#requestRows'),
  draftRows: document.querySelector('#draftRows'),
  statusFilter: document.querySelector('#statusFilter'),
  reasonFilter: document.querySelector('#reasonFilter'),
  dateFilter: document.querySelector('#dateFilter'),
  employeeFilter: document.querySelector('#employeeFilter'),
  employeeInput: document.querySelector('#employeeInput'),
  reasonInput: document.querySelector('#reasonInput'),
  newPositionInput: document.querySelector('#newPositionInput'),
  newSalaryInput: document.querySelector('#newSalaryInput'),
  newBonusInput: document.querySelector('#newBonusInput'),
  changeDateInput: document.querySelector('#changeDateInput'),
  budgetTypeInput: document.querySelector('#budgetTypeInput'),
  budgetPeriod: document.querySelector('#budgetPeriod'),
  replacementFields: document.querySelector('#replacementFields'),
  replacementNameInput: document.querySelector('#replacementNameInput'),
  replacementSalaryInput: document.querySelector('#replacementSalaryInput'),
  replacementBonusInput: document.querySelector('#replacementBonusInput'),
  currentEmployeeName: document.querySelector('#currentEmployeeName'),
  currentPositionInput: document.querySelector('#currentPositionInput'),
  currentGradeInput: document.querySelector('#currentGradeInput'),
  currentSalaryInput: document.querySelector('#currentSalaryInput'),
  currentBonusInput: document.querySelector('#currentBonusInput'),
  currentTotalCashInput: document.querySelector('#currentTotalCashInput'),
  currentCompaInput: document.querySelector('#currentCompaInput'),
  newGradeInput: document.querySelector('#newGradeInput'),
  newCompaInput: document.querySelector('#newCompaInput'),
  newTotalCashInput: document.querySelector('#newTotalCashInput'),
  salaryRaiseText: document.querySelector('#salaryRaiseText'),
  totalCashRaiseText: document.querySelector('#totalCashRaiseText'),
  hrbpLaunchCommentInput: document.querySelector('#hrbpLaunchCommentInput'),
  largeRaiseCommentBlock: document.querySelector('#largeRaiseCommentBlock'),
  largeRaiseCommentInput: document.querySelector('#largeRaiseCommentInput'),
  outOfPolicyLabel: document.querySelector('#outOfPolicyLabel'),
  absoluteMonthlyImpact: document.querySelector('#absoluteMonthlyImpact'),
  absolutePeriodImpact: document.querySelector('#absolutePeriodImpact'),
  absoluteTotalImpact: document.querySelector('#absoluteTotalImpact'),
  budgetMonthlyImpact: document.querySelector('#budgetMonthlyImpact'),
  budgetPeriodImpact: document.querySelector('#budgetPeriodImpact'),
  budgetTotalImpact: document.querySelector('#budgetTotalImpact'),
  approvalPreviewRows: document.querySelector('#approvalPreviewRows'),
  form: document.querySelector('#requestForm'),
  saveDraftBtn: document.querySelector('#saveDraftBtn'),
  highGradeInput: document.querySelector('#highGradeInput'),
  largeRaiseThresholdInput: document.querySelector('#largeRaiseThresholdInput'),
  firstDayOnlyInput: document.querySelector('#firstDayOnlyInput'),
  exportStructureBtn: document.querySelector('#exportStructureBtn'),
  exportCsvBtn: document.querySelector('#exportCsvBtn'),
  midpointYearInput: document.querySelector('#midpointYearInput'),
  orgStructureRows: document.querySelector('#orgStructureRows'),
  midpointRows: document.querySelector('#midpointRows'),
  midpointChart: document.querySelector('#midpointChart'),
  drawer: document.querySelector('#detailDrawer'),
  closeDrawerBtn: document.querySelector('#closeDrawerBtn'),
  detailTitle: document.querySelector('#detailTitle'),
  detailBody: document.querySelector('#detailBody'),
  metricInReview: document.querySelector('#metricInReview'),
  metricApproved: document.querySelector('#metricApproved'),
  metricOverspend: document.querySelector('#metricOverspend'),
  brandThemeToggle: document.querySelector('#brandThemeToggle'),
};

const storageKey = 'el5-salary-review-state';
const themeStorageKey = 'el5-salary-review-theme';
let state;
let selectedManagerId = '';
let selectedManager2Id = '';
let editingDraftId = '';

function applyTheme(theme) {
  const nextTheme = ['classic', 'agr', 't1'].includes(theme) ? theme : 'classic';
  document.body.classList.toggle('theme-agr', nextTheme === 'agr');
  document.body.classList.toggle('theme-t1', nextTheme === 't1');
  const nextThemeLabel = { classic: 'AGR', agr: 'T1', t1: 'EL5' }[nextTheme];
  selectors.brandThemeToggle?.setAttribute('aria-label', `Переключить на дизайн ${nextThemeLabel}`);
  localStorage.setItem(themeStorageKey, nextTheme);
}

function currentTheme() {
  if (document.body.classList.contains('theme-t1')) return 't1';
  return document.body.classList.contains('theme-agr') ? 'agr' : 'classic';
}

async function loadOrgData() {
  try {
    const response = await fetch('./org-structure.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    employees = Array.isArray(data.employees) && data.employees.length ? data.employees : defaultEmployees;
    orgStructure = Array.isArray(data.orgStructure) && data.orgStructure.length ? data.orgStructure : defaultOrgStructure;
  } catch (error) {
    console.error('Не удалось загрузить org-structure.json', error);
    employees = defaultEmployees;
    orgStructure = defaultOrgStructure;
  }
}

function loadState() {
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    const parsed = JSON.parse(stored);
    parsed.highGrade = normalizeGrade(parsed.highGrade || defaultHighGrade);
    parsed.firstDayOnly = parsed.firstDayOnly ?? true;
    parsed.largeRaiseThreshold = Number(parsed.largeRaiseThreshold ?? 30);
    parsed.midpointYear = parsed.midpointYear || currentMidpointYear;
    parsed.midpointsByYear = {
      ...defaultMidpointsByYear,
      ...(parsed.midpointsByYear || {}),
    };
    if (parsed.midpointDefaultsVersion !== midpointDefaultsVersion) {
      Object.entries(defaultMidpointsByYear).forEach(([year, midpoints]) => {
        parsed.midpointsByYear[year] = { ...midpoints };
      });
      parsed.midpointDefaultsVersion = midpointDefaultsVersion;
    }
    parsed.requests = (parsed.requests || [])
      .filter((request) => !isStarterRequest(request))
      .map((request) => {
        const normalized = {
          ...request,
          currentGrade: normalizeGrade(request.currentGrade),
          newGrade: normalizeGrade(request.newGrade),
          stages: (request.stages || []).filter((stage) => stage.role !== 'hrbp'),
        };
        return {
          ...normalized,
          calculations: calculateRequest(normalized),
        };
      });
    return parsed;
  }
  return {
    currentRole: 'hrbp',
    currentUserId: 'u-hr-1',
    highGrade: defaultHighGrade,
    firstDayOnly: true,
    largeRaiseThreshold: 30,
    midpointYear: currentMidpointYear,
    midpointDefaultsVersion,
    midpointsByYear: defaultMidpointsByYear,
    requests: [],
  };
}

function isStarterRequest(request) {
  return [
    ['2026-05-14', 'e-1', reasons[0], 'p-2', 'review'],
    ['2026-05-12', 'e-3', reasons[2], 'p-4', 'review'],
    ['2026-05-08', 'e-2', reasons[1], 'p-2', 'approved'],
  ].some(
    ([createdAt, employeeId, reason, newPositionId, status]) =>
      request.createdAt === createdAt &&
      request.employeeId === employeeId &&
      request.reason === reason &&
      request.newPositionId === newPositionId &&
      request.status === status
  );
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function byId(list, id) {
  return list.find((item) => item.id === id);
}

function employeePosition(employee) {
  return byId(positions, employee.positionId);
}

function gradeRank(grade) {
  return grades.indexOf(normalizeGrade(grade));
}

function normalizeGrade(grade) {
  const value = String(grade || '');
  return legacyGradeMap[value] || (grades.includes(value) ? value : defaultHighGrade);
}

function gradeMidpoint(grade) {
  const year = state?.midpointYear || currentMidpointYear;
  return state?.midpointsByYear?.[year]?.[normalizeGrade(grade)] || defaultMidpointsByYear[currentMidpointYear][normalizeGrade(grade)] || defaultMidpointsByYear[currentMidpointYear][defaultHighGrade];
}

function isHighGrade(currentGrade, newGrade) {
  const threshold = state?.highGrade || defaultHighGrade;
  return gradeRank(currentGrade) >= gradeRank(threshold) || gradeRank(newGrade) >= gradeRank(threshold);
}

function formatMoney(value) {
  return formatNumber(value);
}

function formatNumber(value) {
  return new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(Number(value || 0));
}

function formatSignedNumber(value) {
  const numeric = Number(value || 0);
  if (numeric > 0) return `+${formatNumber(numeric)}`;
  if (numeric < 0) return `-${formatNumber(Math.abs(numeric))}`;
  return '0';
}

function parseNumber(value) {
  if (typeof value === 'number') return value;
  return Number(String(value || '').replace(/\s/g, '').replace(',', '.')) || 0;
}

function formatPercent(value) {
  return `${Number(value || 0).toFixed(1).replace('.', ',')}%`;
}

function formatRuDate(value) {
  if (!value) return '-';
  const [year, month, day] = value.split('-');
  return `${day}.${month}.${year}`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function todayDate() {
  return new Date().toISOString().slice(0, 10);
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function nearestFirstDay() {
  const now = new Date();
  const currentFirst = new Date(now.getFullYear(), now.getMonth(), 1);
  const nextFirst = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return now.getDate() === 1 || now - currentFirst <= nextFirst - now ? toDateInputValue(currentFirst) : toDateInputValue(nextFirst);
}

function normalizeFirstDay(value) {
  if (!value) return nearestFirstDay();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(`${value}T00:00:00`);
  let firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
  if (firstDay < today) firstDay = new Date(today.getFullYear(), today.getMonth() + 1, 1);
  return toDateInputValue(firstDay);
}

function monthsUntilYearEnd(value) {
  if (!value) return 0;
  const date = new Date(`${value}T00:00:00`);
  return 12 - date.getMonth();
}

function currentUser() {
  return byId(users, state.currentUserId);
}

function canViewSettings() {
  return ['hrbp', 'cb', 'hrd'].includes(state.currentRole);
}

function canEditSettings() {
  return state.currentRole === 'cb';
}

function surnameOf(name) {
  return String(name || '').trim().split(/\s+/)[0] || '';
}

function hrbpIdForEmployee(employee) {
  if (!employee) return '';
  return (
    orgStructure.find((item) => item.managerId === employee.managerId)?.hrbpId ||
    orgStructure.find((item) => item.manager2Id === employee.manager2Id)?.hrbpId ||
    ''
  );
}

function employeesForCreateForm() {
  const list = state.currentRole === 'hrbp' ? employees.filter((employee) => hrbpIdForEmployee(employee) === state.currentUserId) : employees;
  return [...list].sort((a, b) => surnameOf(a.name).localeCompare(surnameOf(b.name), 'ru'));
}

function renderEmployeeOptions() {
  const available = employeesForCreateForm();
  selectors.employeeInput.innerHTML = available.map((employee) => `<option value="${employee.id}">${employee.name}</option>`).join('');
  if (!available.length) {
    selectors.employeeInput.value = '';
    return;
  }
  if (!available.some((employee) => employee.id === selectors.employeeInput.value)) {
    selectors.employeeInput.value = available[0].id;
  }
}

function isManagerEmployee(employee) {
  return Boolean(employee?.userId && byId(users, employee.userId)?.role === 'manager');
}

function buildStages(employee, newPosition, creatorId) {
  const currentGrade = normalizeGrade(employee.currentGrade || employeePosition(employee).grade);
  if (isManagerEmployee(employee)) {
    const blockHeadId = employee.manager2Id || employee.managerId;
    return [
      { role: 'manager2', label: 'N+2', userId: blockHeadId, status: 'pending', comment: '' },
      { role: 'cb', label: 'C&B', userId: 'u-cb-1', status: 'pending', comment: '' },
      { role: 'hrd', label: 'HRD', userId: 'u-hrd-1', status: 'pending', comment: '' },
    ];
  }
  const list = [{ role: 'manager', label: 'N+1', userId: employee.selectedManagerId || employee.managerId, status: 'pending', comment: '' }];
  if (isHighGrade(currentGrade, newPosition.grade)) {
    list.push({ role: 'manager2', label: 'N+2', userId: employee.selectedManager2Id || employee.manager2Id, status: 'pending', comment: '' });
  }
  list.push({ role: 'cb', label: 'C&B', userId: 'u-cb-1', status: 'pending', comment: '' });
  if (isHighGrade(currentGrade, newPosition.grade)) {
    list.push({ role: 'hrd', label: 'HRD', userId: 'u-hrd-1', status: 'pending', comment: '' });
  }
  return list;
}

function calculateRequest(input) {
  const employee = byId(employees, input.employeeId);
  const oldPosition = byId(positions, input.currentPositionId) || employeePosition(employee);
  const newPosition = byId(positions, input.newPositionId);
  const currentGrade = normalizeGrade(input.currentGrade || oldPosition.grade);
  const newGrade = normalizeGrade(input.newGrade || newPosition.grade);
  const currentSalary = parseNumber(input.currentSalary || employee.salary);
  const currentBonus = parseNumber(input.currentBonus ?? employee.bonus);
  const currentTotalCashInput = parseNumber(input.currentTotalCash || 0);
  const newSalary = parseNumber(input.newSalary || 0);
  const newBonus = Number(input.newBonus || 0);
  const replacementName = String(input.replacementName || '').trim();
  const replacementSalary = parseNumber(input.replacementSalary || 0);
  const replacementBonus = Number(input.replacementBonus || 0);
  const currentCompa = parseNumber(input.currentCompa || 0) || (currentSalary / gradeMidpoint(currentGrade)) * 100;
  const newCompa = (newSalary / gradeMidpoint(newGrade)) * 100;
  const calculatedCurrentTotalCash = currentSalary * 12 * (1 + currentBonus / 100);
  const currentTotalCash = currentTotalCashInput || calculatedCurrentTotalCash;
  const newTotalCash = newSalary * 12 * (1 + newBonus / 100);
  const raisePercent = ((newSalary - currentSalary) / currentSalary) * 100;
  const totalCashRaisePercent = ((newTotalCash - currentTotalCash) / currentTotalCash) * 100;
  const isLargeRaise = raisePercent > Number(state?.largeRaiseThreshold ?? 30);
  const periodMonths = monthsUntilYearEnd(input.changeDate);
  const monthlyRaise = newSalary - currentSalary;
  const periodRaise = monthlyRaise * periodMonths;
  const monthlyCashRaise = newSalary * (1 + newBonus / 100) - currentSalary * (1 + currentBonus / 100);
  const periodCashRaise = monthlyCashRaise * periodMonths;
  const monthlyRoleCost = newSalary * (1 + newBonus / 100);
  const periodRoleCost = monthlyRoleCost * periodMonths;
  const replacementMonthlyPackage = replacementSalary * (1 + replacementBonus / 100);
  const replacementPeriodPackage = replacementMonthlyPackage * periodMonths;
  const monthlyMidpointDeviation = newSalary - gradeMidpoint(newGrade);
  const periodMidpointDeviation = monthlyMidpointDeviation * periodMonths;
  const periodMidpointDeviationWithBonus = monthlyMidpointDeviation * (1 + newBonus / 100) * periodMonths;
  const replacementMonthlyDelta = monthlyRoleCost - replacementMonthlyPackage;
  const replacementPeriodDelta = replacementMonthlyDelta * periodMonths;
  let budgetImpact = 0;
  let budgetText = '';
  let budgetCategory = '';

  if (input.budgetType === 'new') {
    budgetImpact = periodRoleCost;
    budgetCategory = 'Вне бюджета';
    budgetText = `${budgetCategory}: ${formatNumber(periodRoleCost)}`;
  } else if (input.budgetType === 'replacement') {
    budgetImpact = replacementPeriodDelta;
    budgetCategory = 'Замена';
    budgetText = `${budgetCategory}${replacementName ? ` (${replacementName})` : ''}: ${formatNumber(replacementPeriodDelta)}`;
  } else {
    budgetImpact = periodMidpointDeviationWithBonus;
    budgetCategory = 'В бюджете';
    budgetText = `${budgetCategory}: ${formatNumber(periodMidpointDeviationWithBonus)}`;
  }

  return {
    currentCompa,
    newCompa,
    currentTotalCash,
    newTotalCash,
    raisePercent,
    totalCashRaisePercent,
    isLargeRaise,
    budgetImpact,
    budgetCategory,
    budgetText,
    newGrade,
    periodMonths,
    monthlyRaise,
    periodRaise,
    monthlyCashRaise,
    periodCashRaise,
    monthlyRoleCost,
    periodRoleCost,
    replacementMonthlyPackage,
    replacementPeriodPackage,
    replacementMonthlyDelta,
    replacementPeriodDelta,
    monthlyMidpointDeviation,
    periodMidpointDeviation,
    periodMidpointDeviationWithBonus,
  };
}

function buildRequest(input) {
  const employee = byId(employees, input.employeeId);
  const newPosition = byId(positions, input.newPositionId);
  const stages =
    input.stages ||
    buildStages(
      {
        ...employee,
        currentGrade: input.currentGrade,
        selectedManagerId: input.managerId,
        selectedManager2Id: input.manager2Id,
      },
      { ...newPosition, grade: input.newGrade || newPosition.grade },
      input.creatorId
    );
  const status = input.status || 'draft';
  if (status === 'approved') {
    stages.forEach((stage) => {
      stage.status = 'approved';
    });
  }
  return {
    replacementSalary: 0,
    replacementBonus: 0,
    replacementName: '',
    previousRaiseDate: employee.lastRaiseDate || '',
    previousRaisePercent: employee.lastRaisePercent || 0,
    ...input,
    stages,
    status,
    calculations: calculateRequest(input),
  };
}

function visibleRequests() {
  const user = currentUser();
  return state.requests.filter((request) => {
    if (user.role === 'cb') return true;
    if (user.role === 'hrbp') return request.creatorId === user.id;
    return request.stages.some((stage) => stage.userId === user.id);
  });
}

function activeStage(request) {
  if (request.status !== 'review') return null;
  return request.stages.find((stage) => stage.status === 'pending');
}

function canAct(request) {
  const stage = activeStage(request);
  return Boolean(stage && stage.userId === state.currentUserId);
}

function cbPendingStage(request) {
  const stage = activeStage(request);
  return stage?.role === 'cb' && stage.userId === state.currentUserId ? stage : null;
}

function decisionStage(request) {
  const stage = activeStage(request);
  if (stage && stage.userId === state.currentUserId) return stage;
  const user = currentUser();
  if (user?.role === 'cb') return cbPendingStage(request) || null;
  return null;
}

function canCbDecide(request) {
  return Boolean(currentUser()?.role === 'cb' && cbPendingStage(request));
}

function hasHrdAfterStage(request, stage) {
  const stageIndex = request.stages.indexOf(stage);
  return stageIndex >= 0 && request.stages.slice(stageIndex + 1).some((item) => item.role === 'hrd' && item.status === 'pending');
}

function stageMarkup(request) {
  return `<div class="stage-list">${request.stages
    .map((stage) => {
      const className = stage.status === 'approved' ? 'done' : stage.status === 'rejected' ? 'rejected' : stage.status === 'sent' ? 'sent' : stage.status === 'skipped' ? 'skipped' : activeStage(request) === stage ? 'active' : '';
      const mark = stage.status === 'approved' ? '✓' : stage.status === 'rejected' ? '×' : stage.status === 'sent' ? '→' : stage.status === 'skipped' ? '–' : activeStage(request) === stage ? '…' : '•';
      return `<span class="stage-pill ${className}">${stage.label} ${mark}</span>`;
    })
    .join('')}</div>`;
}

function statusClass(status) {
  return status === 'review' ? 'review' : status === 'approved' ? 'approved' : status === 'rejected' ? 'rejected' : status === 'skipped' ? 'draft' : 'draft';
}

function stageStatusText(stage) {
  if (stage.status === 'approved') return 'Согласовано';
  if (stage.status === 'rejected') return 'Отклонено';
  if (stage.status === 'sent') return 'Отправлено';
  if (stage.status === 'skipped') return 'Не требуется';
  return 'Ожидает';
}

function filteredRequests() {
  const date = selectors.dateFilter.value;
  const employeeQuery = selectors.employeeFilter.value.trim().toLowerCase();
  const status = selectors.statusFilter.value;
  const reason = selectors.reasonFilter.value;

  return visibleRequests()
    .filter((request) => request.status !== 'draft')
    .filter((request) => !date || request.createdAt === date)
    .filter((request) => byId(employees, request.employeeId).name.toLowerCase().includes(employeeQuery))
    .filter((request) => !status || request.status === status)
    .filter((request) => !reason || request.reason === reason)
    .sort((a, b) => {
      const statusOrder = { review: 0, approved: 1, draft: 2, rejected: 3 };
      return statusOrder[a.status] - statusOrder[b.status] || b.createdAt.localeCompare(a.createdAt);
    });
}

function filteredDrafts() {
  return visibleRequests()
    .filter((request) => request.status === 'draft')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function renderRequests() {
  const rows = filteredRequests();
  selectors.requestRows.innerHTML = rows
    .map((request) => {
      const employee = byId(employees, request.employeeId);
      const position = byId(positions, request.newPositionId);
      const budgetImpact = Number(request.calculations.budgetImpact || 0);
      const budgetClass = budgetImpact > 0 ? 'overspend' : budgetImpact < 0 ? 'positive' : 'zero';
      return `<tr data-id="${request.id}">
        <td>${request.createdAt}</td>
        <td><strong>${employee.name}</strong><br><small class="muted">${employeePosition(employee).title}</small></td>
        <td>${request.reason}</td>
        <td>${position.title}</td>
        <td><strong>${formatPercent(request.calculations.raisePercent)}</strong></td>
        <td><span class="budget-pill ${budgetClass}">${formatSignedNumber(budgetImpact)}</span></td>
        <td>${stageMarkup(request)}</td>
        <td><span class="status ${statusClass(request.status)}">${statuses[request.status]}</span></td>
        <td>${['approved', 'rejected'].includes(request.status) ? `<button class="pdf-export-btn" type="button" data-id="${request.id}" aria-label="Выгрузить заявку в PDF">PDF</button>` : ''}</td>
      </tr>`;
    })
    .join('');

  if (!rows.length) {
    selectors.requestRows.innerHTML = '<tr><td colspan="9" class="muted">Нет заявок по выбранным условиям</td></tr>';
  }

  document.querySelectorAll('#requestRows tr[data-id]').forEach((row) => {
    row.addEventListener('click', (event) => {
      if (event.target.closest('button')) return;
      openDetails(row.dataset.id);
    });
  });

  document.querySelectorAll('.pdf-export-btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      exportRequestPdf(button.dataset.id);
    });
  });

  renderMetrics();
}

function renderDrafts() {
  const drafts = filteredDrafts();
  selectors.draftRows.innerHTML = drafts
    .map((request) => {
      const employee = byId(employees, request.employeeId);
      const position = byId(positions, request.newPositionId);
      const budgetImpact = Number(request.calculations.budgetImpact || 0);
      const budgetClass = budgetImpact > 0 ? 'overspend' : budgetImpact < 0 ? 'positive' : 'zero';
      return `<tr data-id="${request.id}">
        <td>${request.createdAt}</td>
        <td><strong>${employee.name}</strong><br><small class="muted">${employeePosition(employee).title}</small></td>
        <td>${request.reason}</td>
        <td>${position.title}</td>
        <td><strong>${formatPercent(request.calculations.raisePercent)}</strong></td>
        <td><span class="budget-pill ${budgetClass}">${formatSignedNumber(budgetImpact)}</span></td>
        <td><span class="status draft">${statuses.draft}</span></td>
      </tr>`;
    })
    .join('');

  if (!drafts.length) {
    selectors.draftRows.innerHTML = '<tr><td colspan="7" class="muted">Нет черновиков</td></tr>';
  }

  document.querySelectorAll('#draftRows tr[data-id]').forEach((row) => {
    row.addEventListener('click', () => openDraftInForm(row.dataset.id));
  });
}

function openDraftInForm(id) {
  const request = state.requests.find((item) => item.id === id && item.status === 'draft');
  if (!request) return;
  editingDraftId = id;
  switchTab('create');
  selectors.employeeInput.value = request.employeeId;
  selectors.reasonInput.value = request.reason;
  selectors.currentPositionInput.value = request.currentPositionId;
  selectors.currentGradeInput.value = request.currentGrade;
  selectors.currentSalaryInput.value = formatNumber(request.currentSalary);
  selectors.currentBonusInput.value = Number(request.currentBonus || 0);
  selectors.newPositionInput.value = request.newPositionId;
  selectors.newGradeInput.value = request.newGrade;
  selectors.newSalaryInput.value = formatNumber(request.newSalary);
  selectors.newBonusInput.value = Number(request.newBonus || 0);
  selectors.hrbpLaunchCommentInput.value = request.launchComment || '';
  selectors.largeRaiseCommentInput.value = request.outOfPolicyComment || '';
  selectors.changeDateInput.value = request.changeDate || '';
  selectors.budgetTypeInput.value = request.budgetType || 'planned';
  selectors.replacementNameInput.value = request.replacementName || '';
  selectors.replacementSalaryInput.value = request.replacementSalary ? formatNumber(request.replacementSalary) : '';
  selectors.replacementBonusInput.value = Number(request.replacementBonus || 0);
  selectedManagerId = request.managerId || byId(employees, request.employeeId)?.managerId || '';
  selectedManager2Id = request.manager2Id || byId(employees, request.employeeId)?.manager2Id || '';
  syncReasonLocks();
  renderFormCalculations();
}

function renderMetrics() {
  const requests = visibleRequests();
  const nonDrafts = requests.filter((request) => request.status !== 'draft');
  selectors.metricInReview.textContent = nonDrafts.filter((request) => request.status === 'review').length;
  selectors.metricApproved.textContent = nonDrafts.filter((request) => request.status === 'approved').length;
  selectors.metricOverspend.textContent = nonDrafts.filter((request) => request.status === 'rejected').length;
}

function renderOrgStructure() {
  if (!selectors.orgStructureRows) return;
  selectors.orgStructureRows.innerHTML = orgStructure
    .map((row) => {
      const manager2 = byId(users, row.manager2Id)?.name || '-';
      const manager = byId(users, row.managerId)?.name || '-';
      const hrbp = byId(users, row.hrbpId)?.name || '-';
      return `<tr>
        <td>${row.block || '-'}</td>
        <td>${manager2}</td>
        <td>${manager}</td>
        <td>${hrbp}</td>
      </tr>`;
    })
    .join('');
}

function renderMidpoints() {
  const midpoints = state.midpointsByYear[state.midpointYear];
  const orderedGrades = [...grades].reverse();
  const isEditable = canEditSettings();
  selectors.midpointRows.innerHTML = orderedGrades
    .map((grade) => {
      const midpoint = midpoints[grade];
      return `<tr>
        <td><strong>${grade}</strong></td>
        <td>${formatNumber(midpoint * 0.85)}</td>
        <td><input class="midpoint-input" data-grade="${grade}" value="${formatNumber(midpoint)}" inputmode="numeric" ${isEditable ? '' : 'disabled'}></td>
        <td>${formatNumber(midpoint * 1.15)}</td>
      </tr>`;
    })
    .join('');
  renderMidpointChart();

  document.querySelectorAll('.midpoint-input').forEach((input) => {
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        input.blur();
      }
    });
    input.addEventListener('blur', () => {
      if (!canEditSettings()) return;
      const value = parseNumber(input.value);
      if (!value) {
        input.value = formatNumber(state.midpointsByYear[state.midpointYear][input.dataset.grade]);
        return;
      }
      state.midpointsByYear[state.midpointYear][input.dataset.grade] = value;
      state.requests = state.requests.map((request) => ({
        ...request,
        calculations: calculateRequest(request),
      }));
      saveState();
      renderRequests();
      renderFormCalculations();
      renderMidpoints();
    });
  });
  document.querySelectorAll('#midpointRows tr').forEach((row) => {
    const input = row.querySelector('.midpoint-input');
    const grade = input?.dataset.grade;
    if (!grade) return;
    row.dataset.grade = grade;
    row.addEventListener('mouseenter', () => highlightGrade(grade, true));
    row.addEventListener('mouseleave', () => highlightGrade(grade, false));
  });
}

function renderMidpointChart() {
  const midpoints = state.midpointsByYear[state.midpointYear];
  const minRangeValue = Math.min(...grades.map((grade) => midpoints[grade] * 0.85));
  const maxRangeValue = Math.max(...grades.map((grade) => midpoints[grade] * 1.15));
  const rangeValue = maxRangeValue - minRangeValue || 1;

  selectors.midpointChart.innerHTML = grades
    .map((grade) => {
      const chartHeight = 360;
      const midpoint = midpoints[grade];
      const min = midpoint * 0.85;
      const max = midpoint * 1.15;
      const bottomOffset = ((min - minRangeValue) / rangeValue) * chartHeight;
      const lowerHeight = ((midpoint - min) / rangeValue) * chartHeight;
      const upperHeight = ((max - midpoint) / rangeValue) * chartHeight;
      return `<div class="chart-bar" data-grade="${grade}">
        <div class="chart-column-wrap">
          <div class="chart-tooltip">MIN ${formatNumber(min)}<br>MAX ${formatNumber(max)}</div>
          <div class="range-stack" style="--range-bottom:${bottomOffset}px; --range-lower:${lowerHeight}px; --range-upper:${upperHeight}px">
            <div class="range-segment range-upper"></div>
            <div class="midpoint-marker"><span>${formatNumber(midpoint)}</span></div>
            <div class="range-segment range-lower"></div>
          </div>
        </div>
        <div class="chart-label">${grade}</div>
      </div>`;
    })
    .join('');

  document.querySelectorAll('.chart-bar[data-grade]').forEach((bar) => {
    const grade = bar.dataset.grade;
    bar.addEventListener('mouseenter', () => highlightGrade(grade, true));
    bar.addEventListener('mouseleave', () => highlightGrade(grade, false));
  });
}

function highlightGrade(grade, isActive) {
  document.querySelectorAll(`[data-grade="${grade}"]`).forEach((element) => {
    element.classList.toggle('is-linked-hover', isActive);
  });
}

function renderDetails(request) {
  const employee = byId(employees, request.employeeId);
  const oldPosition = byId(positions, request.currentPositionId) || employeePosition(employee);
  const newPosition = byId(positions, request.newPositionId);
  const currentSalary = Number(request.currentSalary || employee.salary);
  const currentBonus = Number(request.currentBonus ?? employee.bonus);
  const currentGrade = normalizeGrade(request.currentGrade || oldPosition.grade);
  const newGrade = normalizeGrade(request.newGrade || newPosition.grade);
  const calculation = request.calculations || calculateRequest(request);
  const user = currentUser();
  const detailValue = (value, extraClass = '') => `<div class="detail-value ${extraClass}">${value === undefined || value === null || value === '' ? '-' : value}</div>`;
  const detailMoney = (value, extraClass = '') => detailValue(formatMoney(value), extraClass);
  const budgetTotalClass = Number(calculation.budgetImpact || 0) <= 0 ? 'is-negative-good' : 'is-positive-bad';
  const budgetPeriodText = request.changeDate ? `${formatRuDate(request.changeDate)} - 31.12.${new Date(`${request.changeDate}T00:00:00`).getFullYear()}` : '-';
  const isDecisionHistory = (item) => /^Одобрено/.test(item.text) || /^Согласовано/.test(item.text) || /^Отклонено/.test(item.text) || /^Отправлено на следующий этап/.test(item.text);
  const isHrbpLaunchHistory = (item) => item.userId === request.creatorId && (/^Заявка отправлена/.test(item.text) || /^Черновик сохранён/.test(item.text));
  const isCbUpdateHistory = (item) => /^C&B обновил/.test(item.text);
  const approvalHistory = request.history || [];
  const launchHistoryItems = approvalHistory.filter(isHrbpLaunchHistory);
  const launchHistory = launchHistoryItems.length
    ? launchHistoryItems
        .map((item) => `<small><strong>${item.at}</strong>${item.text}${request.launchComment ? `: ${request.launchComment}` : ''}</small>`)
        .join('')
    : `<small>${request.status === 'draft' ? 'Черновик сохранён' : 'Заявка запущена'}${request.launchComment ? `: ${request.launchComment}` : ''}</small>`;
  const replacementBlock =
    request.budgetType === 'replacement'
      ? `<div class="form-grid detail-replacement-grid">
          <div class="field"><label>ФИО заменяемого сотрудника</label>${detailValue(request.replacementName)}</div>
          <div class="field"><label>Оклад заменяемого</label>${detailMoney(request.replacementSalary)}</div>
          <div class="field"><label>% бонуса заменяемого</label>${detailValue(formatPercent(request.replacementBonus))}</div>
        </div>`
      : '';
  const outOfPolicyBlock = request.outOfPolicyComment
    ? `<section class="large-raise-block detail-readonly-block">
        <div class="field">
          <label>Обоснование повышения вне правил</label>
          ${detailValue(request.outOfPolicyComment, 'detail-comment-value')}
        </div>
      </section>`
    : '';
  const approvalRows =
    `<div class="approval-preview-row detail-approval-row">
      <span>HR BP</span>
      <strong>${byId(users, request.creatorId)?.name || '-'}</strong>
      <span class="status ${request.status === 'draft' ? 'draft' : 'approved'}">${request.status === 'draft' ? 'Черновик' : 'Запущено'}</span>
      <div class="detail-stage-history">${launchHistory}</div>
    </div>` +
    request.stages
    .map((stage) => {
      const approver = byId(users, stage.userId)?.name || '-';
      const stageStatusClass = ['pending', 'sent'].includes(stage.status) ? 'review' : statusClass(stage.status);
      const stageHistoryItems = approvalHistory.filter(
        (item) =>
          item.userId === stage.userId &&
          (isDecisionHistory(item) || (stage.role === 'cb' && isCbUpdateHistory(item)))
      );
      const stageHistory = stageHistoryItems.length
        ? stageHistoryItems
            .map((item) => `<small><strong>${item.at}</strong>${item.text}</small>`)
            .join('')
        : `<small>${stage.status === 'pending' ? 'Ожидает решения' : stage.status === 'approved' ? 'Согласовано ранее' : stage.status === 'sent' ? 'Отправлено на следующий этап' : stage.status === 'skipped' ? 'Не требовалось' : 'Отклонено ранее'}${stage.comment ? `: ${stage.comment}` : ''}</small>`;
      return `<div class="approval-preview-row detail-approval-row">
        <span>${stage.label}</span>
        <strong>${approver}</strong>
        <span class="status ${stageStatusClass}">${stageStatusText(stage)}</span>
        <div class="detail-stage-history">${stageHistory}</div>
      </div>`;
    })
    .join('');
  const currentDecisionStage = decisionStage(request);
  const decisionCommentHint =
    currentDecisionStage?.role === 'cb'
      ? 'Комментарий с общей рекомендацией C&B повышать или нет, либо заменить процент повышения. Здесь же указывается средний compa-ratio по peer group'
      : 'Комментарий с общим обоснованием пересмотра условий сотрудника, отметить эффективность за последние годы, участие в важных проектах, наличие критической экспертизы, лояльность итд.';
  const canCbSendToHrd = currentDecisionStage?.role === 'cb' && hasHrdAfterStage(request, currentDecisionStage);
  const approvalBlock = canAct(request) || canCbDecide(request)
    ? `<div class="detail-section approval-actions">
        <div class="label-with-help">
          <h3>Решение и комментарий (обязательно)</h3>
          <button class="help-tooltip" type="button" aria-label="Подсказка по комментарию руководителя">
            ?
            <span class="help-tooltip-text" role="tooltip">${decisionCommentHint}</span>
          </button>
        </div>
        <textarea id="decisionComment" placeholder="${decisionCommentHint}"></textarea>
        <div class="actions">
          <button class="button primary" id="approveBtn">Согласовать</button>
          <button class="button secondary" id="${canCbSendToHrd ? 'sendNextBtn' : 'rejectBtn'}">${canCbSendToHrd ? 'Отправить на следующий этап' : 'Отклонить'}</button>
        </div>
      </div>`
    : '';
  const cbBlock =
    user.role === 'cb'
      ? `<div class="detail-section">
          <h3>Данные C&B</h3>
          <div class="form-grid">
            <div class="field"><label for="prevRaiseDate">Дата предыдущего повышения</label><input id="prevRaiseDate" type="date" value="${request.previousRaiseDate || ''}"></div>
            <div class="field"><label for="prevRaisePercent">% предыдущего повышения</label><input id="prevRaisePercent" type="number" value="${request.previousRaisePercent || 0}" min="0" step="0.1"></div>
            <div class="field"><label>&nbsp;</label><button class="button secondary" id="saveCbBtn">Сохранить C&B</button></div>
          </div>
        </div>`
      : '';

  selectors.detailTitle.textContent = employee.name;
  selectors.detailBody.innerHTML = `
    <div class="form-grid request-meta detail-meta">
      <div class="field"><label>Сотрудник</label>${detailValue(employee.name)}</div>
      <div class="field"><label>Причина изменения</label>${detailValue(request.reason)}</div>
      <div class="field"><label>Дата изменения</label>${detailValue(formatRuDate(request.changeDate))}</div>
      <div class="field"><label>Статус</label>${detailValue(`<span class="status ${statusClass(request.status)}">${statuses[request.status]}</span>`)}</div>
      <div class="field"><label>Дата создания</label>${detailValue(formatRuDate(request.createdAt))}</div>
      <div class="field"><label>Тип влияния</label>${detailValue(budgetOptions[request.budgetType] || '-')}</div>
    </div>

    <div class="conditions-grid">
      <section class="condition-column current-conditions" aria-label="Текущие условия">
        <div class="condition-head">
          <p class="eyebrow">Текущие условия</p>
          <h2>${employee.name}</h2>
        </div>
        <div class="condition-list">
          <div class="condition-row"><label>Должность</label>${detailValue(oldPosition.title)}</div>
          <div class="condition-row"><label>Грейд</label>${detailValue(currentGrade)}</div>
          <div class="condition-row"><label>Текущий оклад</label>${detailMoney(currentSalary)}</div>
          <div class="condition-row"><label>% бонуса</label>${detailValue(formatPercent(currentBonus))}</div>
          <div class="condition-row total-row"><label>Итого за год</label>${detailMoney(calculation.currentTotalCash, 'is-strong')}</div>
          <div class="condition-row"><label>% Compa-ratio</label>${detailValue(formatPercent(calculation.currentCompa))}</div>
        </div>
      </section>

      <section class="condition-column new-conditions" aria-label="Новые условия">
        <div class="condition-head">
          <p class="eyebrow">Новые условия</p>
          <h2>После изменения</h2>
        </div>
        <div class="condition-list">
          <div class="condition-row"><label>Новая должность</label>${detailValue(newPosition.title)}</div>
          <div class="condition-row"><label>Новый грейд</label>${detailValue(newGrade)}</div>
          <div class="condition-row"><label>Новый оклад, Gross</label><div>${detailMoney(request.newSalary)}<small class="inline-calc ${calculation.raisePercent > 0 ? 'is-positive' : calculation.raisePercent < 0 ? 'is-negative' : ''}">Повышение оклада: ${formatPercent(calculation.raisePercent)}</small></div></div>
          <div class="condition-row"><label>Новый % бонуса</label>${detailValue(formatPercent(request.newBonus))}</div>
          <div class="condition-row total-row"><label>Общий доход за год</label><div>${detailMoney(calculation.newTotalCash, 'is-strong')}<small class="inline-calc ${calculation.totalCashRaisePercent > 0 ? 'is-positive' : calculation.totalCashRaisePercent < 0 ? 'is-negative' : ''}">Повышение: ${formatPercent(calculation.totalCashRaisePercent)}</small></div></div>
          <div class="condition-row"><label>Новый Compa-ratio</label>${detailValue(formatPercent(calculation.newCompa))}</div>
        </div>
      </section>
    </div>

    ${outOfPolicyBlock}

    <section class="budget-block detail-budget-block" aria-label="Влияние на бюджет">
      <div class="condition-head">
        <p class="eyebrow">Влияние на бюджет</p>
      </div>
      <div class="form-grid detail-budget-meta">
        <div class="field"><label>Тип влияния</label>${detailValue(budgetOptions[request.budgetType] || '-')}</div>
        <div class="field"><label>Период</label>${detailValue(budgetPeriodText)}</div>
        <div class="field"><label>Итог</label>${detailValue(formatMoney(calculation.budgetImpact), `is-strong ${budgetTotalClass}`)}</div>
      </div>
      ${replacementBlock}
      <div class="budget-calculations">
        <div>
          <h3>Расчёт абсолютного влияния</h3>
          <dl>
            <div><dt>Рост в месяц</dt><dd>${formatMoney(calculation.monthlyRaise)}</dd></div>
            <div><dt>Рост за период</dt><dd>${formatMoney(calculation.periodRaise)} (${calculation.periodMonths} мес.)</dd></div>
            <div><dt>С учётом премии</dt><dd>${formatMoney(calculation.periodCashRaise)}</dd></div>
          </dl>
        </div>
        <div>
          <h3>Расчёт влияния на бюджет</h3>
          <dl>
            <div><dt>Отклонение в месяц</dt><dd>${formatMoney(request.budgetType === 'replacement' ? calculation.replacementMonthlyDelta : request.budgetType === 'new' ? calculation.monthlyRoleCost : calculation.monthlyMidpointDeviation)}</dd></div>
            <div><dt>Отклонение за период</dt><dd>${formatMoney(request.budgetType === 'replacement' ? calculation.replacementPeriodDelta : request.budgetType === 'new' ? calculation.periodRoleCost : calculation.periodMidpointDeviation)} (${calculation.periodMonths} мес.)</dd></div>
            <div><dt>С учётом премии</dt><dd class="${budgetTotalClass}">${formatMoney(calculation.budgetImpact)}</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section class="approval-preview detail-approval-preview">
      <div class="condition-head">
        <p class="eyebrow">Согласование</p>
        <h2>Кто согласовывает заявку</h2>
      </div>
      <div class="approval-preview-rows">${approvalRows}</div>
    </section>
    ${cbBlock}
    ${approvalBlock}`;

  const approveBtn = document.querySelector('#approveBtn');
  const rejectBtn = document.querySelector('#rejectBtn');
  const sendNextBtn = document.querySelector('#sendNextBtn');
  const saveCbBtn = document.querySelector('#saveCbBtn');
  if (approveBtn) approveBtn.addEventListener('click', () => decide(request.id, 'approved'));
  if (rejectBtn) rejectBtn.addEventListener('click', () => decide(request.id, 'rejected'));
  if (sendNextBtn) sendNextBtn.addEventListener('click', () => decide(request.id, 'send-next'));
  if (saveCbBtn) saveCbBtn.addEventListener('click', () => saveCbData(request.id));
}

function openDetails(id) {
  const request = state.requests.find((item) => item.id === id);
  if (!request) return;
  renderDetails(request);
  selectors.drawer.classList.add('is-open');
  selectors.drawer.setAttribute('aria-hidden', 'false');
}

function closeDetails() {
  selectors.drawer.classList.remove('is-open');
  selectors.drawer.setAttribute('aria-hidden', 'true');
}

function decide(id, decision) {
  const request = state.requests.find((item) => item.id === id);
  const stage = decisionStage(request);
  if (!stage) return;
  const comment = document.querySelector('#decisionComment')?.value.trim() || '';
  if (!comment) {
    alert('Заполните комментарий к решению.');
    document.querySelector('#decisionComment')?.focus();
    return;
  }

  stage.status = decision === 'send-next' ? 'sent' : decision;
  stage.comment = comment;
  const shouldSkipHrd = decision === 'approved' && stage.role === 'cb' && hasHrdAfterStage(request, stage);
  if (shouldSkipHrd) {
    request.stages.slice(request.stages.indexOf(stage) + 1).forEach((item) => {
      if (item.role === 'hrd' && item.status === 'pending') {
        item.status = 'skipped';
        item.comment = 'Не направлялось на HRD: согласовано C&B';
      }
    });
  }
  request.history.push({
    at: new Date().toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' }),
    userId: state.currentUserId,
    text: `${decision === 'send-next' ? 'Отправлено на следующий этап HRD' : decision === 'approved' ? 'Согласовано' : 'Отклонено'}${comment ? `: ${comment}` : ''}`,
  });

  if (decision === 'rejected') {
    request.status = 'rejected';
  } else if (!request.stages.some((item) => item.status === 'pending')) {
    request.status = 'approved';
  }

  saveState();
  renderRequests();
  renderDrafts();
  renderDetails(request);
}

function saveCbData(requestId) {
  const request = state.requests.find((item) => item.id === requestId);
  request.previousRaiseDate = document.querySelector('#prevRaiseDate').value;
  request.previousRaisePercent = Number(document.querySelector('#prevRaisePercent').value || 0);
  request.history = request.history.filter((item) => !(item.userId === state.currentUserId && /^C&B обновил данные прошлого повышения:/.test(item.text)));
  request.history.push({
    at: new Date().toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' }),
    userId: state.currentUserId,
    text: `C&B обновил данные прошлого повышения: ${request.previousRaiseDate}, ${formatPercent(request.previousRaisePercent)}`,
  });
  saveState();
  renderDetails(request);
}

function markDelta(element, value) {
  element.classList.toggle('is-positive', value > 0);
  element.classList.toggle('is-negative', value < 0);
}

function formatInputNumber(input) {
  const value = parseNumber(input.value);
  input.value = value ? formatNumber(value) : '';
}

function isInGradeTransfer() {
  return selectors.reasonInput.value === 'Перевод в рамках грейда';
}

function isExceptionalRaise() {
  return selectors.reasonInput.value === 'Исключительное повышение';
}

function syncReasonLocks() {
  const gradeLocked = isInGradeTransfer() || isExceptionalRaise();
  if (isExceptionalRaise()) selectors.newPositionInput.value = selectors.currentPositionInput.value;
  if (gradeLocked) selectors.newGradeInput.value = selectors.currentGradeInput.value;
  selectors.newPositionInput.disabled = isExceptionalRaise();
  selectors.newGradeInput.disabled = gradeLocked;
}

function renderFormCalculations() {
  const employee = byId(employees, selectors.employeeInput.value);
  if (!employee) return;
  const currentPosition = byId(positions, selectors.currentPositionInput.value) || employeePosition(employee);
  const newPosition = byId(positions, selectors.newPositionInput.value);
  if (!newPosition) return;
  syncReasonLocks();
  const currentSalary = parseNumber(selectors.currentSalaryInput.value || employee.salary);
  const currentBonus = Number(selectors.currentBonusInput.value || employee.bonus);
  const calculatedCurrentTotalCash = currentSalary * 12 * (1 + currentBonus / 100);
  const calculatedCurrentCompa = (currentSalary / gradeMidpoint(selectors.currentGradeInput.value)) * 100;
  selectors.currentTotalCashInput.value = formatNumber(calculatedCurrentTotalCash);
  selectors.currentCompaInput.value = formatPercent(calculatedCurrentCompa);
  const calculation = calculateRequest({
    employeeId: employee.id,
    currentPositionId: currentPosition.id,
    currentGrade: selectors.currentGradeInput.value,
    currentSalary,
    currentBonus,
    currentTotalCash: parseNumber(selectors.currentTotalCashInput.value || 0),
    currentCompa: parseNumber(selectors.currentCompaInput.value || 0),
    newPositionId: newPosition.id,
    newGrade: selectors.newGradeInput.value,
    newSalary: parseNumber(selectors.newSalaryInput.value || currentSalary),
    newBonus: Number(selectors.newBonusInput.value || currentBonus),
    changeDate: selectors.changeDateInput.value,
    budgetType: selectors.budgetTypeInput.value,
    replacementName: selectors.replacementNameInput.value,
    replacementSalary: parseNumber(selectors.replacementSalaryInput.value || 0),
    replacementBonus: Number(selectors.replacementBonusInput.value || 0),
  });
  selectors.currentEmployeeName.textContent = employee.name;
  if (!selectors.newGradeInput.value) selectors.newGradeInput.value = newPosition.grade;
  selectors.newCompaInput.value = formatPercent(calculation.newCompa);
  selectors.newTotalCashInput.value = formatNumber(calculation.newTotalCash);
  selectors.salaryRaiseText.textContent = `Повышение оклада: ${formatPercent(calculation.raisePercent)}`;
  selectors.totalCashRaiseText.textContent = `Повышение: ${formatPercent(calculation.totalCashRaisePercent)}`;
  const raiseThreshold = Number(state.largeRaiseThreshold || 30);
  const triggeredByRaise = calculation.raisePercent > raiseThreshold;
  const isSalaryRaiseWarning = calculation.raisePercent > 30;
  selectors.salaryRaiseText.classList.toggle('is-positive', !isSalaryRaiseWarning && calculation.raisePercent > 0);
  selectors.salaryRaiseText.classList.toggle('is-negative', !isSalaryRaiseWarning && calculation.raisePercent < 0);
  selectors.salaryRaiseText.classList.toggle('is-over-threshold', isSalaryRaiseWarning);
  markDelta(selectors.totalCashRaiseText, calculation.totalCashRaisePercent);
  const triggeredByCompa = calculation.newCompa > 130;
  const needsOutOfPolicyComment = triggeredByRaise || triggeredByCompa;
  const triggerNotes = [];
  if (triggeredByRaise) triggerNotes.push(`повышение > ${state.largeRaiseThreshold}%`);
  if (triggeredByCompa) triggerNotes.push('compa-ratio > 130%');
  selectors.outOfPolicyLabel.textContent = triggerNotes.length
    ? `Обоснование повышения вне правил (${triggerNotes.join('; ')})`
    : 'Обоснование повышения вне правил';
  selectors.largeRaiseCommentBlock.classList.toggle('is-hidden', !needsOutOfPolicyComment);
  renderBudgetCalculations(calculation);
  renderBudgetPeriod();
  renderApprovalPreview(employee, {
    ...newPosition,
    grade: selectors.newGradeInput.value || newPosition.grade,
  });
  selectors.replacementFields.classList.toggle('is-hidden', selectors.budgetTypeInput.value !== 'replacement');
}

function renderApprovalPreview(employee, newPosition) {
  const stages = buildStages(
    {
      ...employee,
      currentGrade: selectors.currentGradeInput.value,
      selectedManagerId,
      selectedManager2Id,
    },
    newPosition,
    state.currentUserId
  );
  selectors.approvalPreviewRows.innerHTML = stages
    .map((stage, index) => {
      const approver = byId(users, stage.userId);
      const approverControl =
        stage.role === 'manager' || stage.role === 'manager2'
          ? `<select class="approval-stage-select" data-stage-role="${stage.role}">${approverOptions(stage.role, stage.userId)}</select>`
          : `<strong>${approver?.name || 'Не назначен'}</strong>`;
      return `<div class="approval-preview-row">
        <span>Этап ${index + 1}: ${roles.find((role) => role.id === stage.role)?.name || stage.label}</span>
        ${approverControl}
      </div>`;
    })
    .join('');
  document.querySelectorAll('.approval-stage-select').forEach((select) => {
    select.addEventListener('change', () => {
      if (select.dataset.stageRole === 'manager') selectedManagerId = select.value;
      if (select.dataset.stageRole === 'manager2') selectedManager2Id = select.value;
      renderFormCalculations();
    });
  });
}

function approverOptions(role, selectedId) {
  return users
    .filter((user) => user.role === role)
    .map((user) => `<option value="${user.id}" ${user.id === selectedId ? 'selected' : ''}>${user.name}</option>`)
    .join('');
}

function renderBudgetCalculations(calculation) {
  selectors.absoluteMonthlyImpact.textContent = formatNumber(calculation.monthlyRaise);
  selectors.absolutePeriodImpact.textContent = `${formatNumber(calculation.periodRaise)} (${calculation.periodMonths} мес.)`;
  selectors.absoluteTotalImpact.textContent = formatNumber(calculation.periodCashRaise);
  let budgetTotalValue;
  if (selectors.budgetTypeInput.value === 'new') {
    selectors.budgetMonthlyImpact.textContent = formatNumber(calculation.monthlyRoleCost);
    selectors.budgetPeriodImpact.textContent = `${formatNumber(calculation.periodRoleCost)} (${calculation.periodMonths} мес.)`;
    selectors.budgetTotalImpact.textContent = formatNumber(calculation.periodRoleCost);
    budgetTotalValue = calculation.periodRoleCost;
  } else if (selectors.budgetTypeInput.value === 'replacement') {
    selectors.budgetMonthlyImpact.textContent = formatNumber(calculation.replacementMonthlyDelta);
    selectors.budgetPeriodImpact.textContent = `${formatNumber(calculation.replacementPeriodDelta)} (${calculation.periodMonths} мес.)`;
    selectors.budgetTotalImpact.textContent = formatNumber(calculation.replacementPeriodDelta);
    budgetTotalValue = calculation.replacementPeriodDelta;
  } else {
    selectors.budgetMonthlyImpact.textContent = formatNumber(calculation.monthlyMidpointDeviation);
    selectors.budgetPeriodImpact.textContent = `${formatNumber(calculation.periodMidpointDeviation)} (${calculation.periodMonths} мес.)`;
    selectors.budgetTotalImpact.textContent = formatNumber(calculation.periodMidpointDeviationWithBonus);
    budgetTotalValue = calculation.periodMidpointDeviationWithBonus;
  }
  selectors.budgetTotalImpact.classList.toggle('is-negative-good', budgetTotalValue < 0);
  selectors.budgetTotalImpact.classList.toggle('is-positive-bad', budgetTotalValue > 0);
}

function renderBudgetPeriod() {
  const start = selectors.changeDateInput.value;
  if (!start) {
    selectors.budgetPeriod.textContent = '-';
    return;
  }
  const year = start.slice(0, 4);
  selectors.budgetPeriod.textContent = `${formatRuDate(start)} - 31.12.${year}`;
}

function syncEmployeeDefaults() {
  const employee = byId(employees, selectors.employeeInput.value);
  if (!employee) {
    selectors.currentEmployeeName.textContent = 'Сотрудник';
    return;
  }
  const position = employeePosition(employee);
  selectors.currentEmployeeName.textContent = employee.name;
  selectors.currentPositionInput.value = employee.positionId;
  selectors.currentGradeInput.value = position.grade;
  selectors.currentSalaryInput.value = formatNumber(employee.salary);
  selectors.currentBonusInput.value = employee.bonus;
  selectors.newPositionInput.value = employee.positionId;
  selectors.newGradeInput.value = position.grade;
  selectors.newSalaryInput.value = formatNumber(employee.salary);
  selectors.newBonusInput.value = employee.bonus;
  selectedManagerId = employee.managerId;
  selectedManager2Id = employee.manager2Id;
  renderFormCalculations();
}

function createRequest(status) {
  const existingDraft = editingDraftId ? state.requests.find((item) => item.id === editingDraftId && item.status === 'draft') : null;
  const request = buildRequest({
    id: existingDraft?.id || crypto.randomUUID(),
    createdAt: existingDraft?.createdAt || todayDate(),
    creatorId: existingDraft?.creatorId || state.currentUserId,
    employeeId: selectors.employeeInput.value,
    reason: selectors.reasonInput.value,
    currentPositionId: selectors.currentPositionInput.value,
    currentGrade: selectors.currentGradeInput.value,
    currentSalary: parseNumber(selectors.currentSalaryInput.value),
    currentBonus: Number(selectors.currentBonusInput.value),
    currentTotalCash: parseNumber(selectors.currentTotalCashInput.value),
    currentCompa: parseNumber(selectors.currentCompaInput.value),
    newPositionId: selectors.newPositionInput.value,
    newGrade: selectors.newGradeInput.value,
    newSalary: parseNumber(selectors.newSalaryInput.value),
    newBonus: Number(selectors.newBonusInput.value),
    managerId: selectedManagerId,
    manager2Id: selectedManager2Id,
    launchComment: selectors.hrbpLaunchCommentInput.value.trim(),
    outOfPolicyComment: selectors.largeRaiseCommentInput.value.trim(),
    changeDate: selectors.changeDateInput.value,
    budgetType: selectors.budgetTypeInput.value,
    replacementName: selectors.replacementNameInput.value.trim(),
    replacementSalary: parseNumber(selectors.replacementSalaryInput.value || 0),
    replacementBonus: Number(selectors.replacementBonusInput.value || 0),
    status,
    history: [
      ...(existingDraft?.history || []),
      {
        at: new Date().toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' }),
        userId: state.currentUserId,
        text: status === 'draft' ? (existingDraft ? 'Черновик обновлён' : 'Черновик сохранён') : existingDraft ? 'Черновик отправлен на согласование' : 'Заявка отправлена на согласование',
      },
    ],
  });
  if (existingDraft) {
    const index = state.requests.findIndex((item) => item.id === existingDraft.id);
    if (index >= 0) state.requests[index] = request;
  } else {
    state.requests.unshift(request);
  }
  saveState();
  selectors.form.reset();
  setDefaultFormValues();
  renderRequests();
  renderDrafts();
  switchTab('requests');
}

function switchTab(tab) {
  if (tab === 'settings' && !canViewSettings()) tab = 'requests';
  if (tab === 'create' && state.currentRole !== 'hrbp') tab = 'requests';
  selectors.tabs.forEach((button) => button.classList.toggle('is-active', button.dataset.tab === tab));
  selectors.panels.forEach((panel) => panel.classList.remove('is-active'));
  document.querySelector(`#${tab}Tab`).classList.add('is-active');
}

function applyRoleAccess() {
  const createTab = document.querySelector('[data-tab="create"]');
  const draftsTab = document.querySelector('[data-tab="drafts"]');
  const settingsTab = document.querySelector('[data-tab="settings"]');
  const settingsInputs = [selectors.firstDayOnlyInput, selectors.highGradeInput, selectors.largeRaiseThresholdInput];
  const settingsVisible = canViewSettings();
  const settingsEditable = canEditSettings();

  createTab.disabled = state.currentRole !== 'hrbp';
  draftsTab.disabled = state.currentRole !== 'hrbp';
  settingsTab.hidden = !settingsVisible;
  settingsTab.disabled = !settingsVisible;
  settingsInputs.forEach((input) => {
    input.disabled = !settingsEditable;
  });
  selectors.midpointYearInput.disabled = !settingsVisible;
  if (selectors.exportStructureBtn) selectors.exportStructureBtn.disabled = !settingsVisible;

  if (!settingsVisible && document.querySelector('#settingsTab').classList.contains('is-active')) switchTab('requests');
  if (state.currentRole !== 'hrbp' && document.querySelector('#createTab').classList.contains('is-active')) switchTab('requests');
  if (state.currentRole !== 'hrbp' && document.querySelector('#draftsTab').classList.contains('is-active')) switchTab('requests');
}

function updateUserOptions() {
  selectors.user.innerHTML = users
    .filter((user) => user.role === state.currentRole)
    .map((user) => `<option value="${user.id}">${user.name}</option>`)
    .join('');
  if (!users.some((user) => user.id === state.currentUserId && user.role === state.currentRole)) {
    state.currentUserId = selectors.user.value;
  }
  selectors.user.value = state.currentUserId;
  renderEmployeeOptions();
  applyRoleAccess();
  renderMidpoints();
}

function fillSelects() {
  selectors.role.innerHTML = roles.map((role) => `<option value="${role.id}">${role.name}</option>`).join('');
  selectors.statusFilter.innerHTML =
    '<option value="">Все статусы</option>' + Object.entries(statuses)
      .filter(([key]) => key !== 'draft')
      .map(([key, value]) => `<option value="${key}">${value}</option>`)
      .join('');
  selectors.reasonFilter.innerHTML = '<option value="">Все причины</option>' + reasons.map((reason) => `<option value="${reason}">${reason}</option>`).join('');
  selectors.reasonInput.innerHTML = reasons.map((reason) => `<option value="${reason}">${reason}</option>`).join('');
  selectors.currentPositionInput.innerHTML = positions.map((position) => `<option value="${position.id}">${position.title}</option>`).join('');
  selectors.currentGradeInput.innerHTML = grades.map((grade) => `<option value="${grade}">${grade}</option>`).join('');
  selectors.newPositionInput.innerHTML = positions.map((position) => `<option value="${position.id}">${position.title}</option>`).join('');
  selectors.newGradeInput.innerHTML = grades.map((grade) => `<option value="${grade}">${grade}</option>`).join('');
  selectors.budgetTypeInput.innerHTML = Object.entries(budgetOptions).map(([key, value]) => `<option value="${key}">${value}</option>`).join('');
  selectors.highGradeInput.innerHTML = grades.map((grade) => `<option value="${grade}">${grade}</option>`).join('');
  selectors.midpointYearInput.innerHTML = Object.keys(defaultMidpointsByYear)
    .sort((a, b) => Number(b) - Number(a))
    .map((year) => `<option value="${year}">${year}</option>`)
    .join('');
}

function setDefaultFormValues() {
  editingDraftId = '';
  selectors.changeDateInput.min = todayDate();
  selectors.changeDateInput.value = state.firstDayOnly ? nearestFirstDay() : todayDate();
  selectors.budgetTypeInput.value = 'planned';
  selectors.hrbpLaunchCommentInput.value = '';
  selectors.largeRaiseCommentInput.value = '';
  selectors.replacementNameInput.value = '';
  selectors.replacementSalaryInput.value = '';
  selectors.replacementBonusInput.value = '';
  syncEmployeeDefaults();
}

function validateApprovalComments() {
  const needsOutOfPolicyComment = !selectors.largeRaiseCommentBlock.classList.contains('is-hidden');
  if (needsOutOfPolicyComment && !selectors.largeRaiseCommentInput.value.trim()) {
    alert('Заполните обоснование повышения вне правил.');
    selectors.largeRaiseCommentInput.focus();
    return false;
  }
  return true;
}

function exportRequestPdf(id) {
  const request = state.requests.find((item) => item.id === id && ['approved', 'rejected'].includes(item.status));
  if (!request) return;

  const employee = byId(employees, request.employeeId);
  const currentPosition = byId(positions, request.currentPositionId) || employeePosition(employee);
  const newPosition = byId(positions, request.newPositionId);
  const calculation = request.calculations || calculateRequest(request);
  const creator = byId(users, request.creatorId);
  const budgetPeriodText = request.changeDate ? `${formatRuDate(request.changeDate)} - 31.12.${new Date(`${request.changeDate}T00:00:00`).getFullYear()}` : '-';
  const filename = `salary-review-${employee.name}-${request.createdAt}`.replace(/[\\/:*?"<>|]+/g, '-');
  const isRejected = request.status === 'rejected';
  const statusLabel = isRejected ? 'Отклонено - не согласовано' : 'Согласовано';
  const statusClass = isRejected ? 'status rejected' : 'status approved';
  const row = (label, value) => `<tr><th>${escapeHtml(label)}</th><td>${value}</td></tr>`;
  const textValue = (value) => escapeHtml(value || '-');
  const moneyValue = (value) => escapeHtml(formatMoney(value));
  const percentValue = (value) => escapeHtml(formatPercent(value));
  const stageRows = [
    `<tr>
      <td>HR BP</td>
      <td>${textValue(creator?.name)}</td>
      <td>Запущено</td>
      <td>${textValue(request.launchComment)}</td>
    </tr>`,
    ...request.stages.map((stage) => {
      const approver = byId(users, stage.userId)?.name || stage.userId || '-';
      return `<tr>
        <td>${textValue(stage.label)}</td>
        <td>${textValue(approver)}</td>
        <td>${textValue(stageStatusText(stage))}</td>
        <td>${textValue(stage.comment)}</td>
      </tr>`;
    }),
  ].join('');
  const historyRows = (request.history || [])
    .map((item) => `<tr><td>${textValue(item.at)}</td><td>${textValue(byId(users, item.userId)?.name || 'Система')}</td><td>${textValue(item.text)}</td></tr>`)
    .join('');

  const html = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <title>${escapeHtml(filename)}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body { margin: 0; color: #202124; font: 12px Arial, Helvetica, sans-serif; }
    header { border-bottom: 4px solid #e30613; margin-bottom: 18px; padding-bottom: 12px; }
    h1 { margin: 0 0 8px; font-size: 24px; line-height: 1.1; }
    h2 { margin: 22px 0 8px; font-size: 15px; }
    .meta { color: #667085; font-weight: 700; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    table { width: 100%; border-collapse: collapse; break-inside: avoid; }
    th, td { border: 1px solid #dfe3e8; padding: 7px 8px; text-align: left; vertical-align: top; }
    th { width: 36%; background: #f5f6f8; color: #667085; font-size: 10px; text-transform: uppercase; }
    .wide th { width: auto; }
    .comment { white-space: pre-wrap; }
    .status { display: inline-block; padding: 3px 6px; border-radius: 4px; font-weight: 800; }
    .status.approved { color: #076035; background: #dcf7e8; }
    .status.rejected { color: #8b0008; background: #ffdede; }
    .rejected-banner { margin: 0 0 16px; padding: 12px 14px; border: 2px solid #e30613; background: #fff1f1; color: #8b0008; font-size: 16px; font-weight: 900; text-transform: uppercase; }
    @media print { .no-print { display: none; } }
  </style>
</head>
<body>
  <header>
    <h1>Заявка на пересмотр заработной платы</h1>
    <div class="meta">${escapeHtml(employee.name)} · ${escapeHtml(statusLabel)} · ${escapeHtml(formatRuDate(request.createdAt))}</div>
  </header>

  ${isRejected ? '<div class="rejected-banner">Заявка не согласована</div>' : ''}

  <section class="grid">
    <div>
      <h2>Общие данные</h2>
      <table>
        ${row('ID заявки', textValue(request.id))}
        ${row('Сотрудник', textValue(employee.name))}
        ${row('Инициатор', textValue(creator?.name))}
        ${row('Причина', textValue(request.reason))}
        ${row('Дата изменения', textValue(formatRuDate(request.changeDate)))}
        ${row('Статус', `<span class="${statusClass}">${escapeHtml(statusLabel)}</span>`)}
      </table>
    </div>
    <div>
      <h2>Бюджет</h2>
      <table>
        ${row('Тип влияния', textValue(budgetOptions[request.budgetType] || request.budgetType))}
        ${row('Период', textValue(budgetPeriodText))}
        ${row('Категория', textValue(calculation.budgetCategory))}
        ${row('Итог', moneyValue(calculation.budgetImpact))}
        ${row('Комментарий вне правил', `<span class="comment">${textValue(request.outOfPolicyComment)}</span>`)}
      </table>
    </div>
  </section>

  <section class="grid">
    <div>
      <h2>Текущие условия</h2>
      <table>
        ${row('Должность', textValue(currentPosition?.title))}
        ${row('Грейд', textValue(normalizeGrade(request.currentGrade || currentPosition?.grade)))}
        ${row('Оклад', moneyValue(request.currentSalary || employee.salary))}
        ${row('% бонуса', percentValue(request.currentBonus ?? employee.bonus))}
        ${row('Total cash', moneyValue(calculation.currentTotalCash))}
        ${row('Compa-ratio', percentValue(calculation.currentCompa))}
      </table>
    </div>
    <div>
      <h2>Новые условия</h2>
      <table>
        ${row('Должность', textValue(newPosition?.title))}
        ${row('Грейд', textValue(normalizeGrade(request.newGrade || newPosition?.grade)))}
        ${row('Оклад', moneyValue(request.newSalary))}
        ${row('% бонуса', percentValue(request.newBonus))}
        ${row('Total cash', moneyValue(calculation.newTotalCash))}
        ${row('Compa-ratio', percentValue(calculation.newCompa))}
        ${row('% повышения оклада', percentValue(calculation.raisePercent))}
        ${row('% повышения total cash', percentValue(calculation.totalCashRaisePercent))}
      </table>
    </div>
  </section>

  <h2>Этапы согласования</h2>
  <table class="wide">
    <thead><tr><th>Этап</th><th>Согласующий</th><th>Статус</th><th>Комментарий</th></tr></thead>
    <tbody>${stageRows}</tbody>
  </table>

  <h2>История</h2>
  <table class="wide">
    <thead><tr><th>Дата и время</th><th>Пользователь</th><th>Событие</th></tr></thead>
    <tbody>${historyRows || '<tr><td colspan="3">-</td></tr>'}</tbody>
  </table>

</body>
</html>`;

  const previousFrame = document.querySelector('#pdfPrintFrame');
  if (previousFrame) previousFrame.remove();

  const frame = document.createElement('iframe');
  frame.id = 'pdfPrintFrame';
  frame.title = 'Печать заявки в PDF';
  frame.className = 'pdf-print-frame';
  document.body.append(frame);

  frame.onload = () => {
    frame.contentWindow?.focus();
    frame.contentWindow?.print();
  };
  frame.srcdoc = html;
}

function exportCsv() {
  const headers = [
    'ID заявки',
    'Дата создания',
    'Дата изменения',
    'Статус',
    'Текущий этап',
    'Инициатор',
    'Сотрудник',
    'Текущая должность',
    'Текущий грейд',
    'Текущая ЗП',
    'Текущий % бонуса',
    'Новая должность',
    'Новый грейд',
    'Новая ЗП',
    'Новый % бонуса',
    'Причина',
    'Тип влияния',
    'Бюджет (категория)',
    'Бюджет (итог)',
    'Бюджет (текст)',
    '% повышения оклада',
    '% повышения total cash',
    'Текущий compa-ratio',
    'Новый compa-ratio',
    'Текущий total cash',
    'Новый total cash',
    'Период, мес',
    'Рост в месяц',
    'Рост за период',
    'Рост за период с премией',
    'Комментарий HRBP при запуске',
    'Комментарий вне правил',
    'Маршрут согласования',
    'История'
  ];
  const rows = filteredRequests().map((request) => {
    const employee = byId(employees, request.employeeId);
    const creator = byId(users, request.creatorId);
    const currentPosition = byId(positions, request.currentPositionId) || employeePosition(employee);
    const position = byId(positions, request.newPositionId);
    const active = activeStage(request);
    const stagesText = request.stages
      .map((stage) => {
        const approver = byId(users, stage.userId)?.name || stage.userId || '-';
        const stageStatus = stageStatusText(stage);
        return `${stage.label}: ${approver} [${stageStatus}]${stage.comment ? ` (${stage.comment})` : ''}`;
      })
      .join(' | ');
    const historyText = (request.history || []).map((item) => `${item.at} · ${byId(users, item.userId)?.name || 'Система'} · ${item.text}`).join(' | ');

    return [
      request.id,
      request.createdAt,
      request.changeDate || '',
      statuses[request.status],
      active ? `${active.label} (${byId(users, active.userId)?.name || '-'})` : request.status === 'approved' ? 'Завершено' : request.status === 'rejected' ? 'Отклонено' : '-',
      creator?.name || '-',
      employee.name,
      currentPosition?.title || '-',
      normalizeGrade(request.currentGrade || currentPosition?.grade),
      formatNumber(request.currentSalary || employee.salary),
      formatPercent(request.currentBonus ?? employee.bonus),
      position.title,
      normalizeGrade(request.newGrade || position.grade),
      formatNumber(request.newSalary),
      formatPercent(request.newBonus),
      request.reason,
      budgetOptions[request.budgetType] || request.budgetType || '',
      request.calculations.budgetCategory || '',
      formatNumber(request.calculations.budgetImpact),
      request.calculations.budgetText || '',
      formatPercent(request.calculations.raisePercent),
      formatPercent(request.calculations.totalCashRaisePercent),
      formatPercent(request.calculations.currentCompa),
      formatPercent(request.calculations.newCompa),
      formatNumber(request.calculations.currentTotalCash),
      formatNumber(request.calculations.newTotalCash),
      request.calculations.periodMonths ?? '',
      formatNumber(request.calculations.monthlyRaise),
      formatNumber(request.calculations.periodRaise),
      formatNumber(request.calculations.periodCashRaise),
      request.launchComment || '',
      request.outOfPolicyComment || '',
      stagesText,
      historyText,
    ];
  });
  const csv = [headers, ...rows].map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(';')).join('\n');
  const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'salary-review.csv';
  link.click();
  URL.revokeObjectURL(link.href);
}

function exportOrgStructure() {
  if (!canViewSettings()) return;
  const headers = [
    'ID сотрудника',
    'Сотрудник',
    'Блок',
    'Руководитель блока',
    'ID руководителя блока',
    'Прямой руководитель',
    'ID прямого руководителя',
    'HR BP',
    'ID HR BP',
    'ID должности',
    'Должность',
    'Грейд должности',
    'Оклад',
    '% бонуса',
    'Дата последнего повышения',
    '% последнего повышения',
    'ID manager из карточки сотрудника',
    'ID manager2 из карточки сотрудника'
  ];
  const rows = employees.map((employee) => {
    const mapping = orgStructure.find((item) => item.managerId === employee.managerId) || orgStructure[0];
    const manager2 = byId(users, mapping.manager2Id)?.name || '-';
    const manager = byId(users, mapping.managerId)?.name || '-';
    const hrbp = byId(users, mapping.hrbpId)?.name || '-';
    const position = byId(positions, employee.positionId);
    return [
      employee.id || '',
      employee.name || '',
      mapping.block || '',
      manager2,
      mapping.manager2Id || '',
      manager,
      mapping.managerId || '',
      hrbp,
      mapping.hrbpId || '',
      employee.positionId || '',
      position?.title || '',
      position?.grade || '',
      employee.salary ?? '',
      employee.bonus ?? '',
      employee.lastRaiseDate || '',
      employee.lastRaisePercent ?? '',
      employee.managerId || '',
      employee.manager2Id || ''
    ];
  });
  const csv = [headers, ...rows].map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(';')).join('\n');
  const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'org-structure.csv';
  link.click();
  URL.revokeObjectURL(link.href);
}

function initEvents() {
  selectors.brandThemeToggle.addEventListener('click', () => {
    const themes = ['classic', 'agr', 't1'];
    applyTheme(themes[(themes.indexOf(currentTheme()) + 1) % themes.length]);
  });
  selectors.tabs.forEach((button) => button.addEventListener('click', () => switchTab(button.dataset.tab)));
  selectors.role.addEventListener('change', () => {
    state.currentRole = selectors.role.value;
    updateUserOptions();
    syncEmployeeDefaults();
    saveState();
    renderRequests();
    renderDrafts();
  });
  selectors.user.addEventListener('change', () => {
    state.currentUserId = selectors.user.value;
    renderEmployeeOptions();
    syncEmployeeDefaults();
    saveState();
    renderRequests();
    renderDrafts();
  });
  [selectors.statusFilter, selectors.reasonFilter, selectors.dateFilter, selectors.employeeFilter].forEach((input) => input.addEventListener('input', renderRequests));
  selectors.reasonInput.addEventListener('change', renderFormCalculations);
  [selectors.newPositionInput, selectors.newBonusInput, selectors.budgetTypeInput, selectors.replacementBonusInput, selectors.replacementNameInput].forEach((input) =>
    input.addEventListener('input', renderFormCalculations)
  );
  [selectors.newSalaryInput, selectors.replacementSalaryInput].forEach((input) => {
    input.addEventListener('input', () => {
      formatInputNumber(input);
      renderFormCalculations();
    });
  });
  selectors.currentSalaryInput.addEventListener('input', () => {
    formatInputNumber(selectors.currentSalaryInput);
    renderFormCalculations();
  });
  selectors.currentBonusInput.addEventListener('input', () => {
    renderFormCalculations();
  });
  selectors.currentPositionInput.addEventListener('change', () => {
    const position = byId(positions, selectors.currentPositionInput.value);
    if (position) selectors.currentGradeInput.value = position.grade;
    renderFormCalculations();
  });
  selectors.currentGradeInput.addEventListener('input', renderFormCalculations);
  selectors.newGradeInput.addEventListener('input', renderFormCalculations);
  selectors.employeeInput.addEventListener('change', syncEmployeeDefaults);
  selectors.form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (state.firstDayOnly) selectors.changeDateInput.value = normalizeFirstDay(selectors.changeDateInput.value);
    if (!validateApprovalComments()) return;
    createRequest('review');
  });
  selectors.saveDraftBtn.addEventListener('click', () => {
    if (state.firstDayOnly) selectors.changeDateInput.value = normalizeFirstDay(selectors.changeDateInput.value);
    if (selectors.form.reportValidity()) createRequest('draft');
  });
  selectors.changeDateInput.addEventListener('change', () => {
    if (state.firstDayOnly) selectors.changeDateInput.value = normalizeFirstDay(selectors.changeDateInput.value);
    renderBudgetPeriod();
    renderFormCalculations();
  });
  selectors.highGradeInput.addEventListener('change', () => {
    if (!canEditSettings()) return;
    state.highGrade = selectors.highGradeInput.value;
    saveState();
  });
  selectors.largeRaiseThresholdInput.addEventListener('change', () => {
    if (!canEditSettings()) return;
    state.largeRaiseThreshold = Number(selectors.largeRaiseThresholdInput.value || 0);
    saveState();
    renderFormCalculations();
  });
  selectors.firstDayOnlyInput.addEventListener('change', () => {
    if (!canEditSettings()) {
      selectors.firstDayOnlyInput.checked = state.firstDayOnly;
      return;
    }
    state.firstDayOnly = selectors.firstDayOnlyInput.checked;
    if (state.firstDayOnly) selectors.changeDateInput.value = normalizeFirstDay(selectors.changeDateInput.value);
    saveState();
  });
  selectors.midpointYearInput.addEventListener('change', () => {
    if (!canViewSettings()) return;
    state.midpointYear = selectors.midpointYearInput.value;
    if (canEditSettings()) {
      state.requests = state.requests.map((request) => ({
        ...request,
        calculations: calculateRequest(request),
      }));
      saveState();
    }
    renderMidpoints();
    renderRequests();
    renderFormCalculations();
  });
  selectors.exportStructureBtn.addEventListener('click', exportOrgStructure);
  selectors.exportCsvBtn.addEventListener('click', exportCsv);
  selectors.closeDrawerBtn.addEventListener('click', closeDetails);
  selectors.drawer.addEventListener('click', (event) => {
    if (event.target === selectors.drawer) closeDetails();
  });
}

async function init() {
  await loadOrgData();
  state = loadState();
  applyTheme(localStorage.getItem(themeStorageKey));
  fillSelects();
  selectors.role.value = state.currentRole;
  selectors.highGradeInput.value = state.highGrade;
  selectors.largeRaiseThresholdInput.value = state.largeRaiseThreshold;
  selectors.firstDayOnlyInput.checked = state.firstDayOnly;
  selectors.midpointYearInput.value = state.midpointYear;
  renderOrgStructure();
  updateUserOptions();
  setDefaultFormValues();
  initEvents();
  renderRequests();
  renderDrafts();
  renderMidpoints();
}

init();
