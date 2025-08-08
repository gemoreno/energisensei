const mockSensorData = [
  { id: 1, device: 'Solar Panel 1', power: 1200, status: 'Active' },
  { id: 2, device: 'Wind Turbine A', power: 800, status: 'Inactive' },
  { id: 3, device: 'Battery Bank', power: 450, status: 'Charging' },
];

const Dashboard = () => {
  return (
    <div>
      <h1>EnergiSensei Dashboard</h1>
      <table>
        <thead>
          <tr>
            <td>Device</td>
            <td>Power</td>
            <td>Status</td>
          </tr>
        </thead>
        <tbody>
          {mockSensorData.map(({ id, device, power, status }) => (
            <tr key={id}>
              <td>{device}</td>
              <td>{power}</td>
              <td>{status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
