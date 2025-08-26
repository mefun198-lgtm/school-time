
import { UserRole, type User, type Student, type Parent, type Teacher, type Principal, type Admin, type Owner, type AttendanceRecord, type Mark, type TimetableEntry, type Homework, type Notice, type LeaveApplication, type StudentCardInfo, type StaffMember, type ClassReport, type TeacherStatus, type Duty, type Expense, type Fee, StaffAttendanceRecord, Proposal, TeacherPerformance } from '../types';

let users: {
  [key in UserRole]: (Student | Parent | Teacher | Principal | Admin | Owner)[];
} = {
  [UserRole.Student]: [
    { id: 'stu-01', name: 'Alex Johnson', role: UserRole.Student, class: '10-A', classId: '10A', parentId: 'par-01', avatarUrl: 'https://picsum.photos/seed/alex/100/100' },
    { id: 'stu-02', name: 'Maria Garcia', role: UserRole.Student, class: '10-A', classId: '10A', parentId: 'par-02', avatarUrl: 'https://picsum.photos/seed/maria/100/100' },
    { id: 'stu-03', name: 'Chen Wei', role: UserRole.Student, class: '10-A', classId: '10A', parentId: 'par-03', avatarUrl: 'https://picsum.photos/seed/chen/100/100' },
  ],
  [UserRole.Parent]: [
    { id: 'par-01', name: 'Sarah Johnson', role: UserRole.Parent, childId: 'stu-01', avatarUrl: 'https://picsum.photos/seed/sarah/100/100' },
    { id: 'par-02', name: 'Carlos Garcia', role: UserRole.Parent, childId: 'stu-02', avatarUrl: 'https://picsum.photos/seed/carlos/100/100' },
    { id: 'par-03', name: 'Li Wei', role: UserRole.Parent, childId: 'stu-03', avatarUrl: 'https://picsum.photos/seed/li/100/100' },
  ],
  [UserRole.Teacher]: [
    { id: 'tea-01', name: 'David Lee', role: UserRole.Teacher, subject: 'Mathematics', classIds: ['10A'], avatarUrl: 'https://picsum.photos/seed/david/100/100' },
    { id: 'tea-02', name: 'Jane Smith', role: UserRole.Teacher, subject: 'English', classIds: ['10A', '9B'], avatarUrl: 'https://picsum.photos/seed/jane/100/100' },
  ],
  [UserRole.Principal]: [
    { id: 'pri-01', name: 'Dr. Emily Carter', role: UserRole.Principal, avatarUrl: 'https://picsum.photos/seed/emily/100/100' },
  ],
  [UserRole.Admin]: [
    { id: 'adm-01', name: 'Michael Chen', role: UserRole.Admin, avatarUrl: 'https://picsum.photos/seed/michael/100/100' },
  ],
  [UserRole.Owner]: [
    { id: 'own-01', name: 'Jessica Rodriguez', role: UserRole.Owner, avatarUrl: 'https://picsum.photos/seed/jessica/100/100' },
  ],
};

const attendanceData: Record<string, AttendanceRecord[]> = {
  'stu-01': [ { date: '2023-10-01', status: 'Present' }, { date: '2023-10-02', status: 'Present' }, { date: '2023-10-03', status: 'Absent' }, { date: '2023-10-04', status: 'Present' }, { date: '2023-10-05', status: 'Late' } ],
  'stu-02': [ { date: '2023-10-01', status: 'Present' }, { date: '2023-10-02', status: 'Present' }, { date: '2023-10-03', status: 'Present' }, { date: '2023-10-04', status: 'Present' }, { date: '2023-10-05', status: 'Present' } ],
  'stu-03': [ { date: '2023-10-01', status: 'Present' }, { date: '2023-10-02', status: 'Late' }, { date: '2023-10-03', status: 'Absent' }, { date: '2023-10-04', status: 'Present' }, { date: '2023-10-05', status: 'Present' } ],
};

const marksData: Record<string, Mark[]> = {
  'stu-01': [ { subject: 'Mathematics', score: 85, maxScore: 100, grade: 'A' }, { subject: 'Science', score: 92, maxScore: 100, grade: 'A+' }, { subject: 'History', score: 78, maxScore: 100, grade: 'B+' }, { subject: 'English', score: 88, maxScore: 100, grade: 'A' }, { subject: 'Art', score: 95, maxScore: 100, grade: 'A+' } ],
  'stu-02': [ { subject: 'Mathematics', score: 95, maxScore: 100, grade: 'A+' }, { subject: 'Science', score: 89, maxScore: 100, grade: 'A' }, { subject: 'History', score: 91, maxScore: 100, grade: 'A+' }, { subject: 'English', score: 94, maxScore: 100, grade: 'A+' }, { subject: 'Art', score: 88, maxScore: 100, grade: 'A' } ],
  'stu-03': [ { subject: 'Mathematics', score: 72, maxScore: 100, grade: 'B' }, { subject: 'Science', score: 65, maxScore: 100, grade: 'C+' }, { subject: 'History', score: 80, maxScore: 100, grade: 'A-' }, { subject: 'English', score: 75, maxScore: 100, grade: 'B' }, { subject: 'Art', score: 82, maxScore: 100, grade: 'A-' } ],
};

let timetableData: Record<string, TimetableEntry[]> = {
  '10A': [
    { day: 'Monday', periods: [{ time: '09:00', subject: 'Mathematics', teacher: 'David Lee' }, { time: '10:00', subject: 'Science', teacher: 'Maria Garcia' }] },
    { day: 'Tuesday', periods: [{ time: '09:00', subject: 'English', teacher: 'Jane Smith' }, { time: '10:00', subject: 'History', teacher: 'Susan Clark' }] },
    { day: 'Wednesday', periods: [{ time: '09:00', subject: 'Mathematics', teacher: 'David Lee' }, { time: '10:00', subject: 'Art', teacher: 'Robert Brown' }] },
    { day: 'Thursday', periods: [{ time: '09:00', subject: 'Science', teacher: 'Maria Garcia' }, { time: '10:00', subject: 'English', teacher: 'Jane Smith' }] },
    { day: 'Friday', periods: [{ time: '09:00', subject: 'History', teacher: 'Susan Clark' }, { time: '10:00', subject: 'Physical Ed.', teacher: 'Chris Green' }] },
  ],
};

let homeworkData: Record<string, Homework[]> = {
  '10A': [
    { id: 'hw-01', title: 'Algebra Chapter 5', subject: 'Mathematics', assignedDate: '2023-10-20', dueDate: '2023-10-27', description: 'Complete all exercises from Chapter 5.', status: 'Pending' },
    { id: 'hw-02', title: 'Essay on Romeo & Juliet', subject: 'English', assignedDate: '2023-10-18', dueDate: '2023-10-25', description: 'Write a 500-word essay on the theme of fate.', status: 'Submitted' },
  ],
};

let noticesData: Notice[] = [
  { id: 'not-01', title: 'Annual Sports Day', date: '2023-10-30', content: 'The annual sports day will be held on the main school ground. All students are requested to participate.', type: 'Event', forRoles: [UserRole.Student, UserRole.Parent, UserRole.Teacher] },
  { id: 'not-02', title: 'Parent-Teacher Meeting', date: '2023-11-05', content: 'A parent-teacher meeting is scheduled to discuss the half-yearly progress of students.', type: 'Notice', forRoles: [UserRole.Parent, UserRole.Teacher] },
  { id: 'not-03', title: 'Staff Meeting', date: '2023-10-25', content: 'A mandatory staff meeting will be held in the auditorium at 2:00 PM.', type: 'Notice', forRoles: [UserRole.Teacher, UserRole.Principal, UserRole.Admin] },
];

let leaveApplicationsData: LeaveApplication[] = [
  { id: 'leave-01', studentId: 'stu-01', studentName: 'Alex Johnson', class: '10-A', fromDate: '2023-10-10', toDate: '2023-10-11', reason: 'Family function.', status: 'Approved' },
  { id: 'leave-02', studentId: 'stu-03', studentName: 'Chen Wei', class: '10-A', fromDate: '2023-11-12', toDate: '2023-11-13', reason: 'Medical appointment.', status: 'Pending' }
];

const studentCardData: Record<string, StudentCardInfo> = {
  'stu-01': { studentId: 'S-001', name: 'Alex Johnson', class: '10-A', dob: '2008-05-15', bloodGroup: 'O+', parentName: 'Sarah Johnson', address: '123 Maple Street', phone: '555-0101', avatarUrl: 'https://picsum.photos/seed/alex/100/100' },
  'stu-02': { studentId: 'S-002', name: 'Maria Garcia', class: '10-A', dob: '2008-07-22', bloodGroup: 'A+', parentName: 'Carlos Garcia', address: '456 Oak Avenue', phone: '555-0102', avatarUrl: 'https://picsum.photos/seed/maria/100/100' },
  'stu-03': { studentId: 'S-003', name: 'Chen Wei', class: '10-A', dob: '2008-03-10', bloodGroup: 'B-', parentName: 'Li Wei', address: '789 Pine Lane', phone: '555-0103', avatarUrl: 'https://picsum.photos/seed/chen/100/100' },
};

const staffMembersData: StaffMember[] = [
    ...(users[UserRole.Teacher] as Teacher[]),
    ...(users[UserRole.Principal] as Principal[]),
    ...(users[UserRole.Admin] as Admin[]),
];

const teacherStatusData: TeacherStatus[] = [
    { teacherId: 'tea-01', teacherName: 'David Lee', status: 'In Lecture', location: 'Room 101' },
    { teacherId: 'tea-02', teacherName: 'Jane Smith', status: 'Free', location: 'Staff Room' },
];

let dutiesData: Duty[] = [
    { id: 'duty-01', teacherId: 'tea-02', teacherName: 'Jane Smith', description: 'Lunch Duty - Cafeteria', date: '2023-11-15'}
];

const classReportsData: ClassReport[] = [
    { classId: '10A', className: '10-A', averageScore: 85.5, attendanceRate: 95, topPerformer: { name: 'Maria Garcia', score: 98 } },
    { classId: '9B', className: '9-B', averageScore: 81.2, attendanceRate: 92, topPerformer: { name: 'Kevin Brown', score: 95 } },
];

let expensesData: Expense[] = [
    {id: 'exp-01', item: 'Electricity Bill', category: 'Utilities', amount: 500, date: '2023-10-28'},
    {id: 'exp-02', item: 'Stationery Supplies', category: 'Supplies', amount: 250, date: '2023-10-25'},
    {id: 'exp-03', item: 'Window Repair', category: 'Maintenance', amount: 150, date: '2023-10-22'},
];

let feesData: Fee[] = [
    { id: 'fee-01', studentId: 'stu-01', studentName: 'Alex Johnson', amount: 1200, dueDate: '2023-11-10', status: 'Paid' },
    { id: 'fee-02', studentId: 'stu-02', studentName: 'Maria Garcia', amount: 1200, dueDate: '2023-11-10', status: 'Pending' },
    { id: 'fee-03', studentId: 'stu-03', studentName: 'Chen Wei', amount: 1200, dueDate: '2023-10-10', status: 'Overdue' },
];

const staffAttendanceData: StaffAttendanceRecord[] = [
    { staffId: 'tea-01', date: '2023-11-01', status: 'Present' },
    { staffId: 'tea-02', date: '2023-11-01', status: 'Present' },
    { staffId: 'adm-01', date: '2023-11-01', status: 'On Leave' },
];

let proposalsData: Proposal[] = [
    { id: 'prop-01', teacherId: 'tea-01', teacherName: 'David Lee', title: 'New Math Club', content: 'Proposing a new after-school club for advanced math students.', date: '2023-11-02', status: 'Pending' }
];

const teacherPerformanceData: TeacherPerformance[] = [
    { teacherId: 'tea-01', teacherName: 'David Lee', subject: 'Mathematics', averageStudentScore: 88, classesTaught: 1, passRate: 100 },
    { teacherId: 'tea-02', teacherName: 'Jane Smith', subject: 'English', averageStudentScore: 91, classesTaught: 2, passRate: 100 },
];

// Simulate API delay
const fakeFetch = <T,>(data: T): Promise<T> => 
  new Promise(resolve => setTimeout(() => resolve(JSON.parse(JSON.stringify(data))), 500));

export const api = {
  getUsersByRole: (role: UserRole): Promise<User[]> => fakeFetch(users[role] as User[]),
  
  getAttendance: (studentId: string) => fakeFetch(attendanceData[studentId] || []),
  
  getMarks: (studentId: string) => fakeFetch(marksData[studentId] || []),

  getTimetable: (classId: string) => fakeFetch(timetableData[classId] || []),
  
  getStudentForParent: async (parentId: string): Promise<Student | undefined> => {
    const parent = (users[UserRole.Parent] as Parent[]).find(p => p.id === parentId);
    if (parent) {
      const student = (users[UserRole.Student] as Student[]).find(s => s.id === parent.childId);
      return fakeFetch(student);
    }
    return fakeFetch(undefined);
  },

  getStudentById: async (studentId: string): Promise<Student | undefined> => {
      const student = (users[UserRole.Student] as Student[]).find(s => s.id === studentId);
      return fakeFetch(student);
  },
  
  getHomework: (classId: string) => fakeFetch(homeworkData[classId] || []),
  
  createAssignment: (classId: string, assignment: Omit<Homework, 'id' | 'status'>) => {
    const newAssignment: Homework = {
        ...assignment,
        id: `hw-${Date.now()}`,
        status: 'Pending',
    };
    if (!homeworkData[classId]) {
        homeworkData[classId] = [];
    }
    homeworkData[classId].push(newAssignment);
    return fakeFetch(newAssignment);
  },

  getNotices: (userRole: UserRole) => fakeFetch(noticesData.filter(n => n.forRoles.includes(userRole)).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())),

  getStudentCardInfo: (studentId: string) => fakeFetch(studentCardData[studentId]),

  getLeaveApplications: (studentId: string) => fakeFetch(leaveApplicationsData.filter(app => app.studentId === studentId)),
  
  getAllLeaveApplications: () => fakeFetch(leaveApplicationsData),

  updateLeaveApplicationStatus: (id: string, status: 'Approved' | 'Rejected') => {
      const appIndex = leaveApplicationsData.findIndex(app => app.id === id);
      if (appIndex > -1) {
          leaveApplicationsData[appIndex].status = status;
          return fakeFetch(leaveApplicationsData[appIndex]);
      }
      return fakeFetch(null);
  },

  createLeaveApplication: (application: Omit<LeaveApplication, 'id' | 'status'>) => {
      const student = users[UserRole.Student].find(s => s.id === application.studentId) as Student;
      const newApplication: LeaveApplication = {
          ...application,
          id: `leave-${Date.now()}`,
          status: 'Pending',
          class: student?.class || 'N/A'
      };
      leaveApplicationsData.push(newApplication);
      return fakeFetch(newApplication);
  },

  getStudentsByClass: (classId: string) => {
    const studentsInClass = (users[UserRole.Student] as Student[]).filter(s => s.classId === classId);
    return fakeFetch(studentsInClass);
  },

  submitAttendance: (classId: string, records: { studentId: string, status: 'Present' | 'Absent' | 'Late'}[]) => {
      console.log(`Submitting attendance for class ${classId}:`, records);
      return fakeFetch({ success: true, message: 'Attendance submitted!'});
  },

  submitMarks: (classId: string, subject: string, records: { studentId: string, score: number }[]) => {
      console.log(`Submitting marks for class ${classId}, subject ${subject}:`, records);
       return fakeFetch({ success: true, message: 'Marks submitted!'});
  },

  // Teacher APIs
  getTeacherTimetable: (teacherId: string) => {
    const teacherName = (users[UserRole.Teacher].find(t => t.id === teacherId) as Teacher)?.name;
    if (!teacherName) return fakeFetch([]);

    const personalTimetable: TimetableEntry[] = [];
    Object.values(timetableData).forEach(classTimetable => {
        classTimetable.forEach(dayEntry => {
            const personalPeriods = dayEntry.periods.filter(p => p.teacher === teacherName);
            if (personalPeriods.length > 0) {
                let day = personalTimetable.find(d => d.day === dayEntry.day);
                if (!day) {
                    day = { day: dayEntry.day, periods: [] };
                    personalTimetable.push(day);
                }
                day.periods.push(...personalPeriods);
            }
        });
    });
    return fakeFetch(personalTimetable);
  },
  sendTeacherReport: (report: Omit<Proposal, 'id' | 'status'>) => {
      const newReport: Proposal = { ...report, id: `prop-${Date.now()}`, status: 'Pending' };
      proposalsData.push(newReport);
      console.log("Report sent to principal:", newReport);
      return fakeFetch({ success: true, message: 'Report sent successfully!' });
  },

  // Principal APIs
  getTeacherStatuses: () => fakeFetch(teacherStatusData),
  getDuties: () => fakeFetch(dutiesData),
  assignDuty: (duty: Omit<Duty, 'id'>) => {
      const newDuty = {...duty, id: `duty-${Date.now()}`};
      dutiesData.push(newDuty);
      return fakeFetch(newDuty);
  },
  getClassReports: () => fakeFetch(classReportsData),
  getTeacherPerformanceReports: () => fakeFetch(teacherPerformanceData),

  // Admin APIs
  getAllStudents: () => fakeFetch(users[UserRole.Student] as Student[]),
  getAllTeachers: () => fakeFetch(users[UserRole.Teacher] as Teacher[]),
  addStudent: (studentData: Omit<Student, 'id' | 'role' | 'avatarUrl'>) => {
      const newStudent: Student = {
          ...studentData,
          id: `stu-${Date.now()}`,
          role: UserRole.Student,
          avatarUrl: `https://picsum.photos/seed/${studentData.name.split(' ')[0]}/100/100`
      }
      users[UserRole.Student].push(newStudent);
      return fakeFetch(newStudent);
  },
  addTeacher: (teacherData: Omit<Teacher, 'id' | 'role' | 'avatarUrl'>) => {
     const newTeacher: Teacher = {
          ...teacherData,
          id: `tea-${Date.now()}`,
          role: UserRole.Teacher,
          avatarUrl: `https://picsum.photos/seed/${teacherData.name.split(' ')[0]}/100/100`
      }
      users[UserRole.Teacher].push(newTeacher);
      staffMembersData.push(newTeacher);
      return fakeFetch(newTeacher);
  },
  createNotice: (noticeData: Omit<Notice, 'id'>) => {
      const newNotice = { ...noticeData, id: `not-${Date.now()}` };
      noticesData.push(newNotice);
      return fakeFetch(newNotice);
  },
  getFinancials: () => fakeFetch({expenses: expensesData, fees: feesData}),
  addFee: (feeData: Omit<Fee, 'id'>) => {
      const newFee = { ...feeData, id: `fee-${Date.now()}` };
      feesData.push(newFee);
      return fakeFetch(newFee);
  },
  addExpense: (expenseData: Omit<Expense, 'id'>) => {
      const newExpense = { ...expenseData, id: `exp-${Date.now()}` };
      expensesData.push(newExpense);
      return fakeFetch(newExpense);
  },
  getStaff: () => fakeFetch(staffMembersData),
  getStaffAttendance: () => fakeFetch(staffAttendanceData),
  submitStaffAttendance: (records: {staffId: string, status: 'Present' | 'Absent' | 'On Leave'}[]) => {
      console.log('Submitting staff attendance:', records);
      return fakeFetch({ success: true, message: 'Staff attendance recorded!' });
  },
  updateTimetableEntry: (classId: string, day: string, time: string, newPeriod: { subject: string, teacher: string }) => {
      const classTimetable = timetableData[classId];
      const dayEntry = classTimetable.find(d => d.day === day);
      if (dayEntry) {
          const periodIndex = dayEntry.periods.findIndex(p => p.time === time);
          if (periodIndex > -1) {
              dayEntry.periods[periodIndex] = { ...newPeriod, time };
          }
      }
      return fakeFetch({ success: true, message: 'Timetable updated!' });
  },

  // Owner API
  getSchoolAnalytics: () => fakeFetch({
      totalStudents: users[UserRole.Student].length,
      totalStaff: staffMembersData.length,
      totalIncome: feesData.filter(f => f.status === 'Paid').reduce((sum, f) => sum + f.amount, 0),
      totalExpenses: expensesData.reduce((sum, e) => sum + e.amount, 0),
      studentAttendance: 94, // overall percentage
      averageScore: 84.3, // overall
  })
};
