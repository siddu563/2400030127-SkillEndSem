import React, { useState } from 'react';
import "./External.css";

const Arr = () => {
  const [emp, setEmp] = useState([
    { eid: 30127, ename: "siddu", esal: 100000 },
    { eid: 30128, ename: "pru", esal: 70000 },
    { eid: 30129, ename: "chandu", esal: 60000 },
    { eid: 30130, ename: "mahesh", esal: 67000 },
    { eid: 30131, ename: "naveen", esal: 88000 }
  ]);

  // extra states for inputs
  const [newEmp, setNewEmp] = useState({ eid: "", ename: "", esal: "" });
  const [deleteId, setDeleteId] = useState("");

  // add employee
  const addEmp = () => {
    if (newEmp.eid && newEmp.ename && newEmp.esal) {
      setEmp([...emp, { eid: Number(newEmp.eid), ename: newEmp.ename, esal: Number(newEmp.esal) }]);
      setNewEmp({ eid: "", ename: "", esal: "" });
    }
  };

  // delete employee
  const deleteEmp = () => {
    setEmp(emp.filter(e => e.eid !== Number(deleteId)));
    setDeleteId("");
  };

  return (
    <div>
      <table border={1} cellPadding={10} cellSpacing={10}>
        <thead>
          <tr>
            <th>eid</th>
            <th>ename</th>
            <th>esal</th>
          </tr>
        </thead>
        <tbody>
          {emp.map((element, index) => (
            <tr key={index}>
              <td>{element.eid}</td>
              <td>{element.ename}</td>
              <td>{element.esal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Add Employee</h3>
      <input
        placeholder="ID"
        value={newEmp.eid}
        onChange={e => setNewEmp({ ...newEmp, eid: e.target.value })}
      />
      <input
        placeholder="Name"
        value={newEmp.ename}
        onChange={e => setNewEmp({ ...newEmp, ename: e.target.value })}
      />
      <input
        placeholder="Salary"
        value={newEmp.esal}
        onChange={e => setNewEmp({ ...newEmp, esal: e.target.value })}
      />
      <button onClick={addEmp}>Add</button>

      <h3>Delete Employee</h3>
      <input
        placeholder="Enter ID"
        value={deleteId}
        onChange={e => setDeleteId(e.target.value)}
      />
      <button onClick={deleteEmp}>Delete</button>
    </div>
  );
};

export default Arr;