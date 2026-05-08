// pages/Dashboard.jsx

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const data = [
  { month: "Jan", students: 40 },
  { month: "Feb", students: 60 },
  { month: "Mar", students: 90 },
  { month: "Apr", students: 75 },
  { month: "May", students: 120 },
];

const pieData = [
  { name: "Passed", value: 80 },
  { name: "Failed", value: 20 },
];

const COLORS = ["#00C49F", "#FF4D4F"];

export default function Dashboard() {
  return (
    <div>
      <h1 className="title">Student Dashboard</h1>

      {/* Cards */}
      <div className="cards">
        <div className="card">
          <h2>1200</h2>
          <p>Total Students</p>
        </div>

        <div className="card">
          <h2>85%</h2>
          <p>Attendance</p>
        </div>

        <div className="card">
          <h2>32</h2>
          <p>Courses</p>
        </div>

        <div className="card">
          <h2>18</h2>
          <p>Teachers</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts">

        <div className="chart-box">
          <h3>Student Growth</h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="students"
                stroke="#4f46e5"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Result Overview</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}