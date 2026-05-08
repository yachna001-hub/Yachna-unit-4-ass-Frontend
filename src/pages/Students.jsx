// pages/Students.jsx

export default function Students() {
  return (
    <div>
      <h1 className="title">Students</h1>

      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Attendance</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Yachna</td>
            <td>BCA</td>
            <td>90%</td>
            <td>Active</td>
          </tr>

          <tr>
            <td>Tanvi</td>
            <td>MCA</td>
            <td>78%</td>
            <td>Active</td>
          </tr>

          <tr>
            <td>Simran</td>
            <td>B.Tech</td>
            <td>65%</td>
            <td>Warning</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}