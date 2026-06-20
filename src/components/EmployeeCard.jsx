function EmployeeCard({ employee }) {
  return (
    <div className="card">
      <h3>{employee.name}</h3>

      <p>{employee.email}</p>

      <p>{employee.address.city}</p>
    </div>
  );
}

export default EmployeeCard;