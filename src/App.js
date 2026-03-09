import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import studentsData from "./data";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {

  const [students, setStudents] = useState(studentsData);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {

    setTimeout(() => {
      setLoading(false);
    }, 1500);

  }, []);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email");
      return;
    }

    if (editIndex !== null) {

      const updatedStudents = [...students];
      updatedStudents[editIndex] = formData;

      setStudents(updatedStudents);

      alert("Student updated successfully");

      setEditIndex(null);

    } else {

      setStudents([...students, formData]);

      alert("Student added successfully");

    }

    setFormData({
      name: "",
      email: "",
      age: ""
    });

  };

  const handleDelete = (index) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

      const newStudents = students.filter((_, i) => i !== index);

      setStudents(newStudents);

      alert("Student deleted successfully");

    }

  };

  const handleEdit = (index) => {

    setFormData(students[index]);

    setEditIndex(index);

  };

  const downloadExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const fileData = new Blob([excelBuffer], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    saveAs(fileData, "Students.xlsx");

  };

  if (loading) {

    return (
      <h2 style={{ textAlign: "center", marginTop: "100px" }}>
        Loading students...
      </h2>
    );

  }

  return (

    <div>

      <h1 style={{ textAlign: "center" }}>Students Table</h1>

      <div
        style={{
          border: "2px solid black",
          padding: "25px",
          margin: "20px auto",
          borderRadius: "10px",
          width: "50%"
        }}
      >

        <StudentForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          editIndex={editIndex}
        />

        <StudentTable
          students={students}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />

        <div style={{ textAlign: "center", marginTop: "20px" }}>

          <button onClick={downloadExcel}>
            Download Excel
          </button>

        </div>

      </div>

    </div>

  );

}

export default App;