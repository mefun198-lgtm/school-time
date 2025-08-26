
import React, { useState, useEffect } from 'react';
import { api } from '../../services/mockApi';
import { Expense, Fee, Student } from '../../types';
import { CloseIcon, MoneyIcon } from '../icons';

const AddFeeModal: React.FC<{ students: Student[]; onClose: () => void; onFeeAdded: (fee: Fee) => void; }> = ({ students, onClose, onFeeAdded }) => {
    const [studentId, setStudentId] = useState(students[0]?.id || '');
    const [amount, setAmount] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const studentName = students.find(s => s.id === studentId)?.name || 'N/A';
        const newFeeData = { studentId, studentName, amount: Number(amount), dueDate, status: 'Pending' as 'Pending' };
        const created = await api.addFee(newFeeData);
        onFeeAdded(created);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold text-gray-800">Add New Fee</h3><button onClick={onClose}><CloseIcon className="w-6 h-6 text-gray-500" /></button></div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div><label>Student</label><select value={studentId} onChange={e => setStudentId(e.target.value)} className="w-full mt-1 rounded-md border-gray-300">{students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
                    <div><label>Amount</label><input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full mt-1 rounded-md border-gray-300" required /></div>
                    <div><label>Due Date</label><input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full mt-1 rounded-md border-gray-300" required /></div>
                    <div className="flex justify-end space-x-2 pt-2"><button type="button" onClick={onClose} className="bg-gray-200 px-4 py-2 rounded-lg">Cancel</button><button type="submit" className="bg-brand-500 text-white px-4 py-2 rounded-lg">Add Fee</button></div>
                </form>
            </div>
        </div>
    );
};

const AddExpenseModal: React.FC<{ onClose: () => void; onExpenseAdded: (exp: Expense) => void; }> = ({ onClose, onExpenseAdded }) => {
    const [item, setItem] = useState('');
    const [category, setCategory] = useState<'Utilities' | 'Supplies' | 'Maintenance' | 'Salaries'>('Supplies');
    const [amount, setAmount] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const newExpenseData = { item, category, amount: Number(amount), date: new Date().toISOString().split('T')[0] };
        const created = await api.addExpense(newExpenseData);
        onExpenseAdded(created);
        onClose();
    };
    
    return (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold text-gray-800">Add New Expense</h3><button onClick={onClose}><CloseIcon className="w-6 h-6 text-gray-500" /></button></div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div><label>Item/Description</label><input type="text" value={item} onChange={e => setItem(e.target.value)} className="w-full mt-1 rounded-md border-gray-300" required /></div>
                    <div><label>Category</label><select value={category} onChange={e => setCategory(e.target.value as any)} className="w-full mt-1 rounded-md border-gray-300">{['Utilities', 'Supplies', 'Maintenance', 'Salaries'].map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                    <div><label>Amount</label><input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="w-full mt-1 rounded-md border-gray-300" required /></div>
                    <div className="flex justify-end space-x-2 pt-2"><button type="button" onClick={onClose} className="bg-gray-200 px-4 py-2 rounded-lg">Cancel</button><button type="submit" className="bg-brand-500 text-white px-4 py-2 rounded-lg">Add Expense</button></div>
                </form>
            </div>
        </div>
    );
};

const Financials: React.FC = () => {
    const [tab, setTab] = useState<'fees' | 'expenses'>('fees');
    const [fees, setFees] = useState<Fee[]>([]);
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFeeModalOpen, setFeeModalOpen] = useState(false);
    const [isExpenseModalOpen, setExpenseModalOpen] = useState(false);

    useEffect(() => {
        setLoading(true);
        Promise.all([
            api.getFinancials(),
            api.getAllStudents()
        ]).then(([financialData, studentData]) => {
            setFees(financialData.fees);
            setExpenses(financialData.expenses);
            setStudents(studentData);
            setLoading(false);
        });
    }, []);
    
    const getStatusColor = (status: Fee['status']) => {
        switch (status) {
            case 'Paid': return 'bg-green-100 text-green-800';
            case 'Pending': return 'bg-yellow-100 text-yellow-800';
            case 'Overdue': return 'bg-red-100 text-red-800';
        }
    };

    if (loading) {
        return <div className="text-center p-8">Loading financials...</div>;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                 <h2 className="text-3xl font-bold text-gray-800">Financials</h2>
                 <div>
                    {tab === 'fees' && <button onClick={() => setFeeModalOpen(true)} className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold flex items-center space-x-2"><MoneyIcon className="w-5 h-5" /><span>Add Fee</span></button>}
                    {tab === 'expenses' && <button onClick={() => setExpenseModalOpen(true)} className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold flex items-center space-x-2"><MoneyIcon className="w-5 h-5" /><span>Add Expense</span></button>}
                 </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
                 <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        <button onClick={() => setTab('fees')} className={`${tab === 'fees' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Student Fees</button>
                        <button onClick={() => setTab('expenses')} className={`${tab === 'expenses' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>School Expenses</button>
                    </nav>
                </div>
                <div className="mt-6 overflow-x-auto">
                    {tab === 'fees' ? (
                        <table className="w-full text-left">
                            <thead className="bg-gray-100"><tr><th className="p-3">Student</th><th className="p-3">Amount</th><th className="p-3">Due Date</th><th className="p-3">Status</th></tr></thead>
                            <tbody>{fees.map(fee => (<tr key={fee.id} className="border-b"><td className="p-3 font-medium">{fee.studentName}</td><td className="p-3">${fee.amount.toLocaleString()}</td><td className="p-3">{fee.dueDate}</td><td className="p-3"><span className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusColor(fee.status)}`}>{fee.status}</span></td></tr>))}</tbody>
                        </table>
                    ) : (
                         <table className="w-full text-left">
                            <thead className="bg-gray-100"><tr><th className="p-3">Date</th><th className="p-3">Item</th><th className="p-3">Category</th><th className="p-3">Amount</th></tr></thead>
                            <tbody>{expenses.map(exp => (<tr key={exp.id} className="border-b"><td className="p-3">{exp.date}</td><td className="p-3 font-medium">{exp.item}</td><td className="p-3">{exp.category}</td><td className="p-3 font-semibold text-red-600">${exp.amount.toLocaleString()}</td></tr>))}</tbody>
                        </table>
                    )}
                </div>
            </div>
            {isFeeModalOpen && <AddFeeModal students={students} onClose={() => setFeeModalOpen(false)} onFeeAdded={(fee) => setFees(prev => [fee, ...prev])} />}
            {isExpenseModalOpen && <AddExpenseModal onClose={() => setExpenseModalOpen(false)} onExpenseAdded={(exp) => setExpenses(prev => [exp, ...prev])} />}
        </div>
    );
};

export default Financials;
