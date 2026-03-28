// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private
const getStats = async (req, res) => {
  try {
    const stats = {
      totalLeads: 248,
      totalTasks: 57,
      totalUsers: 34,
      revenue: 94200,
    };
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get leads
// @route   GET /api/dashboard/leads
// @access  Private
const getLeads = async (req, res) => {
  try {
    const leads = [
      { id: 1, name: 'Priya Sharma', company: 'TechNova Pvt Ltd', email: 'priya@technova.in', status: 'Hot', value: '₹2,40,000', date: '2024-01-15' },
      { id: 2, name: 'Arjun Mehta', company: 'Infosync Solutions', email: 'arjun@infosync.com', status: 'Warm', value: '₹1,80,000', date: '2024-01-14' },
      { id: 3, name: 'Kavya Reddy', company: 'Zephyr Analytics', email: 'kavya@zephyr.io', status: 'Cold', value: '₹95,000', date: '2024-01-13' },
      { id: 4, name: 'Rohan Gupta', company: 'CloudBridge Tech', email: 'rohan@cloudbridge.co', status: 'Hot', value: '₹3,20,000', date: '2024-01-12' },
      { id: 5, name: 'Sneha Patel', company: 'DataSpark Labs', email: 'sneha@dataspark.in', status: 'Warm', value: '₹1,50,000', date: '2024-01-11' },
      { id: 6, name: 'Vikram Nair', company: 'Horizon Digital', email: 'vikram@horizond.com', status: 'Cold', value: '₹75,000', date: '2024-01-10' },
    ];
    res.status(200).json({ success: true, data: leads });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get tasks
// @route   GET /api/dashboard/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    const tasks = [
      { id: 1, title: 'Follow up with TechNova lead', priority: 'High', status: 'Pending', assignee: 'Ananya K.', due: '2024-01-20' },
      { id: 2, title: 'Prepare Q1 sales report', priority: 'High', status: 'In Progress', assignee: 'Rahul M.', due: '2024-01-18' },
      { id: 3, title: 'Update CRM pipeline data', priority: 'Medium', status: 'Completed', assignee: 'Priya S.', due: '2024-01-17' },
      { id: 4, title: 'Schedule product demo for CloudBridge', priority: 'High', status: 'Pending', assignee: 'Vikram N.', due: '2024-01-22' },
      { id: 5, title: 'Review onboarding documents', priority: 'Low', status: 'In Progress', assignee: 'Sneha P.', due: '2024-01-25' },
      { id: 6, title: 'Send invoices for December', priority: 'Medium', status: 'Completed', assignee: 'Arjun M.', due: '2024-01-15' },
    ];
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get users
// @route   GET /api/dashboard/users
// @access  Private
const getUsers = async (req, res) => {
  try {
    const users = [
      { id: 1, name: 'Ananya Krishnan', email: 'ananya@company.com', role: 'Sales Manager', status: 'Active', joined: '2023-06-01' },
      { id: 2, name: 'Rahul Mishra', email: 'rahul@company.com', role: 'Developer', status: 'Active', joined: '2023-07-15' },
      { id: 3, name: 'Priya Singh', email: 'priya@company.com', role: 'Designer', status: 'Active', joined: '2023-08-20' },
      { id: 4, name: 'Karan Joshi', email: 'karan@company.com', role: 'Marketing', status: 'Inactive', joined: '2023-05-10' },
      { id: 5, name: 'Neha Verma', email: 'neha@company.com', role: 'Support', status: 'Active', joined: '2023-09-05' },
      { id: 6, name: 'Suresh Babu', email: 'suresh@company.com', role: 'Finance', status: 'Active', joined: '2023-04-22' },
    ];
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getStats, getLeads, getTasks, getUsers };
