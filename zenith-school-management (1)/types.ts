
export enum UserRole {
  Student = 'student',
  Parent = 'parent',
  Teacher = 'teacher',
  Principal = 'principal',
  Admin = 'admin',
  Owner = 'owner',
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl: string;
}

export interface Student extends User {
  role: UserRole.Student;
  class: string;
  classId: string;
  parentId: string;
}

export interface Parent extends User {
  role: UserRole.Parent;
  childId: string;
}

export interface Teacher extends User {
  role: UserRole.Teacher;
  subject: string;
  classIds: string[];
}

export interface Principal extends User {
    role: UserRole.Principal;
}
export interface Admin extends User {
    role: UserRole.Admin;
}
export interface Owner extends User {
    role: UserRole.Owner;
}

export interface StaffMember extends User {
    role: UserRole.Teacher | UserRole.Admin | UserRole.Principal;
    subject?: string; // For teachers
}

export interface StaffAttendanceRecord {
  staffId: string;
  date: string;
  status: 'Present' | 'Absent' | 'On Leave';
}


export interface Course {
  id: string;
  name: string;
  teacherName: string;
  time: string;
}

export interface AttendanceRecord {
  date: string;
  status: 'Present' | 'Absent' | 'Late';
}

export interface Mark {
  subject: string;
  score: number;
  maxScore: number;
  grade: string;
}

export interface TimetableEntry {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  periods: {
    time: string;
    subject: string;
    teacher: string;
  }[];
}

export interface Homework {
    id: string;
    title: string;
    subject: string;
    assignedDate: string;
    dueDate: string;
    description: string;
    status: 'Pending' | 'Submitted' | 'Graded';
}

export interface Notice {
    id: string;
    title: string;
    date: string;
    content: string;
    type: 'Event' | 'Notice';
    forRoles: UserRole[];
}

export interface LeaveApplication {
    id:string;
    studentId: string;
    studentName: string;
    class: string;
    fromDate: string;
    toDate: string;
    reason: string;
    status: 'Pending' | 'Approved' | 'Rejected';
}

export interface StudentCardInfo {
    studentId: string;
    name: string;
    class: string;
    dob: string;
    bloodGroup: string;
    parentName: string;
    address: string;
    phone: string;
    avatarUrl: string;
}

export interface TeacherStatus {
    teacherId: string;
    teacherName: string;
    status: 'In Lecture' | 'Free' | 'On Leave';
    location: string;
}

export interface Duty {
    id: string;
    teacherId: string;
    teacherName: string;
    description: string;
    date: string;
}

export interface ClassReport {
    classId: string;
    className: string;
    averageScore: number;
    attendanceRate: number;
    topPerformer: {
        name: string;
        score: number;
    };
}

export interface Expense {
    id: string;
    item: string;
    category: 'Utilities' | 'Supplies' | 'Maintenance' | 'Salaries';
    amount: number;
    date: string;
}

export interface Fee {
    id: string;
    studentId: string;
    studentName: string;
    amount: number;
    dueDate: string;
    status: 'Paid' | 'Pending' | 'Overdue';
}

export interface Proposal {
    id: string;
    teacherId: string;
    teacherName: string;
    title: string;
    content: string;
    date: string;
    status: 'Pending' | 'Reviewed';
}

export interface TeacherPerformance {
    teacherId: string;
    teacherName: string;
    subject: string;
    averageStudentScore: number;
    classesTaught: number;
    passRate: number;
}
