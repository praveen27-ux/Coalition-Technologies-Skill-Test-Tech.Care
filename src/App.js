import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./App.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const PatientCard = ({ patient, onClick, selected }) => {
  return (
    <div
      onClick={() => onClick(patient)}
      style={{
        border: selected ? "1px solid #01F0D0" : "1px solid transparent",
        borderLeft: selected ? "5px solid #01F0D0" : "5px solid transparent",
        backgroundColor: selected ? "#F0F9F8" : "transparent",
        padding: "8px 12px",
        margin: "4px 0",
        cursor: "pointer",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        minHeight: "70px",
        width: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <img
        src={patient.profile_picture}
        alt={patient.name}
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          marginRight: "12px",
          flexShrink: 0,
          objectFit: "cover",
        }}
      />
      <div style={{ minWidth: 0 }}>
        <h3
          style={{
            fontSize: "16px",
            margin: 0,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {patient.name}
        </h3>
        <p style={{ margin: 0, whiteSpace: "nowrap" }}>Gender: {patient.gender}</p>
        <p style={{ margin: 0, whiteSpace: "nowrap" }}>Age: {patient.age}</p>
      </div>
    </div>
  );
};

const PatientDetails = ({ selectedPatient }) => {
  if (!selectedPatient) {
    return (
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          padding: "20px",
          backgroundColor: "#fff",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          margin: "20px auto",
          textAlign: "center",
          color: "#777",
        }}
      >
        Select a patient to view details
      </div>
    );
  }

  const {
    name,
    gender,
    date_of_birth,
    profile_picture,
    phone_number,
    emergency_contact,
  } = selectedPatient;
  let formattedDate = "N/A";
  if (date_of_birth) {
    const parts = date_of_birth.split("-").map(Number);
    const birthDate =
      parts.length === 3
        ? new Date(parts[0], parts[1] - 1, parts[2])
        : new Date(date_of_birth);

    if (!Number.isNaN(birthDate.getTime())) {
      formattedDate = new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "2-digit",
        year: "numeric",
      }).format(birthDate);
    } else {
      formattedDate = date_of_birth;
    }
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        width: "100%",
        padding: "20px",
        backgroundColor: "#fff",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        margin: "20px auto",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <img
          src={profile_picture}
          alt={name}
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            marginBottom: "10px",
          }}
        />
        <h2 style={{ color: "#333" }}>{name}</h2>
      </div>

      <div style={{ lineHeight: "1.8", fontSize: "14px", color: "#555" }}>
        {/* Date of Birth */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "10px",
            marginLeft: "10px",
          }}
        >
          <img
            src="https://img.icons8.com/ios/50/000000/calendar.png"
            alt="Date of Birth"
            style={{ width: "20px", height: "20px", marginRight: "20px" }}
          />
          <p style={{ margin: 0 }}>
            <strong>Date of Birth:</strong>
            <br />
            {formattedDate}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            marginLeft: "10px",
            alignItems: "center",
            marginBottom: "10px",

          }}
        >
          <img
            src="https://img.icons8.com/ios/50/000000/gender-neutral-user.png"
            alt="Gender"
            style={{ width: "20px", height: "20px", marginRight: "20px" }}
          />
          <p style={{ margin: 0 }}>
            <strong>Gender:</strong>
            <br />
            {gender}
          </p>
        </div>
        <div
          style={{
            display: "flex",
            marginLeft: "10px",
            alignItems: "center",
            marginBottom: "10px",
          }}
        >
          <img
            src="https://img.icons8.com/ios/50/000000/phone.png"
            alt="Phone"
            style={{ width: "20px", height: "20px", marginRight: "20px" }}
          />
          <p style={{ margin: 0 }}>
            <strong>Phone:</strong>
            <br />
            {phone_number}
          </p>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "10px",
            marginLeft: "10px",
          }}
        >
          <img
            src="https://img.icons8.com/ios/50/000000/phone.png"
            alt="Emergency Contact"
            style={{ width: "20px", height: "20px", marginRight: "20px" }}
          />
          <p style={{ margin: 0 }}>
            <strong>Emergency Contact:</strong>
            <br />
            {emergency_contact}
          </p>
        </div>

      </div>
    </div>
  );
};

const ChartSection = ({ selectedPatient, diagnosisHistory }) => {
  const recentHistory = [...(diagnosisHistory || [])].slice(0, 6).reverse();
  const labels = recentHistory.map(
    (entry) => `${entry.month.slice(0, 3)}, ${entry.year}`
  );
  const systolicData = recentHistory.map(
    (entry) => entry.blood_pressure.systolic.value
  );
  const diastolicData = recentHistory.map(
    (entry) => entry.blood_pressure.diastolic.value
  );
  const latestRecord = diagnosisHistory[0];
  const latestSystolic = latestRecord?.blood_pressure?.systolic;
  const latestDiastolic = latestRecord?.blood_pressure?.diastolic;

  const data = {
    labels: labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicData,
        borderColor: "#C26CE8",
        backgroundColor: "#C26CE8",
        fill: false,
        tension: 0.35,
        borderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
      {
        label: "Diastolic",
        data: diastolicData,
        borderColor: "#8C9CF4",
        backgroundColor: "#8C9CF4",
        fill: false,
        tension: 0.35,
        borderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: "Blood Pressure",
        align: "start",
        color: "#072635",
        font: {
          size: 16,
          weight: "bold",
        },
      },
      legend: {
        position: "right",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 8,
          boxHeight: 8,
          padding: 14,
          color: "#072635",
        },
      },
      tooltip: {
        mode: "index",
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          color: "#6B7280",
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: false,
        min: 60,
        max: 180,
        ticks: {
          stepSize: 20,
          color: "#6B7280",
          font: {
            size: 11,
          },
        },
        grid: {
          color: "#E6E8F0",
          drawBorder: false,
        },
        border: {
          display: false,
        },
      },
    },
  };

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#F4F0FE",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        padding: "20px",
        margin: "0",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <h1 style={{ textAlign: "left" }}>Diagnosis History</h1>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ position: "relative", width: "70%", height: "200px" }}>
          <Line data={data} options={options} />
        </div>

        <div>
          <div style={{ marginBottom: "18px" }}>
            <strong style={{ color: "#6C5CE7" }}>Systolic</strong>
            <div style={{ fontSize: "24px", fontWeight: "bold", margin: "6px 0" }}>
              {latestSystolic?.value ?? "N/A"}
            </div>
            <div style={{ color: "#555", fontSize: "14px" }}>
              {latestSystolic?.levels || ""}
            </div>
          </div>
          <div>
            <strong style={{ color: "#6C5CE7" }}>Diastolic</strong>
            <div style={{ fontSize: "24px", fontWeight: "bold", margin: "6px 0" }}>
              {latestDiastolic?.value ?? "N/A"}
            </div>
            <div style={{ color: "#555", fontSize: "14px" }}>
              {latestDiastolic?.levels || ""}
            </div>
          </div>
        </div>

      </div>
      {selectedPatient && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <VitalCard
            title="Respiratory Rate"
            unit="bpm"
            icon="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgNVrwo1XjgZecHEEU67vZvCOir3Tbxe5iCw&s"
            patient={selectedPatient}
            backgroundColor="#E0F3FA"
          />
          <VitalCard
            title="Temperature"
            unit="°F"
            icon="https://img.freepik.com/premium-vector/thermometer-icon-logo-vector-design-template_827767-692.jpg"
            patient={selectedPatient}
            backgroundColor="#FFE6E9"
          />
          <VitalCard
            title="Heart Rate"
            unit="bpm"
            icon="https://t3.ftcdn.net/jpg/03/00/65/82/360_F_300658258_ZONuYpgnH0tSlPHB9lxES1Ai7Ij0ZNSz.jpg"
            patient={selectedPatient}
            backgroundColor="#FFE6F1"
          />
        </div>
      )}
    </div>
  );
}

const DiagnosticList = ({ diagnosisHistory }) => {
  const data = diagnosisHistory?.diagnostic_list || [];

  return (
    <div
      style={{
        width: "97%",
        margin: "20px auto",
        padding: "20px",
        backgroundColor: "#fff",
        borderRadius: "20px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h3 style={{ marginBottom: "20px", color: "#333" }}>
        Problems / Diagnosis
      </h3>
      {data.length > 0 ? (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#F6F7F8" }}>
              <th
                style={{
                  padding: "20px",
                  borderBottom: "2px solid #e0e0e0",
                  textAlign: "left",
                  fontSize: "14px",
                  color: "#555",
                  borderTopLeftRadius: "50px",
                  borderBottomLeftRadius: "50px",
                }}
              >
                Diagnosis
              </th>
              <th
                style={{
                  padding: "10px",
                  borderBottom: "2px solid #e0e0e0",
                  textAlign: "left",
                  fontSize: "14px",
                  color: "#555",
                }}
              >
                Description
              </th>
              <th
                style={{
                  padding: "10px",
                  borderBottom: "2px solid #e0e0e0",
                  textAlign: "left",
                  fontSize: "14px",
                  color: "#555",
                  borderTopRightRadius: "50px",
                  borderBottomRightRadius: "50px",
                }}
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((diagnosis, index) => (
              <tr key={index}>
                <td
                  style={{
                    padding: "20px",
                    borderBottom: "1px solid #e0e0e0",
                    fontSize: "14px",
                    color: "#333",
                  }}
                >
                  {diagnosis.name}
                </td>
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #e0e0e0",
                    fontSize: "14px",
                    color: "#333",
                  }}
                >
                  {diagnosis.description}
                </td>
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #e0e0e0",
                    fontSize: "14px",
                    color: diagnosis.status === "Active" ? "green" : "#777",
                  }}
                >
                  {diagnosis.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p
          style={{
            textAlign: "center",
            color: "#777",
            fontSize: "14px",
            marginTop: "10px",
          }}
        >
          No diagnoses available.
        </p>
      )}
    </div>
  );
};

const LabReportsList = ({ selectedPatient }) => {
  const data = selectedPatient?.lab_results;

  return (
    <div
      style={{
        maxWidth: "600px",
        width: "100%",
        padding: "20px",
        backgroundColor: "#fff",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        margin: "20px auto",
      }}
    >
      <h3 style={{ textAlign: "left", marginBottom: "20px", color: "#333" }}>
        Lab Results
      </h3>
      {data && data.length > 0 ? (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            {data.map((report, index) => (
              <tr key={index} style={{ textAlign: "left" }}>
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #e0e0e0",
                    fontSize: "14px",
                    color: "#555",
                  }}
                >
                  {report}
                </td>
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #e0e0e0",
                    textAlign: "center",
                  }}
                >
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFU_-K_ZQC_GZLgdMljcAnbU4i7e3-OpBdlA&s"
                    alt="View Report"
                    style={{
                      width: "24px",
                      height: "24px",
                      cursor: "pointer",
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ textAlign: "center", color: "#777", fontSize: "14px" }}>
          No lab reports available.
        </p>
      )}
    </div>
  );
};

const VitalCard = ({ title, unit, icon, patient, backgroundColor }) => {
  const data = patient?.diagnosis_history || [];
  const latestRecord = data[0];

  let displayValue;
  let status;
  switch (title.toLowerCase()) {
    case "respiratory rate":
      displayValue = `${latestRecord?.respiratory_rate?.value ?? "N/A"} ${unit}`;
      status = latestRecord?.respiratory_rate?.levels;
      break;
    case "temperature":
      displayValue = `${latestRecord?.temperature?.value ?? "N/A"}${unit}`;
      status = latestRecord?.temperature?.levels;
      break;
    case "heart rate":
      displayValue = `${latestRecord?.heart_rate?.value ?? "N/A"} ${unit}`;
      status = latestRecord?.heart_rate?.levels;
      break;
    default:
      displayValue = "N/A";
      status = "";
  }

  return (
    <div
      style={{
        maxWidth: "300px",
        width: "100%",
        backgroundColor: backgroundColor,
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        padding: "20px",
        margin: "10px",
        textAlign: "left",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          overflow: "hidden",
          marginBottom: "15px",
          backgroundColor: "white",
        }}
      >
        <img
          src={icon}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      <h3
        style={{
          fontSize: "18px",
          color: "#333",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "24px",
          color: "#007BFF",
          margin: "10px 0",
          fontWeight: "bold",
        }}
      >
        {displayValue}
      </p>
      {status && (
        <p
          style={{
            color: "#555",
            fontSize: "14px",
            margin: "0",
          }}
        >
          {status}
        </p>
      )}
    </div>
  );
};

const Navbar = () => (
  <nav
    style={{
      backgroundColor: "white",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      borderRadius: "50px",
      color: "black",
      padding: "10px 30px",
      display: "flex",
      alignItems: "center",
      margin: "10px",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", marginRight: "auto" }}>
      <img
        src="1.png"
        alt="Logo"
        style={{ width: "200px", height: "50px", marginRight: "10px" }}
      />
    </div>

    <div style={{ display: "flex", justifyContent: "center", flex: 1 }}>
      <a
        href="#Overview"
        style={{
          color: "black",
          margin: "0 20px",
          textDecoration: "none",
          fontSize: "16px",
          padding: "10px",
        }}
      >
        <img src="9.png" alt="" /> Overview
      </a>
      <a
        href="#Patients"
        style={{
          color: "black",
          margin: "0 20px",
          textDecoration: "none",
          fontSize: "16px",
          backgroundColor: "#01F0D0",
          padding: "10px",
          borderRadius: "50px",
        }}
      >
        <img src="5.png" alt="" /> Patients
      </a>

      <a
        href="#Message"
        style={{
          color: "black",
          margin: "0 20px",
          padding: "10px",
          textDecoration: "none",
          fontSize: "16px",
        }}
      >
        <img src="7.png" alt="" /> Message
      </a>
      <a
        href="#Transactions"
        style={{
          color: "black",
          margin: "0 20px",
          padding: "10px",
          textDecoration: "none",
          fontSize: "16px",
        }}
      >
        <img src="8.png" alt="" /> Transactions
      </a>
      {/* <a
  href="#about"
  style={{
    color: "black",
    margin: "0 20px",
    textDecoration: "none",
    fontSize: "16px",
    display: "inline-flex", // Ensure text and image are inline
    alignItems: "center",   // Align items vertically
  }}
>
  <img 
    src="6.png" 
    alt="Schedule Icon"
    style={{
      width: "30px", // Consistent size for all icons
      marginRight: "5px", // Spacing between the icon and text
    }}
  />
  Schedule
</a> */}
    </div>

    <div style={{ display: "flex", alignItems: "center" }}>
      <img
        src="2.png"
        alt="Dr. Jose Simmons"
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          marginRight: "10px",
        }}
      />
      <div style={{ marginRight: "10px" }}>
        <div style={{ fontSize: "16px", fontWeight: "bold", color: "black" }}>
          Dr. Jose Simmons
        </div>
        <div style={{ fontSize: "14px", color: "gray" }}>
          General Practitioner
        </div>
      </div>
      |
      <img
        src="3.png"
        alt="Dr. Jose Simmons"
        style={{
          margin: "0 10px 0 10px",
        }}
      />
      <img
        src="4.png"
        alt="Settings"
        style={{
          marginRight: "10px",
        }}
      />
    </div>
  </nav>
);

const App = () => {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const getPatients = async () => {
    const response = await fetch(
      "https://fedskillstest.coalitiontechnologies.workers.dev",
      {
        method: "GET",
        headers: {
          Authorization: "Basic " + btoa("coalition:skills-test"),
        },
      }
    );
    const data = await response.json();
    return data;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const patients = await getPatients();
        setPatients(patients);
        setFilteredPatients(patients);
        setSelectedPatient(
          patients.find((patient) => patient.name === "Jessica Taylor") ||
          patients[0] ||
          null
        );
      } catch (error) {
        console.error("Unable to load patient data:", error);
        setPatients([]);
        setFilteredPatients([]);
        setSelectedPatient(null);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (query) => {
    const normalizedQuery = query.trim().toLowerCase();
    setFilteredPatients(
      normalizedQuery
        ? patients.filter((patient) =>
            patient.name.toLowerCase().includes(normalizedQuery)
          )
        : patients
    );
  };

  return (
    <>
      <Navbar />
      <div className="dashboard-grid">
        <div
          className="patients-panel"
          style={{
            width: "100%",
            boxSizing: "border-box",
            borderRadius: "16px",
            padding: "20px",
            backgroundColor: "#fff",
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
            border: "1px solid #ccc",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h3 style={{ margin: 0 }}>Patients</h3>
            {searchOpen ? (
              <input
                autoFocus
                type="search"
                aria-label="Search patients"
                placeholder="Search"
                onChange={(event) => handleSearch(event.target.value)}
                onBlur={(event) => {
                  if (!event.target.value) setSearchOpen(false);
                }}
                style={{
                  width: "120px",
                  border: "1px solid #E6E8F0",
                  borderRadius: "999px",
                  padding: "8px 12px",
                  fontSize: "14px",
                  outline: "none",
                }}
              />
            ) : (
              <img
                src="https://img.icons8.com/ios/50/000000/search.png"
                alt="Search"
                onClick={() => setSearchOpen(true)}
                style={{ width: "20px", height: "20px", cursor: "pointer" }}
              />
            )}
          </div>

          <div
            style={{
              maxHeight: "1200px",
              overflowY: "auto",
              overflowX: "hidden",
              width: "100%",
            }}
          >
            {filteredPatients.length > 0 ? filteredPatients.map((patient) => (
              <PatientCard
                key={patient.name}
                patient={patient}
                onClick={setSelectedPatient}
                selected={selectedPatient?.name === patient.name}
              />
            )) : (
              <p style={{ textAlign: "center", color: "#777", fontSize: "14px" }}>
                No patients found.
              </p>
            )}
          </div>
        </div>

        <div className="diagnosis-panel" style={{ padding: "20px 0" }}>
          {selectedPatient && (
            <ChartSection
              diagnosisHistory={selectedPatient.diagnosis_history}
              selectedPatient={selectedPatient}
            />
          )}
          {selectedPatient && (
            <DiagnosticList diagnosisHistory={selectedPatient} />
          )}
        </div>

        <div className="details-panel" style={{ padding: "20px 0 20px 20px" }}>
          <PatientDetails selectedPatient={selectedPatient} />
          {selectedPatient && (
            <LabReportsList selectedPatient={selectedPatient} />
          )}
        </div>
      </div>
    </>
  );
};

export default App;
