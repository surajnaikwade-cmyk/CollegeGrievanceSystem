
import { useState, useEffect } from "react";
import axios from "axios";
import "./styles.css";
import AdminAnalytics from "./AdminAnalytics";
import {
  GraduationCap,
  LayoutDashboard,
  FileText,
  Clock,
  Users,
  ShieldCheck,
  ArrowRight,
  LogOut,
  Menu,
  X,
  CheckCircle,
  AlertCircle,
  Building2,
  LockKeyhole,
  Mail,
  User,
  IdCard,
  BookOpen,
  Plus,
  RefreshCw,
  MapPin,
  Send,
  Eye,
  UserPlus,
} from "lucide-react";
import "./App.css";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function getErrorMessage(err, fallback) {
  const data = err.response?.data;

  if (typeof data === "string" && data.trim()) return data;

  return (
    data?.message ||
    data?.error ||
    err.message ||
    fallback
  );
}

function App() {
  const [page, setPage] = useState("home");
  const [role, setRole] = useState("STUDENT");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  // STUDENT REGISTRATION STATES
  const [registerName, setRegisterName] = useState("");
  const [registerStudentId, setRegisterStudentId] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerDepartment, setRegisterDepartment] = useState("");
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerError, setRegisterError] = useState("");

 // STUDENT DASHBOARD STATES
const [studentSection, setStudentSection] = useState("overview");
const [myComplaints, setMyComplaints] = useState([]);
const [complaintLoading, setComplaintLoading] = useState(false);
const [complaintError, setComplaintError] = useState("");
const [complaintSuccess, setComplaintSuccess] = useState("");

const [departments, setDepartments] = useState([]);

// ADMIN STUDENT MANAGEMENT STATES
const [studentSearch, setStudentSearch] = useState("");
const [studentDepartmentFilter, setStudentDepartmentFilter] = useState("ALL");

// STUDENT COMPLAINT FORM
const [complaintForm, setComplaintForm] = useState({
  title: "",
  category: "",
  department: "",
  description: "",
  location: "",
  image: "",
});

  // STAFF DASHBOARD STATES
  const [staffComplaints, setStaffComplaints] = useState([]);
  const [staffLoading, setStaffLoading] = useState(false);
  const [staffError, setStaffError] = useState("");
  const [staffSuccess, setStaffSuccess] = useState("");
  const [staffRemarks, setStaffRemarks] = useState({});
  const [staffUpdatingId, setStaffUpdatingId] = useState(null);

  // ADMIN DASHBOARD STATES
  const [adminSection, setAdminSection] = useState("overview");
const [adminComplaints, setAdminComplaints] = useState([]);
const [adminComplaintsLoading, setAdminComplaintsLoading] = useState(false);
const [adminComplaintsError, setAdminComplaintsError] = useState("");
const [adminDepartments, setAdminDepartments] = useState([]);
const [departmentsLoading, setDepartmentsLoading] = useState(false);
const [departmentsError, setDepartmentsError] = useState("");
// ADMIN STUDENT STATES
const [adminStudents, setAdminStudents] = useState([]);
const [studentsLoading, setStudentsLoading] = useState(false);
const [studentsError, setStudentsError] = useState("");
// ADMIN ASSIGNMENT STATES
const [adminAssignments, setAdminAssignments] = useState([]);
const [assignmentsLoading, setAssignmentsLoading] = useState(false);
const [assignmentsError, setAssignmentsError] = useState("");
// ADMIN STAFF LIST STATES
const [adminStaff, setAdminStaff] = useState([]);
const [staffListLoading, setStaffListLoading] = useState(false);
const [staffListError, setStaffListError] = useState("");
const [selectedStaffByComplaint, setSelectedStaffByComplaint] = useState({});
const [assigningComplaintId, setAssigningComplaintId] = useState(null);
const [assignmentActionMessage, setAssignmentActionMessage] = useState("");
// DEPARTMENT FORM STATES
const [newDepartmentName, setNewDepartmentName] = useState("");
const [newDepartmentDescription, setNewDepartmentDescription] = useState("");
const [departmentSaving, setDepartmentSaving] = useState(false);
const [departmentMessage, setDepartmentMessage] = useState("");
  const [staffForm, setStaffForm] = useState({
    name: "",
    staffId: "",
    email: "",
    department: "",
    password: "",
  });

  const [createStaffLoading, setCreateStaffLoading] = useState(false);
  const [createStaffError, setCreateStaffError] = useState("");
  const [createStaffSuccess, setCreateStaffSuccess] = useState("");

  const roleName = {
    STUDENT: "Student",
    STAFF: "Staff",
    ADMIN: "Admin",
  };

  // NAVIGATION
  const openLogin = (selectedRole) => {
    setRole(selectedRole);
    setEmail("");
    setPassword("");
    setError("");
    setSuccess("");
    setShowPassword(false);
    setPage("login");
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openRegister = () => {
    setRegisterName("");
    setRegisterStudentId("");
    setRegisterEmail("");
    setRegisterPassword("");
    setRegisterDepartment("");
    setRegisterError("");
    setPage("register");
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setPage("home");
    setMobileMenu(false);
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (sectionId) => {
    setMobileMenu(false);

    if (page !== "home") {
      setPage("home");

      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  // STUDENT REGISTRATION
  const registerStudent = async (event) => {
    event.preventDefault();
    setRegisterLoading(true);
    setRegisterError("");

    try {
      const payload = {
        name: registerName.trim(),
        studentId: registerStudentId.trim(),
        email: registerEmail.trim().toLowerCase(),
        password: registerPassword,
        department: registerDepartment,
      };

      await axios.post(`${API}/api/auth/register`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setRole("STUDENT");
      setEmail(payload.studentId);
      setPassword("");
      setError("");

      setSuccess(
        "Your account has been created successfully. You can log in using your Student ID or email."
      );

      setPage("login");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setRegisterError(
        getErrorMessage(
          err,
          "Registration failed. Please check your details and try again."
        )
      );
    } finally {
      setRegisterLoading(false);
    }
  };

  // LOAD DASHBOARD STATISTICS
  const loadDashboard = async (currentRole, token) => {
    const endpoints = {
      STUDENT: "/api/student/dashboard/statistics",
      STAFF: "/api/staff/dashboard/statistics",
      ADMIN: "/api/admin/dashboard/statistics",
    };

    try {
      const response = await axios.get(
        API + endpoints[currentRole],
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(response.data);
    } catch (err) {
      console.error("Dashboard statistics error:", err);
      setStats(null);
    }
  };

  // LOAD STUDENT COMPLAINTS
  const loadMyComplaints = async (token) => {
    if (!token) return;

    setComplaintLoading(true);
    setComplaintError("");

    try {
      const response = await axios.get(
        `${API}/api/complaints/my`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMyComplaints(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      setComplaintError(
        getErrorMessage(err, "Unable to load your complaints.")
      );
    } finally {
      setComplaintLoading(false);
    }
  };

  // LOAD STAFF ASSIGNED COMPLAINTS
  const loadStaffComplaints = async (token) => {
    if (!token) return;

    setStaffLoading(true);
    setStaffError("");

    try {
      const response = await axios.get(
        `${API}/api/staff/dashboard/complaints`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStaffComplaints(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      setStaffError(
        getErrorMessage(err, "Unable to load assigned complaints.")
      );
    } finally {
      setStaffLoading(false);
    }
  };
  // LOAD ALL ADMIN COMPLAINTS
const loadAdminComplaints = async () => {
  if (!user?.token) return;

  setAdminComplaintsLoading(true);
  setAdminComplaintsError("");

  try {
    const response = await axios.get(
      `${API}/api/complaints`,
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );
        console.log("ADMIN COMPLAINTS FOR ANALYTICS:", response.data);

    console.table(
      (Array.isArray(response.data)
        ? response.data
        : response.data.content || []
      ).map((complaint) => ({
        id: complaint.id,
        title: complaint.title,
        department: complaint.department?.name,
        departmentName: complaint.departmentName,
        status: complaint.status,
      }))
    );
console.log("ADMIN COMPLAINTS:", response.data);
    setAdminComplaints(
      Array.isArray(response.data)
        ? response.data
        : response.data.content || []
    );
  } catch (err) {
    setAdminComplaintsError(
      getErrorMessage(err, "Unable to load complaints.")
    );
  } finally {
    setAdminComplaintsLoading(false);
  }
};

// LOAD DEPARTMENTS FOR STUDENTS
const loadDepartments = async () => {
  if (!user?.token) return;

  try {
    const response = await axios.get(
      `${API}/api/departments`,
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    console.log("STUDENT DEPARTMENTS:", response.data);

    setDepartments(
      Array.isArray(response.data) ? response.data : []
    );
  } catch (error) {
    console.error(
      "Student department loading error:",
      error.response?.data || error.message
    );
  }
};

// LOAD DEPARTMENTS FROM DATABASE
const loadAdminDepartments = async () => {
  if (!user?.token) return;

  setDepartmentsLoading(true);
  setDepartmentsError("");

  try {
    const response = await axios.get(
      `${API}/api/departments`,
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    setAdminDepartments(
      Array.isArray(response.data) ? response.data : []
    );
  } catch (err) {
    setDepartmentsError(
      getErrorMessage(err, "Unable to load departments.")
    );
  } finally {
    setDepartmentsLoading(false);
  }
};

// ADD NEW DEPARTMENT
const addAdminDepartment = async () => {
  if (!newDepartmentName.trim()) {
    setDepartmentMessage("Please enter a department name.");
    return;
  }

  if (!user?.token) return;

  setDepartmentSaving(true);
  setDepartmentMessage("");

  try {
    await axios.post(
      `${API}/api/departments`,
      {
        name: newDepartmentName.trim(),
        description: newDepartmentDescription.trim(),
      },
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "application/json",
        },
      }
    );

    setDepartmentMessage("Department added successfully!");
    setNewDepartmentName("");
    setNewDepartmentDescription("");

    await loadAdminDepartments();
  } catch (err) {
    setDepartmentMessage(
      getErrorMessage(err, "Unable to add department.")
    );
  } finally {
    setDepartmentSaving(false);
  }
};

// DELETE DEPARTMENT
const deleteAdminDepartment = async (departmentId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this department?"
  );

  if (!confirmDelete) return;
  if (!user?.token) return;

  setDepartmentMessage("");

  try {
    await axios.delete(
      `${API}/api/departments/${departmentId}`,
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    setDepartmentMessage("Department deleted successfully!");

    await loadAdminDepartments();
  } catch (err) {
    setDepartmentMessage(
      getErrorMessage(err, "Unable to delete department.")
    );
  }
};

// LOAD REGISTERED STUDENTS
const loadAdminStudents = async () => {
  if (!user?.token) return;

  setStudentsLoading(true);
  setStudentsError("");

  try {
    const response = await axios.get(
      `${API}/api/users`,
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    const users = Array.isArray(response.data)
      ? response.data
      : response.data.content || [];

    setAdminStudents(
      users.filter((item) => {
        const role = String(item.role || "").toUpperCase();
        return role === "STUDENT" || role === "ROLE_STUDENT";
      })
    );
  } catch (err) {
    setStudentsError(
      getErrorMessage(err, "Unable to load students.")
    );
  } finally {
    setStudentsLoading(false);
  }
};
// DELETE STUDENT
const deleteAdminStudent = async (studentId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (!confirmDelete) return;
  if (!user?.token) return;

  try {
    await axios.delete(
      `${API}/api/users/${studentId}`,
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    alert("Student deleted successfully!");

    await loadAdminStudents();
  } catch (err) {
    alert(
      getErrorMessage(err, "Unable to delete student.")
    );
  }
};
// LOAD ADMIN STAFF ASSIGNMENTS
const loadAdminAssignments = async () => {
  if (!user?.token) return;

  setAssignmentsLoading(true);
  setAssignmentsError("");

  try {
    const response = await axios.get(
      `${API}/api/assignments`,
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    const assignments = Array.isArray(response.data)
      ? response.data
      : response.data.content || [];

    setAdminAssignments(assignments);
  } catch (err) {
    setAssignmentsError(
      getErrorMessage(err, "Unable to load staff assignments.")
    );
  } finally {
    setAssignmentsLoading(false);
  }
};
// LOAD REGISTERED STAFF
const loadAdminStaff = async () => {
  if (!user?.token) return;

  setStaffListLoading(true);
  setStaffListError("");

  try {
    const response = await axios.get(
      `${API}/api/users`,
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    const users = Array.isArray(response.data)
      ? response.data
      : response.data.content || [];

    setAdminStaff(
      users.filter((item) => {
        const role = String(item.role || "").toUpperCase();
        return role === "STAFF" || role === "ROLE_STAFF";
      })
    );
  } catch (err) {
    setStaffListError(
      getErrorMessage(err, "Unable to load staff members.")
    );
  } finally {
    setStaffListLoading(false);
  }
};

// ASSIGN A COMPLAINT TO A STAFF MEMBER
const assignComplaintToStaff = async (complaintId) => {
  const staffId = selectedStaffByComplaint[complaintId];

  if (!user?.token || !staffId) {
    setAssignmentActionMessage("Please select a staff member first.");
    return;
  }

  setAssigningComplaintId(complaintId);
  setAssignmentActionMessage("");

  try {
    await axios.post(
      `${API}/api/assignments/${complaintId}/staff/${staffId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "application/json",
        },
      }
    );

    setAssignmentActionMessage(`Complaint #${complaintId} assigned successfully.`);
    setSelectedStaffByComplaint((previous) => ({
      ...previous,
      [complaintId]: "",
    }));

    await Promise.all([loadAdminComplaints(), loadAdminAssignments()]);
  } catch (err) {
    setAssignmentActionMessage(
      getErrorMessage(err, "Unable to assign this complaint.")
    );
  } finally {
    setAssigningComplaintId(null);
  }
};

  // UPDATE STAFF COMPLAINT STATUS
  const updateStaffComplaintStatus = async (complaintId, status) => {
    if (!user?.token) return;

    setStaffUpdatingId(complaintId);
    setStaffError("");
    setStaffSuccess("");

    try {
      await axios.put(
        `${API}/api/staff/dashboard/complaints/${complaintId}/status`,
        {
          status,
          remarks: staffRemarks[complaintId] || "",
        },
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setStaffSuccess(
        `Complaint #${complaintId} updated to ${status.replaceAll("_", " ")} successfully.`
      );

      await loadStaffComplaints(user.token);
      await loadDashboard("STAFF", user.token);
    } catch (err) {
      setStaffError(
        getErrorMessage(err, "Unable to update complaint status.")
      );
    } finally {
      setStaffUpdatingId(null);
    }
  };

  // REFRESH STAFF DATA
  const refreshStaffData = async () => {
    if (!user?.token) return;

    await loadStaffComplaints(user.token);
    await loadDashboard("STAFF", user.token);
  };

  // CREATE STAFF ACCOUNT
  const createStaff = async (event) => {
    event.preventDefault();

    if (!user?.token || user.role !== "ADMIN") {
      setCreateStaffError(
        "Only an admin can create staff accounts."
      );
      return;
    }

    setCreateStaffLoading(true);
    setCreateStaffError("");
    setCreateStaffSuccess("");

    try {
      const payload = {
        name: staffForm.name.trim(),
        studentId: staffForm.staffId.trim(),
        email: staffForm.email.trim().toLowerCase(),
        password: staffForm.password,
        department: staffForm.department,
      };

      const response = await axios.post(
        `${API}/api/auth/register-staff`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setCreateStaffSuccess(
        response.data || "Staff account created successfully."
      );

      setStaffForm({
        name: "",
        staffId: "",
        email: "",
        department: "",
        password: "",
      });
    } catch (err) {
      setCreateStaffError(
        getErrorMessage(
          err,
          "Unable to create staff account. Please check the details."
        )
      );
    } finally {
      setCreateStaffLoading(false);
    }
  };

  // LOGIN
  const login = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await axios.post(
        `${API}/api/auth/login`,
        {
          email: email.trim(),
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = response.data;

      const token =        data.token || data.jwt || data.accessToken;

      const actualRole = String(data.role || "").toUpperCase();

      if (!token) {
        throw new Error(
          "The server did not return a login token. Check AuthResponse.java."
        );
      }

      if (!actualRole) {
        throw new Error(
          "The server did not return the account role. Check AuthResponse.java."
        );
      }

      if (actualRole !== role) {
        throw new Error(
          `This account belongs to ${roleName[actualRole] || actualRole}. Please select the correct login.`
        );
      }

      const loggedInUser = {
        email: email.trim(),
        role: actualRole,
        token,
        name: data.name || email.trim(),
      };

      setUser(loggedInUser);
      setStats(null);

      setMyComplaints([]);
      setStaffComplaints([]);

      setStudentSection("overview");
      setAdminSection("overview");

      setComplaintError("");
      setComplaintSuccess("");

      setStaffError("");
      setStaffSuccess("");
      setStaffRemarks({});

      setCreateStaffError("");
      setCreateStaffSuccess("");

      setPage("dashboard");

      await loadDashboard(actualRole, token);

      if (actualRole === "STUDENT") {
        await loadMyComplaints(token);
      }

      if (actualRole === "STAFF") {
        await loadStaffComplaints(token);
      }
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Login failed. Please check your login details and password."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  // SUBMIT STUDENT COMPLAINT
  const submitComplaint = async (event) => {
    event.preventDefault();

    if (!user?.token) return;

    setComplaintLoading(true);
    setComplaintError("");
    setComplaintSuccess("");

    try {
       console.log("SELECTED DEPARTMENT:", complaintForm.department);
      const payload = {
        title: complaintForm.title.trim(),
        category: complaintForm.category,
        department: complaintForm.department,
        description: complaintForm.description.trim(),
        location: complaintForm.location.trim(),
        image: complaintForm.image.trim(),
      };

      await axios.post(
        `${API}/api/complaints`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setComplaintForm({
        title: "",
        category: "",
         department: "",
        description: "",
        location: "",
        image: "",
      });

      setComplaintSuccess(
        "Your complaint was submitted successfully."
      );

      await loadMyComplaints(user.token);
      await loadDashboard("STUDENT", user.token);

      setStudentSection("complaints");
    } catch (err) {
      setComplaintError(
        getErrorMessage(err, "Unable to submit your complaint.")
      );
    } finally {
      setComplaintLoading(false);
    }
  };

  // REFRESH STUDENT DATA
  const refreshStudentData = async () => {
    if (!user?.token) return;

    await loadMyComplaints(user.token);
    await loadDashboard("STUDENT", user.token);
  };

  // OPEN STUDENT SECTION
  const openStudentSection = (section) => {
    setStudentSection(section);
    setComplaintError("");
    setComplaintSuccess("");

    if (section === "complaints" || section === "track") {
      loadMyComplaints(user.token);
    }
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    setStats(null);

    setMyComplaints([]);
    setStaffComplaints([]);

    setEmail("");
    setPassword("");

    setError("");
    setSuccess("");

    setComplaintError("");
    setComplaintSuccess("");

    setStaffError("");
    setStaffSuccess("");
    setStaffRemarks({});

    setCreateStaffError("");
    setCreateStaffSuccess("");

    setPage("home");
    setMobileMenu(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // HOME PAGE FEATURES
  const features = [
    {
      icon: <FileText />,
      title: "Raise a Complaint",
      description:
        "Report Wi-Fi, electrical, classroom and other campus issues easily.",
    },
    {
      icon: <Clock />,
      title: "Track Progress",
      description:
        "Follow your complaint status and stay updated on its progress.",
    },
    {
      icon: <ShieldCheck />,
      title: "Campus Support",
      description:
        "Get support from the relevant college department and staff.",
    },
  ];

  // STATUS HELPERS
  const getStatusClass = (status) => {
    const value = String(status || "SUBMITTED").toLowerCase();
    return value.replaceAll("_", "-");
  };

  const getStatusLabel = (status) => {
    return String(status || "SUBMITTED").replaceAll("_", " ");
  };
  // GENERAL STATISTICS
  const statItems = stats
    ? [
        {
          label: "Total Complaints",
          value: stats.totalComplaints ?? 0,
        },
        {
          label: "Submitted Complaints",
          value: stats.submittedComplaints ?? 0,
        },
        {
          label: "Assigned Complaints",
          value: stats.assignedComplaints ?? 0,
        },
        {
          label: "In Progress Complaints",
          value: stats.inProgressComplaints ?? 0,
        },
        {
          label: "Resolved Complaints",
          value: stats.resolvedComplaints ?? 0,
        },
      ]
    : [];

// STUDENT STATISTICS
const studentStatCards = [
  {
    label: "Total Complaints",
    value: myComplaints.length,
    icon: <FileText />,
    color: "blue",
  },
  {
    label: "Submitted",
    value: myComplaints.filter(
      (item) => String(item.status || "SUBMITTED").toUpperCase() === "SUBMITTED"
    ).length,
    icon: <Clock />,
    color: "orange",
  },
  {
    label: "In Progress",
    value: myComplaints.filter(
      (item) => String(item.status || "").toUpperCase() === "IN_PROGRESS"
    ).length,
    icon: <RefreshCw />,
    color: "purple",
  },
  {
    label: "Resolved",
    value: myComplaints.filter(
      (item) => String(item.status || "").toUpperCase() === "RESOLVED"
    ).length,
    icon: <CheckCircle />,
    color: "green",
  },
];


  // STUDENT COMPLAINT CARD
  const renderComplaintCard = (complaint) => (
    <article
      className="student-complaint-card"
      key={complaint.id}
    >
      <div className="complaint-card-top">
        <div>
          <span className="complaint-id">
            Complaint #{complaint.id}
          </span>
          <h3>{complaint.title}</h3>
        </div>

        <span
          className={`status-badge ${getStatusClass(
            complaint.status
          )}`}
        >
          {getStatusLabel(complaint.status)}
        </span>
      </div>

      <p className="complaint-description">
        {complaint.description}
      </p>

      <div className="complaint-details">
        <span>
          <FileText size={15} />
          {complaint.category || "Not specified"}
        </span>

        <span>
          <MapPin size={15} />
          {complaint.location || "Location not specified"}
        </span>

        <span>
          <Clock size={15} />
          {complaint.submittedAt
            ? new Date(complaint.submittedAt).toLocaleDateString()
            : "Date unavailable"}
        </span>
      </div>
    </article>
  );

 useEffect(() => {
  if (user?.role === "ADMIN") {
    if (adminSection === "complaints") {
      loadAdminComplaints();
      loadAdminAssignments();
      loadAdminStaff();
    }
    if (adminSection === "analytics") {
  loadAdminComplaints();
}

    if (adminSection === "departments") {
      loadAdminDepartments();
    }
    if (adminSection === "students") {
  loadAdminStudents();
}
if (adminSection === "assignments") {
  loadAdminAssignments();
}
if (adminSection === "staff") {
  loadAdminStaff();
}
  }
}, [user, adminSection]);
useEffect(() => {
  if (user?.token && user?.role === "STUDENT") {
    loadDepartments();
  }
}, [user?.token, user?.role]);
  return (
    <div className="app">

      {/* NAVIGATION BAR */}
      {page !== "dashboard" && (
      <header className="navbar">
        <button className="brand" onClick={goHome}>
          <span className="brand-icon">✦</span>
          CampusCare
        </button>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <button onClick={goHome}>Home</button>

          <button onClick={() => openLogin("STUDENT")}>
            Student Login
          </button>

          <button onClick={() => openLogin("STAFF")}>
            Staff Login
          </button>

          <button onClick={() => openLogin("ADMIN")}>
            Admin Login
          </button>

          <button onClick={() => scrollToSection("about-college")}>
            About College
          </button>

          <button onClick={() => scrollToSection("contact-us")}>
            Contact Us
          </button>

          {user && (
            <button className="nav-logout" onClick={logout}>
              <LogOut size={16} />
              Logout
            </button>
          )}
        </nav>
      </header>
      )}

      {/* HOME PAGE */}
      {page === "home" && (
        <main className="home-page">

          <section className="hero">
            <div className="hero-content">
              <span className="hero-label">
                COLLEGE CAMPUS SUPPORT PORTAL
              </span>

              <h1>CampusCare</h1>

              <p>
                College Campus Grievance & Maintenance
                Management System. Report campus issues,
                follow progress, and help make your college
                a better place.
              </p>

              <button
                className="primary-button hero-button"
                onClick={() => openLogin("STUDENT")}
              >
                Get Started <ArrowRight size={18} />
              </button>
            </div>
          </section>

          <section className="feature-grid">
            {features.map((feature, index) => (
              <article className="feature-card" key={index}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </section>

          <section className="portal-section">
            <div className="section-heading">
              <span>ACCESS YOUR PORTAL</span>
              <h2>Choose Your Login</h2>
              <p>
                Sign in to continue to your CampusCare account.
              </p>
            </div>

            <div className="portal-grid">
              <button
                className="portal-card"
                onClick={() => openLogin("STUDENT")}
              >
                <GraduationCap />
                <h3>Student Portal</h3>
                <p>Submit complaints and track their progress.</p>
                <span>
                  Student Login <ArrowRight size={16} />
                </span>
              </button>

              <button
                className="portal-card"
                onClick={() => openLogin("STAFF")}
              >
                <Users />
                <h3>Staff Portal</h3>
                <p>View assigned complaints and update status.</p>
                <span>
                  Staff Login <ArrowRight size={16} />
                </span>
              </button>

              <button
                className="portal-card"
                onClick={() => openLogin("ADMIN")}
              >
                <ShieldCheck />
                <h3>Admin Portal</h3>
                <p>Manage campus complaints and assignments.</p>
                <span>
                  Admin Login <ArrowRight size={16} />
                </span>
              </button>
            </div>          </section>

          <section className="about-college" id="about-college">
            <div className="about-content">
              <span className="section-tag">
                ABOUT OUR COLLEGE
              </span>

              <h2>A Better Campus Experience</h2>

              <p>
                Our college aims to provide a supportive
                learning environment for students and staff.
                CampusCare helps make campus maintenance
                and grievance management easier, faster
                and more transparent.
              </p>

              <p>
                Through this platform, students can raise
                complaints, staff can manage assigned issues,
                and administrators can monitor campus
                support activities.
              </p>
            </div>

            <div className="about-icon">
              <GraduationCap size={75} />
            </div>
          </section>

          <section className="contact-section" id="contact-us">
            <div className="section-heading">
              <span>GET IN TOUCH</span>
              <h2>Contact Us</h2>
              <p>
                We are here to help make your campus
                experience better.
              </p>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Mail size={30} />
              </div>

              <h3>CampusCare Support</h3>

              <p>
                For campus complaints and maintenance
                support, please log in to your respective portal.
              </p>

              <button
                className="primary-button"
                onClick={() => openLogin("STUDENT")}
              >
                Get Support <ArrowRight size={17} />
              </button>
            </div>
          </section>

          <footer className="footer">
            <div className="footer-brand">
              <span>✦</span> CampusCare
            </div>

            <p>Making campus support simpler and better.</p>

            <p>
              © 2026 CampusCare. College Campus Support Portal.
            </p>
          </footer>
        </main>
      )}

      {/* STUDENT REGISTRATION */}
      {page === "register" && (
        <main className="login-page">
          <div className="login-card register-card">

            <div className="login-symbol">
              <GraduationCap />
            </div>

            <span className="login-eyebrow">JOIN CAMPUSCARE</span>

            <h1>Student Registration</h1>

            <p className="login-description">
              Create your student account to access the portal.
            </p>

            <form onSubmit={registerStudent}>
              <label htmlFor="registerName">Full Name</label>

              <div className="input-wrap">
                <User size={18} />
                <input
                  id="registerName"
                  type="text"
                  placeholder="Enter your full name"
                  value={registerName}
                  onChange={(e) => setRegisterName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>

              <label htmlFor="registerStudentId">Student ID</label>

              <div className="input-wrap">
                <IdCard size={18} />
                <input
                  id="registerStudentId"
                  type="text"
                  placeholder="Enter your student ID"
                  value={registerStudentId}
                  onChange={(e) => setRegisterStudentId(e.target.value)}
                  required
                />
              </div>

              <label htmlFor="registerEmail">Email Address</label>

              <div className="input-wrap">
                <Mail size={18} />
                <input
                  id="registerEmail"
                  type="email"
                  placeholder="Enter your email address"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <label htmlFor="registerDepartment">Department</label>

              <div className="input-wrap">
                <BookOpen size={18} />
                <select
                  id="registerDepartment"
                  value={registerDepartment}
                  onChange={(e) => setRegisterDepartment(e.target.value)}
                  required
                >
                  <option value="">Select your department</option>
                  <option value="Computer Applications">Computer Applications</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Commerce">Commerce</option>
                  <option value="Management">Management</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil">Civil</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <label htmlFor="registerPassword">Password</label>

              <div className="input-wrap">
                <LockKeyhole size={18} />
                <input
                  id="registerPassword"
                  type="password"
                  placeholder="Create a password (minimum 6 characters)"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </div>

              {registerError && (
                <div className="message error-message">
                  <AlertCircle size={17} />
                  {registerError}
                </div>
              )}

              <button
                type="submit"
                className="primary-button login-button"
                disabled={registerLoading}
              >
                {registerLoading
                  ? "Creating Account..."
                  : "Create Student Account"}
              </button>
            </form>

            <div className="login-bottom">
              <button onClick={() => openLogin("STUDENT")}>
                Already registered? Student Login
              </button>
            </div>

            <div className="login-bottom">
              <button onClick={goHome}>← Back to Home</button>
            </div>
          </div>
        </main>
      )}

      {/* LOGIN PAGE */}
      {page === "login" && (
        <main className="login-page">
          <div className="login-card">

            <div className="login-symbol">
              {role === "STUDENT" ? (
                <GraduationCap />
              ) : role === "STAFF" ? (
                <Users />
              ) : (
                <ShieldCheck />
              )}
            </div>

            <span className="login-eyebrow">
              WELCOME TO CAMPUSCARE
            </span>

            <h1>Login as {roleName[role]}</h1>

            <p className="login-description">
              Sign in to continue to your college portal.
            </p>

            {success && (
              <div className="message success-message">
                <CheckCircle size={17} />
                {success}
              </div>
            )}

            <form onSubmit={login}>
              <label htmlFor="email">
                Email Address / College ID
              </label>

              <div className="input-wrap">
                <Mail size={18} />
                <input
                  id="email"
                  type="text"
                  placeholder="Enter your email or college ID"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>

              <label htmlFor="password">Password</label>

              <div className="input-wrap">
                <LockKeyhole size={18} />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {error && (
                <div className="message error-message">
                  <AlertCircle size={17} />
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="primary-button login-button"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </form>

            {role === "STUDENT" && (
              <div className="student-register-box">
                <p>Don't have a student account?</p>

                <button
                  type="button"
                  className="register-account-button"
                  onClick={openRegister}
                >
                  <User size={17} />
                  Create Student Account
                  <ArrowRight size={16} />
                </button>
              </div>
            )}

            <div className="login-bottom">
              <button onClick={goHome}>← Back to Home</button>
            </div>

            <div className="role-switch">
              <span>Login as:</span>

              {["STUDENT", "STAFF", "ADMIN"].map((item) => (
                <button
                  key={item}
                  className={role === item ? "active" : ""}
                  onClick={() => openLogin(item)}
                >
                  {roleName[item]}
                </button>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* DASHBOARD */}
      {page === "dashboard" && user && (
        <>
          {/* STUDENT DASHBOARD */}
          {user.role === "STUDENT" ? (
            <main className="student-dashboard">

              <aside className="student-sidebar">
                <div className="student-sidebar-brand">
                  <span className="brand-icon">✦</span>
                  <span>CampusCare</span>
                </div>

                <div className="student-sidebar-user">
                  <div className="student-avatar">
                    <GraduationCap />
                  </div>

                  <div>
                    <strong>{user.name}</strong>
                    <span>Student Account</span>
                  </div>
                </div>

                <span className="sidebar-label">MAIN MENU</span>

                <button
                  className={studentSection === "overview" ? "active" : ""}
                  onClick={() => openStudentSection("overview")}
                >
                  <LayoutDashboard /> Dashboard
                </button>

                <button
                  className={studentSection === "raise" ? "active" : ""}
                  onClick={() => openStudentSection("raise")}
                >
                  <Plus /> Raise Complaint
                </button>

                <button
                  className={studentSection === "complaints" ? "active" : ""}
                  onClick={() => openStudentSection("complaints")}
                >
                  <FileText /> My Complaints
                </button>

                <button
                  className={studentSection === "track" ? "active" : ""}
                  onClick={() => openStudentSection("track")}
                >
                  <Clock /> Track Status
                </button>

                <button
                  className={studentSection === "profile" ? "active" : ""}
                  onClick={() => openStudentSection("profile")}
                >
                  <User /> My Profile
                </button>

                <div className="student-sidebar-bottom">
                  <button onClick={logout}>
                    <LogOut /> Logout
                  </button>
                </div>
              </aside>              <section className="student-main">

                <header className="student-topbar">
                  <div>
                    <span className="student-topbar-label">
                      STUDENT PORTAL
                    </span>

                    <h1>
                      {studentSection === "overview"
                        ? "Dashboard"
                        : studentSection === "raise"
                        ? "Raise a Complaint"
                        : studentSection === "complaints"
                        ? "My Complaints"
                        : studentSection === "track"
                        ? "Track Complaint Status"
                        : "My Profile"}
                    </h1>
                  </div>

                  <button
                    className="student-refresh-button"
                    onClick={refreshStudentData}
                    disabled={complaintLoading}
                  >
                    <RefreshCw size={17} />
                    Refresh
                  </button>
                </header>

                {complaintError && (
                  <div className="message error-message student-message">
                    <AlertCircle size={17} />
                    {complaintError}
                  </div>
                )}

                {complaintSuccess && (
                  <div className="message success-message student-message">
                    <CheckCircle size={17} />
                    {complaintSuccess}
                  </div>
                )}

                {/* STUDENT OVERVIEW */}
                {studentSection === "overview" && (
                  <>
                    <div className="student-welcome-card">
                      <div>
                        <span>WELCOME BACK</span>
                        <h2>Hello, {user.name}!</h2>

                        <p>
                          You can report campus problems and monitor
                          the progress of your complaints here.
                        </p>

                        <button
                          className="primary-button"
                          onClick={() => openStudentSection("raise")}
                        >
                          <Plus size={17} />
                          Raise New Complaint
                        </button>
                      </div>

                      <div className="student-welcome-icon">
                        <GraduationCap />
                      </div>
                    </div>

                    <div className="student-stat-grid">
                      {studentStatCards.map((item) => (
                        <article
                          className={`student-stat-card ${item.color}`}
                          key={item.label}
                        >
                          <div className="student-stat-icon">
                            {item.icon}
                          </div>

                          <span>{item.label}</span>
                          <strong>{item.value}</strong>
                        </article>
                      ))}
                    </div>

                    <div className="student-section-heading">
                      <div>
                        <h2>Recent Complaints</h2>
                        <p>Your latest submitted complaints.</p>
                      </div>

                      <button
                        onClick={() => openStudentSection("complaints")}
                      >
                        View All <ArrowRight size={16} />
                      </button>
                    </div>

                    {complaintLoading ? (
                      <div className="student-empty-state">
                        Loading your complaints...
                      </div>
                    ) : myComplaints.length > 0 ? (
                      <div className="student-complaint-list">
                        {myComplaints.slice(0, 3).map(renderComplaintCard)}
                      </div>
                    ) : (
                      <div className="student-empty-state">
                        <FileText />
                        <h3>No complaints yet</h3>

                        <p>
                          You have not submitted any complaints.
                          Click the button below to get started.
                        </p>

                        <button
                          className="primary-button"
                          onClick={() => openStudentSection("raise")}
                        >
                          <Plus size={17} />
                          Submit Complaint
                        </button>
                      </div>
                    )}
                  </>
                )}

                {/* RAISE COMPLAINT */}
                {studentSection === "raise" && (
                  <div className="student-content-card">

                    <div className="student-content-heading">
                      <div className="student-content-icon">
                        <FileText />
                      </div>

                      <div>
                        <h2>Submit a New Complaint</h2>
                        <p>Enter the details of the campus issue.</p>
                      </div>
                    </div>

                    <form
                      className="student-complaint-form"
                      onSubmit={submitComplaint}
                    >
                      <label htmlFor="complaintTitle">
                        Complaint Title *
                      </label>

                      <input
                        id="complaintTitle"
                        type="text"
                        placeholder="Example: Classroom fan not working"
                        value={complaintForm.title}
                        onChange={(e) =>
                          setComplaintForm({
                            ...complaintForm,
                            title: e.target.value,
                          })
                        }
                        required
                      />

                      <label htmlFor="complaintCategory">
                        Category *
                      </label>

                      <select
                        id="complaintCategory"
                        value={complaintForm.category}
                        onChange={(e) =>
                          setComplaintForm({
                            ...complaintForm,
                            category: e.target.value,
                          })
                        }
                        required
                      >
                        <option value="">Select complaint category</option>
                        <option value="Maintenance">Maintenance</option>
                        <option value="Electrical">Electrical</option>
                        <option value="Internet / Wi-Fi">Internet / Wi-Fi</option>
                        <option value="Classroom">Classroom</option>
                        <option value="Cleanliness">Cleanliness</option>
                        <option value="Water Supply">Water Supply</option>
                        <option value="Library">Library</option>
                        <option value="Other">Other</option>
                      </select>
                      <label htmlFor="complaintDepartment">Department *</label>

<select
  id="complaintDepartment"
  value={complaintForm.department}
  onChange={(e) =>
    setComplaintForm({
      ...complaintForm,
      department: e.target.value,
    })
  }
  required
>
  <option value="">Select department</option>

  {departments.map((dept) => (
    <option key={dept.id} value={dept.name}>
      {dept.name}
    </option>
  ))}
</select>

                      <label htmlFor="complaintLocation">
                        Location *
                      </label>

                      <input
                        id="complaintLocation"
                        type="text"
                        placeholder="Example: Block A, Room 101"
                        value={complaintForm.location}
                        onChange={(e) =>
                          setComplaintForm({
                            ...complaintForm,
                            location: e.target.value,
                          })
                        }
                        required
                      />

                      <label htmlFor="complaintDescription">
                        Complaint Description *
                      </label>

                      <textarea
                        id="complaintDescription"
                        rows="5"
                        placeholder="Explain the problem clearly..."
                        value={complaintForm.description}
                        onChange={(e) =>
                          setComplaintForm({
                            ...complaintForm,
                            description: e.target.value,
                          })
                        }
                        required
                      />

                      <label htmlFor="complaintImage">
                        Image URL (Optional)
                      </label>

                      <input
                        id="complaintImage"
                        type="url"
                        placeholder="Paste an image URL if available"
                        value={complaintForm.image}
                        onChange={(e) =>
                          setComplaintForm({
                            ...complaintForm,
                            image: e.target.value,
                          })
                        }
                      />

                      <p className="student-form-hint">
                        The optional image field accepts an image URL.
                        It does not upload a file from your computer.
                      </p>

                      <button
                        type="submit"
                        className="primary-button student-submit-button"
                        disabled={complaintLoading}
                      >
                        <Send size={17} />

                        {complaintLoading
                          ? "Submitting..."
                          : "Submit Complaint"}
                      </button>
                    </form>
                  </div>
                )}

                {/* MY COMPLAINTS */}
                {studentSection === "complaints" && (
                  <div className="student-content-card">

                    <div className="student-section-heading">
                      <div>
                        <h2>All My Complaints</h2>
                        <p>
                          View the complaints submitted using your account.
                        </p>
                      </div>

                      <button
                        onClick={() => loadMyComplaints(user.token)}
                        disabled={complaintLoading}
                      >
                        <RefreshCw size={16} /> Refresh
                      </button>
                    </div>

                    {complaintLoading ? (
                      <div className="student-empty-state">
                        Loading complaints...
                      </div>
                    ) : myComplaints.length > 0 ? (
                      <div className="student-complaint-list">
                        {myComplaints.map(renderComplaintCard)}
                      </div>
                    ) : (
                      <div className="student-empty-state">
                        <FileText />
                        <h3>No complaints found</h3>
                        <p>
                          You have not submitted any complaints yet.
                        </p>

                        <button
                          className="primary-button"
                          onClick={() => openStudentSection("raise")}
                        >
                          <Plus size={17} />
                          Raise Complaint
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* TRACK STATUS */}
                {studentSection === "track" && (
                  <div className="student-content-card">

                    <div className="student-content-heading">
                      <div className="student-content-icon">
                        <Clock />
                      </div>

                      <div>
                        <h2>Track Your Complaints</h2>
                        <p>
                          Check the current status of each complaint.
                        </p>
                      </div>
                    </div>

                    {complaintLoading ? (
                      <div className="student-empty-state">
                        Loading complaint status...
                      </div>
                    ) : myComplaints.length > 0 ? (
                      <div className="student-track-list">
                        {myComplaints.map((complaint) => {
                          const stages = [
                            "SUBMITTED",
                            "ASSIGNED",
                            "IN_PROGRESS",
                            "RESOLVED",
                          ];

                          const currentIndex = stages.indexOf(
                            String(
                              complaint.status || "SUBMITTED"
                            ).toUpperCase()
                          );

                          return (
                            <article
                              className="student-track-card"
                              key={complaint.id}
                            >
                              <div className="track-card-heading">
                                <div>
                                  <span>
                                    Complaint #{complaint.id}
                                  </span>
                                  <h3>{complaint.title}</h3>
                                </div>

                                <span
                                  className={`status-badge ${getStatusClass(
                                    complaint.status
                                  )}`}
                                >
                                  {getStatusLabel(complaint.status)}
                                </span>
                              </div>

                              <div className="complaint-progress">
                                {stages.map((stage, index) => (
                                  <div
                                    className={`progress-stage ${
                                      currentIndex >= index
                                        ? "completed"
                                        : ""
                                    }`}
                                    key={stage}
                                  >
                                    <div className="progress-dot">
                                      {currentIndex >= index ? (
                                        <CheckCircle size={17} />
                                      ) : (
                                        <span>{index + 1}</span>
                                      )}
                                    </div>

                                    <span>
                                      {stage.replaceAll("_", " ")}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="student-empty-state">
                        <Clock />
                        <h3>No status to track</h3>
                        <p>
                          Submit a complaint to track its progress.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* PROFILE */}
                {studentSection === "profile" && (
                  <div className="student-content-card">

                    <div className="student-content-heading">
                      <div className="student-content-icon">
                        <User />
                      </div>

                      <div>
                        <h2>My Profile</h2>
                        <p>Your account information.</p>
                      </div>
                    </div>

                    <div className="student-profile-card">
                      <div className="profile-avatar">
                        <GraduationCap />
                      </div>

                      <h2>{user.name}</h2>
                      <span>Student</span>

                      <div className="profile-detail">
                        <Mail />
                        <div>
                          <small>Email Address</small>
                          <strong>{user.email}</strong>
                        </div>
                      </div>

                      <div className="profile-detail">
                        <ShieldCheck />
                        <div>
                          <small>Account Role</small>
                          <strong>{user.role}</strong>
                        </div>
                      </div>

                      <div className="profile-detail">
                        <FileText />
                        <div>
                          <small>Total Complaints</small>
                          <strong>
                            {stats?.totalComplaints ?? myComplaints.length}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              </section>
            </main>

          ) : user.role === "STAFF" ? (

            /* STAFF DASHBOARD */
            <main className="staff-dashboard">

              <aside className="staff-sidebar">
                <div className="staff-brand">
                  <span>✦</span> CampusCare
                </div>

                <div className="staff-user">
                  <div className="staff-avatar">
                    <Users />
                  </div>

                  <div>
                    <strong>{user.name}</strong>
                    <span>Staff Account</span>
                  </div>
                </div>

                <span className="staff-menu-label">MAIN MENU</span>

                <button className="staff-menu-active">
                  <LayoutDashboard />
                  Dashboard
                </button>

                <button
                  onClick={refreshStaffData}
                  disabled={staffLoading}
                >
                  <RefreshCw />
                  Refresh Complaints
                </button>

                <div className="staff-sidebar-bottom">
                  <button onClick={logout}>
                    <LogOut />
                    Logout
                  </button>
                </div>
              </aside>

              <section className="staff-main">

                <header className="staff-topbar">
                  <div>
                    <span>STAFF PORTAL / OVERVIEW</span>
                    <h1>Staff Dashboard</h1>
                    <p>
                      Manage and resolve your assigned campus complaints.
                    </p>
                  </div>

                  <button
                    className="staff-refresh"
                    onClick={refreshStaffData}
                    disabled={staffLoading}
                  >
                    <RefreshCw size={17} />
                    Refresh
                  </button>
                </header>

                <div className="staff-welcome">
                  <div>
                    <span>WELCOME BACK</span>
                    <h2>Hello, {user.name}!</h2>
                    <p>
                      Review your assigned complaints and update their progress.
                    </p>
                  </div>

                  <div className="staff-welcome-icon">
                    <ShieldCheck />
                  </div>
                </div>

                {/* STAFF STATISTICS */}
                <div className="staff-stat-grid">

                  <article className="staff-stat-card blue">
                    <div><FileText /></div>
                    <span>Total Assigned</span>
                    <strong>
                      {stats?.totalAssignedComplaints ?? 0}
                    </strong>
                  </article>

                  <article className="staff-stat-card orange">
                    <div><Clock /></div>
                    <span>In Progress</span>
                    <strong>
                      {stats?.inProgressComplaints ?? 0}
                    </strong>
                  </article>

                  <article className="staff-stat-card green">
                    <div><CheckCircle /></div>
                    <span>Resolved</span>
                    <strong>
                      {stats?.resolvedComplaints ?? 0}
                    </strong>
                  </article>

                </div>

                {/* STAFF MESSAGES */}
                {staffError && (
                  <div className="message error-message">
                    <AlertCircle size={17} />
                    {staffError}
                  </div>
                )}

                {staffSuccess && (
                  <div className="message success-message">
                    <CheckCircle size={17} />
                    {staffSuccess}
                  </div>
                )}

                {/* COMPLAINT LIST HEADING */}
                <div className="staff-complaints-heading">
                  <div>
                    <h2>Assigned Complaints</h2>
                    <p>
                      Complaints assigned to your staff account.
                    </p>
                  </div>

                  <span>{staffComplaints.length} Complaints</span>
                </div>

                {staffLoading ? (
                  <div className="staff-empty">
                    <RefreshCw />
                    <h3>Loading complaints...</h3>
                    <p>
                      Please wait while we fetch your assigned complaints.
                    </p>
                  </div>
                ) : staffComplaints.length > 0 ? (
                  <div className="staff-complaint-list">
                    {staffComplaints.map((complaint) => (
                      <article
                        className="staff-complaint-card"
                        key={complaint.assignmentId}
                      >
                        <div className="staff-complaint-header">
                          <div>
                            <span className="staff-complaint-id">
                              COMPLAINT #{complaint.complaintId}
                            </span>

                            <h3>{complaint.title}</h3>
                          </div>

                          <span
                            className={`status-badge ${getStatusClass(
                              complaint.status
                            )}`}
                          >
                            {getStatusLabel(complaint.status)}
                          </span>
                        </div>

                        <p className="staff-complaint-description">
                          {complaint.description}
                        </p>

                        <div className="staff-detail-grid">

                          <div>
                            <small><User size={14} /> Student</small>
                            <strong>
                              {complaint.studentName || "Not available"}
                            </strong>
                          </div>

                          <div>
                            <small><FileText size={14} /> Category</small>
                            <strong>
                              {complaint.category || "Not specified"}
                            </strong>
                          </div>

                          <div>
                            <small><Building2 size={14} /> Department</small>
                            <strong>
  {complaint.department?.departmentName ||
    complaint.department?.name ||
    (typeof complaint.department === "string"
      ? complaint.department
      : "Not specified")}
</strong>
                          </div>

                          <div>
                            <small><MapPin size={14} /> Location</small>
                            <strong>
                              {complaint.location || "Not specified"}
                            </strong>
                          </div>

                          <div>
                            <small><Clock size={14} /> Submitted</small>
                            <strong>
                              {complaint.submittedAt
                                ? new Date(complaint.submittedAt).toLocaleDateString()
                                : "Not available"}
                            </strong>
                          </div>

                          <div>
                            <small><Users size={14} /> Assigned</small>
                            <strong>
                              {complaint.assignedAt
                                ? new Date(complaint.assignedAt).toLocaleDateString()
                                : "Not available"}
                            </strong>
                          </div>

                        </div>

                        {complaint.remarks && (
                          <div className="staff-existing-remarks">
                            <strong>Previous Remarks:</strong>
                            <p>{complaint.remarks}</p>
                          </div>
                        )}

                        {complaint.image && (
                          <div className="staff-complaint-image">
                            <a
                              href={complaint.image}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <Eye size={16} />
                              View Complaint Image
                            </a>
                          </div>
                        )}

                        {complaint.status !== "RESOLVED" ? (
                          <div className="staff-update-area">

                            <label>Update Remarks</label>

                            <textarea
                              rows="2"
                              placeholder="Enter your work update or resolution remarks..."
                              value={staffRemarks[complaint.complaintId] || ""}
                              onChange={(e) =>
                                setStaffRemarks({
                                  ...staffRemarks,
                                  [complaint.complaintId]: e.target.value,
                                })
                              }
                            />

                            <div className="staff-action-buttons">

                              {complaint.status !== "IN_PROGRESS" && (
                                <button
                                  className="staff-progress-button"
                                  disabled={staffUpdatingId === complaint.complaintId}
                                  onClick={() =>
                                    updateStaffComplaintStatus(
                                      complaint.complaintId,
                                      "IN_PROGRESS"
                                    )
                                  }
                                >
                                  <RefreshCw size={16} />

                                  {staffUpdatingId === complaint.complaintId
                                    ? "Updating..."
                                    : "Start Working"}
                                </button>
                              )}

                              <button
                                className="staff-resolve-button"
                                disabled={staffUpdatingId === complaint.complaintId}
                                onClick={() =>
                                  updateStaffComplaintStatus(
                                    complaint.complaintId,
                                    "RESOLVED"
                                  )
                                }
                              >
                                <CheckCircle size={16} />
                                Mark as Resolved
                              </button>

                            </div>
                          </div>
                        ) : (
                          <div className="staff-resolved-message">
                            <CheckCircle size={18} />
                            This complaint has been resolved.
                          </div>
                        )}

                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="staff-empty">
                    <FileText />
                    <h3>No Assigned Complaints</h3>
                    <p>
                      There are currently no complaints assigned to your account.
                    </p>

                    <button
                      className="staff-refresh"
                      onClick={refreshStaffData}
                    >
                      <RefreshCw size={16} />
                      Check Again
                    </button>
                  </div>
                )}

              </section>
            </main>
) : (
  /* ADMIN DASHBOARD */
  <main className="admin-dashboard">
    {/* ADMIN SIDEBAR */}
    <aside className="admin-sidebar">

      <div className="admin-brand">
        <span>✦</span>
        CampusCare
      </div>

      <div className="admin-user">
        <div className="admin-avatar">
          <ShieldCheck size={22} />
        </div>

        <div>
          <strong>{user.name}</strong>
          <span>Administrator</span>
        </div>
      </div>

      <p className="admin-menu-label">MAIN MENU</p>

      <nav className="admin-nav">
        {[
          ["overview", "Overview", LayoutDashboard],
          ["complaints", "Complaints", FileText],
          ["staff", "Manage Staff", Users],
          ["students", "Students", GraduationCap],
          ["departments", "Departments", Building2],
          ["assignments", "Assignments", Users],
          ["analytics", "Analytics", Clock],
        ].map(([section, label, Icon]) => (
          <button
            key={section}
            type="button"
            className={adminSection === section ? "active" : ""}
            onClick={() => {
              setAdminSection(section);
              setCreateStaffError("");
              setCreateStaffSuccess("");
            }}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="admin-sidebar-bottom">
        <button type="button" onClick={logout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>

    </aside>

    {/* ADMIN MAIN CONTENT */}
    <section className="admin-main">

      <header className="admin-topbar">
        <div>
          <span>CAMPUSCARE / ADMIN PORTAL</span>

          <h1>
            {adminSection === "overview"
              ? "Admin Dashboard"
              : adminSection === "staff"
              ? "Manage Staff"
              : adminSection === "complaints"
              ? "Complaint Management"
              : adminSection === "students"
              ? "Student Management"
              : adminSection === "departments"
              ? "Departments"
              : adminSection === "assignments"
              ? "Staff Assignments"
              : "CampusCare Analytics"}
          </h1>

          <p>
            Welcome back, {user.name}. Manage your college campus support activities.
          </p>
        </div>

        <button
          type="button"
          className="outline-button"
          onClick={() => loadDashboard("ADMIN", user.token)}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </header>

      <div className="admin-content">


{/* ADMIN OVERVIEW */}
{adminSection === "overview" && (() => {
  const getValue = (keyword) =>
    Number(
      statItems.find((item) =>
        item.label.toLowerCase().includes(keyword)
      )?.value ?? 0
    );

  const total = getValue("total");
  const submitted = getValue("submitted");
  const assigned = getValue("assigned");
  const inProgress = getValue("in progress");
  const resolved = getValue("resolved");
  const pending = submitted + assigned;

  const percentage = (value) =>
    total > 0 ? Math.round((value / total) * 100) : 0;

  const complaintList = Array.isArray(adminComplaints)
    ? adminComplaints
    : [];

  const departmentCounts = complaintList.reduce((result, complaint) => {
    const department =
      complaint.department?.name ||
      complaint.departmentName ||
      complaint.department ||
      "Other";

    result[department] = (result[department] || 0) + 1;
    return result;
  }, {});

  const departments = Object.entries(departmentCounts)
    .sort((a, b) => b[1] - a[1]);

  const chartTotal = submitted + assigned + inProgress + resolved;

  const chartPercentage = (value) =>
    chartTotal > 0 ? (value / chartTotal) * 100 : 0;

  const submittedEnd = chartPercentage(submitted);
  const assignedEnd = submittedEnd + chartPercentage(assigned);
  const progressEnd = assignedEnd + chartPercentage(inProgress);

  return (
    <div className="analytics-dashboard">

      <div className="analytics-heading">
        <div>
          <span className="analytics-eyebrow">OVERVIEW</span>
          <h2>Campus Performance</h2>
          <p>Monitor complaints, resolutions and department activity.</p>
        </div>

        <span className="analytics-live">● Live Statistics</span>
      </div>

      {/* STATISTIC CARDS */}
      <section className="analytics-stats">

        <article className="analytics-card total-card">
          <span>Total Complaints</span>
          <h2>{total}</h2>
          <small>All recorded complaints</small>
          <div className="analytics-card-icon">▤</div>
        </article>

        <article className="analytics-card pending-card">
          <span>Pending Complaints</span>
          <h2>{pending}</h2>
          <small>{percentage(pending)}% of total complaints</small>
          <div className="analytics-card-icon">◷</div>
        </article>

        <article className="analytics-card progress-card">
          <span>In Progress</span>
          <h2>{inProgress}</h2>
          <small>{percentage(inProgress)}% of total complaints</small>
          <div className="analytics-card-icon">↻</div>
        </article>

        <article className="analytics-card resolved-card">
          <span>Resolved</span>
          <h2>{resolved}</h2>
          <small>{percentage(resolved)}% of total complaints</small>
          <div className="analytics-card-icon">✓</div>
        </article>

      </section>

      {/* CHARTS */}
      <section className="analytics-charts">

        <article className="analytics-panel">
          <div className="analytics-panel-heading">
            <div>
              <h3>Complaint Status Analysis</h3>
              <p>Distribution of complaints by status</p>
            </div>
          </div>

          <div className="status-chart-area">

            <div
              className="status-donut"
              style={{
                background: chartTotal > 0
                  ? `conic-gradient(
                      #f59e0b 0% ${submittedEnd}%,
                      #6366f1 ${submittedEnd}% ${assignedEnd}%,
                      #0ea5e9 ${assignedEnd}% ${progressEnd}%,
                      #10b981 ${progressEnd}% 100%
                    )`
                  : "#e5e7eb"
              }}
            >
              <div className="donut-center">
                <strong>{total}</strong>
                <span>Total</span>
              </div>
            </div>

            <div className="chart-legend">
              <div><i className="legend-submitted"></i>
                <span>Submitted</span><strong>{submitted}</strong>
              </div>
              <div><i className="legend-assigned"></i>
                <span>Assigned</span><strong>{assigned}</strong>
              </div>
              <div><i className="legend-progress"></i>
                <span>In Progress</span><strong>{inProgress}</strong>
              </div>
              <div><i className="legend-resolved"></i>
                <span>Resolved</span><strong>{resolved}</strong>
              </div>
            </div>

          </div>
        </article>

        <article className="analytics-panel">
          <div className="analytics-panel-heading">
            <div>
              <h3>Resolution Performance</h3>
              <p>Resolved complaints compared with total</p>
            </div>
          </div>

          <div className="resolution-content">
            <div className="resolution-number">
              {percentage(resolved)}%
            </div>
            <div className="resolution-track">
              <div
                className="resolution-fill"
                style={{ width: `${percentage(resolved)}%` }}
              ></div>
            </div>
            <p>{resolved} out of {total} complaints resolved.</p>
          </div>

          <div className="resolution-summary">
            <div>
              <span>Pending / Assigned</span>
              <strong>{pending}</strong>
            </div>
            <div>
              <span>In Progress</span>
              <strong>{inProgress}</strong>
            </div>
            <div>
              <span>Resolved</span>
              <strong>{resolved}</strong>
            </div>
          </div>
        </article>

      </section>

      {/* DEPARTMENT ANALYSIS */}
      <section className="analytics-panel department-panel">
        <div className="analytics-panel-heading">
          <div>
            <h3>Department-wise Analysis</h3>
            <p>Complaints received from each department</p>
          </div>
        </div>

        {departments.length > 0 ? (
          departments.map(([name, count]) => (
            <div className="department-row" key={name}>
              <div className="department-info">
                <span>{name}</span>
                <strong>{count}</strong>
              </div>
              <div className="department-track">
                <div
                  className="department-fill"
                  style={{
                    width: `${Math.min(
                      (count / Math.max(...departments.map((item) => item[1]))) * 100,
                      100
                    )}%`
                  }}
                ></div>
              </div>
            </div>
          ))
        ) : (
          <p className="analytics-empty">
            No department complaint data available.
          </p>
        )}
      </section>

      {/* RECENT COMPLAINTS */}
      <section className="analytics-panel recent-panel">
        <div className="analytics-panel-heading">
          <div>
            <h3>Recent Complaints</h3>
            <p>Latest complaints received by CampusCare</p>
          </div>
        </div>

        {complaintList.length > 0 ? (
          <div className="analytics-table-wrap">
            <table className="analytics-table">
              <thead>
                <tr>
                  <th>Complaint</th>
                  <th>Department</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {complaintList.slice(0, 5).map((complaint, index) => (
                  <tr key={complaint.id || index}>
                    <td>{complaint.title || "Untitled complaint"}</td>
                    <td>
                      {complaint.department?.name ||
                        complaint.departmentName ||
                        complaint.department ||
                        "N/A"}
                    </td>
                    <td>
                      <span className={`analytics-status ${String(
                        complaint.status || "UNKNOWN"
                      ).toLowerCase().replaceAll("_", "-")}`}>
                        {String(complaint.status || "UNKNOWN").replaceAll("_", " ")}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="analytics-empty">
            No complaint records available.
          </p>
        )}
      </section>

    </div>
  );
})()}

{/* MANAGE STAFF */}
{adminSection === "staff" && (
  <section className="admin-staff-modern">
    {/* PAGE HEADER */}
    <div className="staff-page-header">
      <div>
        <span className="staff-eyebrow">CAMPUSCARE / ADMIN PORTAL</span>
        <h2>Manage Staff</h2>
        <p>
          Create, register and manage your college staff accounts.
        </p>
      </div>

      <button
        type="button"
        className="staff-refresh-button"
        onClick={loadAdminStaff}
        disabled={staffListLoading}
      >
        <RefreshCw size={16} />
        {staffListLoading ? "Refreshing..." : "Refresh"}
      </button>
    </div>

    {/* SUCCESS MESSAGE */}
    {createStaffSuccess && (
      <div className="staff-alert staff-alert-success">
        <CheckCircle size={19} />
        <span>{createStaffSuccess}</span>
      </div>
    )}

    {/* ERROR MESSAGE */}
    {createStaffError && (
      <div className="staff-alert staff-alert-error">
        <AlertCircle size={19} />
        <span>{createStaffError}</span>
      </div>
    )}

    {/* CREATE STAFF FORM */}
    <div className="staff-form-card">

      <div className="staff-section-heading">
        <div className="staff-heading-icon">
          <UserPlus size={22} />
        </div>

        <div>
          <h3>Create Staff Account</h3>
          <p>Add a new staff member to the CampusCare system.</p>
        </div>
      </div>

      <form
        className="staff-modern-form"
        onSubmit={createStaff}
      >

        <div className="staff-form-grid">

          {/* STAFF NAME */}
          <div className="staff-form-group">
            <label htmlFor="staffName">
              Staff Name <span>*</span>
            </label>

            <input
              id="staffName"
              type="text"
              placeholder="Enter staff full name"
              value={staffForm.name}
              onChange={(e) =>
                setStaffForm({
                  ...staffForm,
                  name: e.target.value,
                })
              }
              required
            />
          </div>

          {/* STAFF ID */}
          <div className="staff-form-group">
            <label htmlFor="staffId">
              Staff ID <span>*</span>
            </label>

            <input
              id="staffId"
              type="text"
              placeholder="Enter staff ID"
              value={staffForm.staffId}
              onChange={(e) =>
                setStaffForm({
                  ...staffForm,
                  staffId: e.target.value,
                })
              }
              required
            />
          </div>

          {/* EMAIL */}
          <div className="staff-form-group">
            <label htmlFor="staffEmail">
              Email Address <span>*</span>
            </label>

            <input
              id="staffEmail"
              type="email"
              placeholder="Enter staff email address"
              value={staffForm.email}
              onChange={(e) =>
                setStaffForm({
                  ...staffForm,
                  email: e.target.value,
                })
              }
              required
            />
          </div>

          {/* DEPARTMENT */}
          <div className="staff-form-group">
            <label htmlFor="staffDepartment">
              Department <span>*</span>
            </label>

            <select
              id="staffDepartment"
              value={staffForm.department}
              onChange={(e) =>
                setStaffForm({
                  ...staffForm,
                  department: e.target.value,
                })
              }
              required
            >
              <option value="">Select department</option>
              <option value="Computer Applications">Computer Applications</option>
              <option value="Computer Science">Computer Science</option>
              <option value="IT Department">IT Department</option>
              <option value="Electrical">Electrical</option>
              <option value="Infrastructure">Infrastructure</option>
              <option value="Library">Library</option>
              <option value="Sanitation">Sanitation</option>
              <option value="Management">Management</option>
            </select>
          </div>

          {/* PASSWORD */}
          <div className="staff-form-group staff-password-group">
            <label htmlFor="staffPassword">
              Temporary Password <span>*</span>
            </label>

            <input
              id="staffPassword"
              type="password"
              placeholder="Minimum 6 characters"
              value={staffForm.password}
              onChange={(e) =>
                setStaffForm({
                  ...staffForm,
                  password: e.target.value,
                })
              }
              minLength={6}
              required
            />

            <small>
              The staff member can use this password to log in.
            </small>
          </div>

        </div>

        {/* FORM FOOTER */}
        <div className="staff-form-footer">
          <p>
            <span>*</span> Required fields
          </p>

          <button
            type="submit"
            className="staff-create-button"
            disabled={createStaffLoading}
          >
            <Plus size={18} />

            {createStaffLoading
              ? "Creating Account..."
              : "Create Staff Account"}
          </button>
        </div>

      </form>
    </div>

    {/* REGISTERED STAFF */}
    <div className="staff-list-card">

      <div className="staff-list-header">
        <div>
          <span className="staff-eyebrow">STAFF DIRECTORY</span>
          <h3>Registered Staff</h3>
          <p>View all staff accounts registered in CampusCare.</p>
        </div>

        <button
          type="button"
          className="staff-refresh-button"
          onClick={loadAdminStaff}
          disabled={staffListLoading}
        >
          <RefreshCw size={16} />
          {staffListLoading ? "Loading..." : "Refresh Staff"}
        </button>
      </div>

      {/* STAFF SUMMARY */}
      <div className="staff-total-card">
        <div className="staff-total-icon">
          <Users size={23} />
        </div>

        <div>
          <span>Total Staff</span>
          <strong>{adminStaff.length}</strong>
          <small>Registered staff accounts</small>
        </div>
      </div>

      {/* LOADING */}
      {staffListLoading && (
        <div className="staff-empty-message">
          Loading staff accounts...
        </div>
      )}

      {/* ERROR */}
      {staffListError && (
        <div className="staff-alert staff-alert-error">
          <AlertCircle size={18} />
          {staffListError}
        </div>
      )}

      {/* STAFF TABLE */}
      {!staffListLoading && !staffListError && (
        adminStaff.length > 0 ? (

          <div className="staff-table-wrap">
            <table className="staff-modern-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Staff Name</th>
                  <th>Staff ID</th>
                  <th>Email Address</th>
                  <th>Department</th>
                </tr>
              </thead>

              <tbody>
                {adminStaff.map((staff, index) => (
                  <tr key={staff.id || index}>

                    <td>
                      <span className="staff-id-label">
                        #{staff.id || "—"}
                      </span>
                    </td>

                    <td>
                      <div className="staff-name-cell">
                        <div className="staff-avatar">
                          {(staff.name || "S")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <strong>{staff.name || "—"}</strong>
                      </div>
                    </td>

                    <td>
                      {staff.studentId || "—"}
                    </td>

                    <td>
                      {staff.email || "—"}
                    </td>

                    <td>
                      <span className="staff-department-label">
                        {typeof staff.department === "string"
                          ? staff.department
                          : staff.department?.name ||
                            staff.department?.departmentName ||
                            "—"}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        ) : (

          <div className="staff-empty-message">
            <Users size={34} />
            <h3>No registered staff found</h3>
            <p>Create your first staff account using the form above.</p>
          </div>

        )
      )}

    </div>

  </section>
)}

{/* ADMIN COMPLAINTS */}
{adminSection === "complaints" && (
  <section className="admin-page-section modern-complaints-page">

    {/* PAGE HEADER */}
    <div className="complaints-page-header">
      <div>
        <span className="complaints-eyebrow">CAMPUSCARE / ADMIN PORTAL</span>
        <h2>Complaint Management</h2>
        <p>Monitor, review and manage all student complaints.</p>
      </div>

      <button
        className="complaints-refresh-btn"
        onClick={loadAdminComplaints}
        disabled={adminComplaintsLoading}
      >
        <RefreshCw size={16} />
        {adminComplaintsLoading ? "Refreshing..." : "Refresh"}
      </button>
    </div>

    {/* LOADING */}
    {adminComplaintsLoading && (
      <div className="complaints-message">
        Loading complaints...
      </div>
    )}

    {/* ERROR */}
    {adminComplaintsError && (
      <div className="error-message">
        {adminComplaintsError}
      </div>
    )}

    {assignmentActionMessage && (
      <div className="message">
        {assignmentActionMessage}
      </div>
    )}

    {staffListError && (
      <div className="error-message">
        {staffListError}
      </div>
    )}

    {!adminComplaintsLoading && !adminComplaintsError && (
      <>
        {/* SUMMARY CARD */}
        <div className="complaints-summary-grid">
          <article className="complaints-summary-card">
            <div className="complaints-summary-icon">
              <FileText size={23} />
            </div>

            <div>
              <span>Total Complaints</span>
              <strong>{adminComplaints.length}</strong>
              <small>All recorded complaints</small>
            </div>
          </article>

          <article className="complaints-summary-card">
            <div className="complaints-summary-icon pending-icon">
              <Clock size={23} />
            </div>

            <div>
              <span>Pending</span>
              <strong>
                {adminComplaints.filter(c =>
                  ["SUBMITTED", "ASSIGNED"].includes(
                    String(c.status || "").toUpperCase()
                  )
                ).length}
              </strong>
              <small>Awaiting completion</small>
            </div>
          </article>

          <article className="complaints-summary-card">
            <div className="complaints-summary-icon progress-icon">
              <RefreshCw size={23} />
            </div>

            <div>
              <span>In Progress</span>
              <strong>
                {adminComplaints.filter(c =>
                  String(c.status || "").toUpperCase() === "IN_PROGRESS"
                ).length}
              </strong>
              <small>Currently being handled</small>
            </div>
          </article>

          <article className="complaints-summary-card">
            <div className="complaints-summary-icon resolved-icon">
              <CheckCircle size={23} />
            </div>

            <div>
              <span>Resolved</span>
              <strong>
                {adminComplaints.filter(c =>
                  String(c.status || "").toUpperCase() === "RESOLVED"
                ).length}
              </strong>
              <small>Successfully completed</small>
            </div>
          </article>
        </div>

        {/* COMPLAINT TABLE */}
        <div className="complaints-table-card">

          <div className="complaints-table-heading">
            <div>
              <h3>All Complaints</h3>
              <p>Review complaint details and current status.</p>
            </div>

            <span className="complaints-count">
              {adminComplaints.length} Records
            </span>
          </div>

          {adminComplaints.length === 0 ? (
            <div className="complaints-empty">
              <FileText size={35} />
              <h3>No complaints found</h3>
              <p>Student complaints will appear here.</p>
            </div>
          ) : (
            <div className="table-wrap complaints-table-wrap">
              <table className="modern-complaints-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Complaint</th>
                    <th>Category</th>
                    <th>Department</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {adminComplaints.map((complaint, index) => {
                    const status = String(
                      complaint.status || "SUBMITTED"
                    ).toUpperCase();

                    const department =
                      typeof complaint.department === "string"
                        ? complaint.department
                        : complaint.department?.departmentName ||
                          complaint.department?.name ||
                          complaint.department?.department ||
                          complaint.departmentName ||
                          "—";

                    return (
                      <tr key={complaint.id || index}>
                        <td>
                          <span className="complaint-id">
                            #{complaint.id || "—"}
                          </span>
                        </td>

                        <td className="complaint-title-cell">
                          {typeof complaint.title === "string"
                            ? complaint.title
                            : "—"}
                        </td>

                        <td>
                          {typeof complaint.category === "string"
                            ? complaint.category
                            : "—"}
                        </td>

                        <td>
                          <span className="complaint-department">
                            {department}
                          </span>
                        </td>

                        <td>
                          {typeof complaint.location === "string"
                            ? complaint.location
                            : "—"}
                        </td>

                        <td>
                          <span
                            className={`complaint-status-badge ${
                              status === "RESOLVED"
                                ? "status-resolved"
                                : status === "IN_PROGRESS"
                                ? "status-progress"
                                : status === "ASSIGNED"
                                ? "status-assigned"
                                : "status-submitted"
                            }`}
                          >
                            {status.replaceAll("_", " ")}
                          </span>
                        </td>

                        <td>
                          {complaint.submittedAt
                            ? new Date(
                                complaint.submittedAt
                              ).toLocaleDateString()
                            : "—"}
                        </td>

                        <td>
                          {(() => {
                            const existingAssignment = adminAssignments.find(
                              (assignment) =>
                                Number(
                                  assignment.complaint?.id ??
                                  assignment.complaintId ??
                                  assignment.complaint
                                ) === Number(complaint.id)
                            );

                            if (existingAssignment || status !== "SUBMITTED") {
                              const assignedStaff =
                                existingAssignment?.staff?.name ||
                                existingAssignment?.staffName ||
                                "Staff assigned";
                              return (
                                <span className="complaint-status-badge status-assigned">
                                  {existingAssignment ? assignedStaff : status.replaceAll("_", " ")}
                                </span>
                              );
                            }

                            return (
                              <div style={{ display: "flex", gap: "8px", minWidth: "210px" }}>
                                <select
                                  aria-label={`Select staff for complaint ${complaint.id}`}
                                  value={selectedStaffByComplaint[complaint.id] || ""}
                                  onChange={(event) =>
                                    setSelectedStaffByComplaint((previous) => ({
                                      ...previous,
                                      [complaint.id]: event.target.value,
                                    }))
                                  }
                                  disabled={staffListLoading || assigningComplaintId === complaint.id}
                                  style={{ minWidth: "125px", padding: "8px", borderRadius: "8px" }}
                                >
                                  <option value="">
                                    {staffListLoading ? "Loading staff..." : "Select staff"}
                                  </option>
                                  {adminStaff.map((staff) => (
                                    <option key={staff.id} value={staff.id}>
                                      {staff.name || staff.email || `Staff #${staff.id}`}
                                    </option>
                                  ))}
                                </select>

                                <button
                                  type="button"
                                  className="primary-button"
                                  onClick={() => assignComplaintToStaff(complaint.id)}
                                  disabled={
                                    !selectedStaffByComplaint[complaint.id] ||
                                    assigningComplaintId === complaint.id ||
                                    staffListLoading
                                  }
                                >
                                  {assigningComplaintId === complaint.id ? "Assigning..." : "Assign"}
                                </button>
                              </div>
                            );
                          })()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </>
    )}
  </section>
)}




{/* ADMIN STUDENTS */}
{adminSection === "students" && (
  <section className="admin-students-modern">

    {/* PAGE HEADER */}
    <div className="students-page-header">
      <div>
        <span className="students-eyebrow">ADMINISTRATION / STUDENTS</span>
        <h2>Student Management</h2>
        <p>Manage student records and monitor registered accounts.</p>
      </div>

      <button
        type="button"
        className="students-refresh-button"
        onClick={loadAdminStudents}
        disabled={studentsLoading}
      >
        <RefreshCw size={17} />
        {studentsLoading ? "Refreshing..." : "Refresh"}
      </button>
    </div>

    {/* STATISTICS */}
    <div className="students-summary-grid">
      <article className="students-summary-card">
        <div className="students-summary-icon blue">
          <GraduationCap size={23} />
        </div>
        <div>
          <span>Total Students</span>
          <strong>{adminStudents.length}</strong>
          <small>Registered student accounts</small>
        </div>
      </article>

      <article className="students-summary-card">
        <div className="students-summary-icon purple">
          <Users size={23} />
        </div>
        <div>
          <span>Departments Represented</span>
          <strong>
            {new Set(
              adminStudents
                .map((student) =>
                  typeof student.department === "string"
                    ? student.department
                    : student.department?.name ||
                      student.department?.departmentName ||
                      ""
                )
                .filter(Boolean)
            ).size}
          </strong>
          <small>Departments with student records</small>
        </div>
      </article>
    </div>

    {/* DIRECTORY */}
    <div className="students-list-card">

      <div className="students-list-header">
        <div>
          <span className="students-eyebrow">STUDENT DIRECTORY</span>
          <h3>Registered Students</h3>
          <p>Search, filter and manage student accounts.</p>
        </div>

        <span className="students-count-label">
          {adminStudents.length} Total Records
        </span>
      </div>

      {/* SEARCH AND FILTER */}
      <div className="students-toolbar">

        <div className="students-search-box">
          <input
            type="text"
            placeholder="Search name, student ID or email..."
            value={studentSearch}
            onChange={(e) => setStudentSearch(e.target.value)}
          />
        </div>

        <select
          className="students-filter-select"
          value={studentDepartmentFilter}
          onChange={(e) =>
            setStudentDepartmentFilter(e.target.value)
          }
        >
          <option value="ALL">All Departments</option>

          {[...new Set(
            adminStudents
              .map((student) =>
                typeof student.department === "string"
                  ? student.department
                  : student.department?.name ||
                    student.department?.departmentName ||
                    ""
              )
              .filter(Boolean)
          )].map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>

      </div>

      {/* LOADING */}
      {studentsLoading && (
        <div className="students-empty-message">
          Loading student records...
        </div>
      )}

      {/* ERROR */}
      {studentsError && (
        <div className="staff-alert staff-alert-error">
          <AlertCircle size={18} />
          <span>{studentsError}</span>
        </div>
      )}

      {/* STUDENT TABLE */}
      {!studentsLoading && !studentsError && (() => {
        const filteredStudents = adminStudents.filter((student) => {
          const department =
            typeof student.department === "string"
              ? student.department
              : student.department?.name ||
                student.department?.departmentName ||
                "";

          const searchText = studentSearch.toLowerCase().trim();

          const matchesSearch =
            (student.name || "").toLowerCase().includes(searchText) ||
            (student.studentId || "").toLowerCase().includes(searchText) ||
            (student.email || "").toLowerCase().includes(searchText);

          const matchesDepartment =
            studentDepartmentFilter === "ALL" ||
            department === studentDepartmentFilter;

          return matchesSearch && matchesDepartment;
        });

        return filteredStudents.length > 0 ? (
          <div className="students-table-wrap">
            <table className="students-modern-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Email Address</th>
                  <th>Department</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student, index) => {
                  const department =
                    typeof student.department === "string"
                      ? student.department
                      : student.department?.name ||
                        student.department?.departmentName ||
                        "Not Assigned";

                  return (
                    <tr key={student.id || index}>
                      <td>
                        <div className="students-name-cell">
                          <div className="students-avatar">
                            {(student.name || "S")
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div className="students-name-details">
                            <strong>{student.name || "Unknown"}</strong>
                            <small>Record #{student.id || "—"}</small>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="students-id-label">
                          {student.studentId || "—"}
                        </span>
                      </td>

                      <td>{student.email || "—"}</td>

                      <td>
                        <span className="students-department-label">
                          {department}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="students-delete-button"
                          onClick={() => deleteAdminStudent(student.id)}
                          disabled={!student.id}
                        >
                          Delete Student
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="students-table-footer">
              Showing {filteredStudents.length} of {adminStudents.length} students
            </div>
          </div>
        ) : (
          <div className="students-empty-message">
            <GraduationCap size={38} />
            <h3>No students found</h3>
            <p>Try changing your search or department filter.</p>
          </div>
        );
      })()}

    </div>
  </section>
)}


{/* ADMIN DEPARTMENTS */}
{adminSection === "departments" && (
  <section className="admin-departments-modern">

    <div className="departments-page-header">
      <div>
        <span className="departments-eyebrow">
          ADMINISTRATION / DEPARTMENTS
        </span>
        <h2>Department Management</h2>
        <p>Organize academic departments and manage department records.</p>
      </div>

      <button
        type="button"
        className="departments-refresh-button"
        onClick={loadAdminDepartments}
        disabled={departmentsLoading}
      >
        <RefreshCw size={17} />
        {departmentsLoading ? "Refreshing..." : "Refresh"}
      </button>
    </div>

    <div className="departments-summary-grid">
      <article className="departments-summary-card">
        <div className="departments-summary-icon">
          <Building2 size={24} />
        </div>
        <div>
          <span>Total Departments</span>
          <strong>{adminDepartments.length}</strong>
          <small>Registered college departments</small>
        </div>
      </article>
    </div>

    <div className="departments-content-grid">

      <div className="departments-form-card">
        <div className="departments-section-heading">
          <div className="departments-heading-icon">
            <Plus size={20} />
          </div>
          <div>
            <h3>Add New Department</h3>
            <p>Create a new academic department.</p>
          </div>
        </div>

        <div className="departments-form-group">
          <label>Department Name</label>
          <input
            type="text"
            placeholder="Enter department name"
            value={newDepartmentName}
            onChange={(e) => setNewDepartmentName(e.target.value)}
          />
        </div>

        <div className="departments-form-group">
          <label>Description</label>
          <textarea
            placeholder="Enter department description"
            rows={4}
            value={newDepartmentDescription}
            onChange={(e) => setNewDepartmentDescription(e.target.value)}
          />
        </div>

        {departmentMessage && (
          <div className="departments-message">
            {departmentMessage}
          </div>
        )}

        <button
          type="button"
          className="departments-add-button"
          onClick={addAdminDepartment}
          disabled={departmentSaving}
        >
          <Plus size={17} />
          {departmentSaving ? "Adding..." : "Add Department"}
        </button>
      </div>

      <div className="departments-list-card">
        <div className="departments-list-header">
          <div>
            <h3>Registered Departments</h3>
            <p>View and manage college departments.</p>
          </div>
          <span>{adminDepartments.length} Records</span>
        </div>

        {departmentsLoading && (
          <p className="departments-empty">Loading departments...</p>
        )}

        {departmentsError && (
          <p className="departments-error">{departmentsError}</p>
        )}

        {!departmentsLoading && !departmentsError && (
          adminDepartments.length > 0 ? (
            <div className="departments-table-wrap">
              <table className="departments-modern-table">
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Description</th>
                    <th>ID</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {adminDepartments.map((department) => (
                    <tr key={department.id}>
                      <td>
                        <div className="departments-name-cell">
                          <div className="departments-row-icon">
                            <Building2 size={18} />
                          </div>
                          <strong>{department.name || "—"}</strong>
                        </div>
                      </td>
                      <td>{department.description || "—"}</td>
                      <td>#{department.id}</td>
                      <td>
                        <button
                          type="button"
                          className="departments-delete-button"
                          onClick={() =>
                            deleteAdminDepartment(department.id)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="departments-empty">
              No departments registered yet.
            </p>
          )
        )}
      </div>

    </div>
  </section>
)}



{/* ADMIN ASSIGNMENTS */}
{adminSection === "assignments" && (
  <section className="admin-assignments-modern">

    {/* PAGE HEADER */}
    <div className="assignments-page-header">
      <div>
        <span className="assignments-eyebrow">
          CAMPUSCARE / ADMINISTRATION / ASSIGNMENTS
        </span>
        <h2>Staff Assignments</h2>
        <p>
          Monitor, review and manage complaints assigned to college staff.
        </p>
      </div>

      <button
        type="button"
        className="assignments-refresh-button"
        onClick={loadAdminAssignments}
        disabled={assignmentsLoading}
      >
        <RefreshCw size={17} />
        {assignmentsLoading ? "Refreshing..." : "Refresh Assignments"}
      </button>
    </div>

    {/* SUMMARY CARDS */}
    <div className="assignments-summary-grid">

      <article className="assignments-summary-card">
        <div className="assignments-summary-icon blue">
          <Users size={24} />
        </div>
        <div>
          <span>Total Assignments</span>
          <strong>{adminAssignments.length}</strong>
          <small>Staff assignments recorded</small>
        </div>
      </article>

      <article className="assignments-summary-card">
        <div className="assignments-summary-icon purple">
          <FileText size={24} />
        </div>
        <div>
          <span>Complaints Assigned</span>
          <strong>
            {new Set(
              adminAssignments
                .map((assignment) =>
                  assignment.complaint?.id || assignment.complaintId
                )
                .filter(Boolean)
            ).size}
          </strong>
          <small>Unique complaints assigned</small>
        </div>
      </article>

      <article className="assignments-summary-card">
        <div className="assignments-summary-icon green">
          <UserPlus size={24} />
        </div>
        <div>
          <span>Staff Involved</span>
          <strong>
            {new Set(
              adminAssignments
                .map((assignment) =>
                  assignment.staff?.id || assignment.staffId
                )
                .filter(Boolean)
            ).size}
          </strong>
          <small>Staff members with assignments</small>
        </div>
      </article>

    </div>

    {/* ASSIGNMENT DIRECTORY */}
    <div className="assignments-list-card">

      <div className="assignments-list-header">
        <div>
          <span className="assignments-eyebrow">
            ASSIGNMENT RECORDS
          </span>
          <h3>All Staff Assignments</h3>
          <p>View complaint allocation and assignment information.</p>
        </div>

        <span className="assignments-count-label">
          {adminAssignments.length} Records
        </span>
      </div>

      {/* LOADING */}
      {assignmentsLoading && (
        <div className="assignments-empty">
          Loading assignment records...
        </div>
      )}

      {/* ERROR */}
      {assignmentsError && (
        <div className="assignments-error">
          <AlertCircle size={18} />
          <span>{assignmentsError}</span>
        </div>
      )}

      {/* TABLE */}
      {!assignmentsLoading && !assignmentsError && (
        adminAssignments.length > 0 ? (
          <div className="assignments-table-wrap">
            <table className="assignments-modern-table">

              <thead>
                <tr>
                  <th>Assignment</th>
                  <th>Complaint</th>
                  <th>Staff Member</th>
                  <th>Assigned Date</th>
                  <th>Remarks</th>
                </tr>
              </thead>

              <tbody>
                {adminAssignments.map((assignment, index) => (
                  <tr key={assignment.id || index}>

                    <td>
                      <span className="assignment-id-badge">
                        #{assignment.id || "—"}
                      </span>
                    </td>

                    <td>
                      <div className="assignment-complaint-cell">
                        <strong>
                          {assignment.complaint?.title || "Untitled Complaint"}
                        </strong>
                        <small>
                          Complaint ID:{" "}
                          {assignment.complaint?.id ||
                            assignment.complaintId ||
                            "—"}
                        </small>
                      </div>
                    </td>

                    <td>
                      <div className="assignment-staff-cell">
                        <div className="assignment-staff-avatar">
                          <User size={17} />
                        </div>
                        <div>
                          <strong>
                            Staff #{assignment.staff?.id ||
                              assignment.staffId ||
                              "—"}
                          </strong>
                          <small>Assigned staff</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="assignment-date">
                        {assignment.assignedAt
                          ? new Date(assignment.assignedAt).toLocaleDateString()
                          : "—"}
                      </span>
                    </td>

                    <td>
                      <span className="assignment-remarks">
                        {assignment.remarks || "No remarks added"}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

            <div className="assignments-table-footer">
              Showing {adminAssignments.length} assignment records
            </div>
          </div>
        ) : (
          <div className="assignments-empty">
            <Users size={38} />
            <h3>No assignments found</h3>
            <p>Staff assignment records will appear here.</p>
          </div>
        )
      )}

    </div>

  </section>
)}
{/* ADMIN ANALYTICS */}
{adminSection === "analytics" && (() => {
  const total = Number(stats?.totalComplaints ?? 0);
  const submitted = Number(stats?.submittedComplaints ?? 0);
  const assigned = Number(stats?.assignedComplaints ?? 0);
  const inProgress = Number(stats?.inProgressComplaints ?? 0);
  const resolved = Number(stats?.resolvedComplaints ?? 0);
  const pending = submitted + assigned;

  const getPercent = (value) =>
    total > 0 ? Math.round((value / total) * 100) : 0;

  const chartTotal = submitted + assigned + inProgress + resolved;

  const chartPercent = (value) =>
    chartTotal > 0 ? (value / chartTotal) * 100 : 0;

  const submittedEnd = chartPercent(submitted);
  const assignedEnd = submittedEnd + chartPercent(assigned);
  const progressEnd = assignedEnd + chartPercent(inProgress);

  const complaints = Array.isArray(adminComplaints)
    ? adminComplaints
    : [];

  const departmentCounts = complaints.reduce((result, complaint) => {
    const name =
      complaint.department?.name ||
      complaint.departmentName ||
      complaint.department ||
      "Other";

    result[name] = (result[name] || 0) + 1;
    return result;
  }, {});

  const departments = Object.entries(departmentCounts)
    .sort((a, b) => b[1] - a[1]);

  const maxDepartmentCount = Math.max(
    1,
    ...departments.map((item) => item[1])
  );

  return (
    <div className="full-analytics-page">

      {/* PAGE HEADER */}
      <div className="full-analytics-header">
        <div>
          <span className="analytics-eyebrow">CAMPUSCARE / REPORTS</span>
          <h2>Analytics Overview</h2>
          <p>Understand complaint trends and campus support performance.</p>
        </div>

        <button
          className="analytics-refresh-button"
          onClick={() => {
            loadDashboard("ADMIN", user.token);
            loadAdminComplaints();
          }}
        >
          <RefreshCw size={16} /> Refresh Analytics
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="full-analytics-cards">

        <article className="full-analytics-card">
          <div className="full-card-top">
            <span>Total Complaints</span>
            <div className="full-card-icon icon-blue">▤</div>
          </div>
          <strong>{total}</strong>
          <small>All registered complaints</small>
        </article>

        <article className="full-analytics-card">
          <div className="full-card-top">
            <span>Pending Complaints</span>
            <div className="full-card-icon icon-orange">◷</div>
          </div>
          <strong>{pending}</strong>
          <small>{getPercent(pending)}% of total complaints</small>
        </article>

        <article className="full-analytics-card">
          <div className="full-card-top">
            <span>In Progress</span>
            <div className="full-card-icon icon-purple">↻</div>
          </div>
          <strong>{inProgress}</strong>
          <small>{getPercent(inProgress)}% of total complaints</small>
        </article>

        <article className="full-analytics-card">
          <div className="full-card-top">
            <span>Resolved</span>
            <div className="full-card-icon icon-green">✓</div>
          </div>
          <strong>{resolved}</strong>
          <small>{getPercent(resolved)}% of total complaints</small>
        </article>

      </div>

      {/* CHARTS */}
      <div className="full-analytics-grid">

        <section className="full-analytics-panel">
          <div className="full-panel-heading">
            <h3>Complaint Status Distribution</h3>
            <p>Breakdown of complaints by current status</p>
          </div>

          <div className="full-donut-layout">
            <div
              className="full-donut"
              style={{
                background: chartTotal > 0
                  ? `conic-gradient(
                      #f59e0b 0% ${submittedEnd}%,
                      #6366f1 ${submittedEnd}% ${assignedEnd}%,
                      #0ea5e9 ${assignedEnd}% ${progressEnd}%,
                      #10b981 ${progressEnd}% 100%
                    )`
                  : "#e5e7eb"
              }}
            >
              <div className="full-donut-center">
                <strong>{total}</strong>
                <span>Complaints</span>
              </div>
            </div>

            <div className="full-donut-legend">
              <div>
                <i className="full-dot dot-submitted"></i>
                <span>Submitted</span>
                <strong>{submitted}</strong>
              </div>

              <div>
                <i className="full-dot dot-assigned"></i>
                <span>Assigned</span>
                <strong>{assigned}</strong>
              </div>

              <div>
                <i className="full-dot dot-progress"></i>
                <span>In Progress</span>
                <strong>{inProgress}</strong>
              </div>

              <div>
                <i className="full-dot dot-resolved"></i>
                <span>Resolved</span>
                <strong>{resolved}</strong>
              </div>
            </div>
          </div>
        </section>

        {/* RESOLUTION PERFORMANCE */}
        <section className="full-analytics-panel">
          <div className="full-panel-heading">
            <h3>Resolution Performance</h3>
            <p>Overall complaint resolution rate</p>
          </div>

          <div className="full-resolution-number">
            {getPercent(resolved)}%
          </div>

          <div className="full-resolution-track">
            <div
              style={{ width: `${getPercent(resolved)}%` }}
            ></div>
          </div>

          <p className="full-resolution-description">
            {resolved} of {total} complaints have been resolved.
          </p>

          <div className="full-performance-details">
            <div>
              <span>Pending / Assigned</span>
              <strong>{pending}</strong>
            </div>

            <div>
              <span>In Progress</span>
              <strong>{inProgress}</strong>
            </div>

            <div>
              <span>Resolved</span>
              <strong>{resolved}</strong>
            </div>
          </div>
        </section>

      </div>

      {/* DEPARTMENT ANALYSIS */}
      <section className="full-analytics-panel full-department-panel">
        <div className="full-panel-heading">
          <h3>Department-wise Complaint Analysis</h3>
          <p>Compare complaint volume across departments</p>
        </div>

        {departments.length > 0 ? (
          departments.map(([name, count]) => (
            <div className="full-department-row" key={name}>
              <div className="full-department-label">
                <span>{name}</span>
                <strong>{count} complaints</strong>
              </div>

              <div className="full-department-track">
                <div
                  style={{
                    width: `${(count / maxDepartmentCount) * 100}%`
                  }}
                ></div>
              </div>
            </div>
          ))
        ) : (
          <p className="full-analytics-empty">
            No department complaint data available.
          </p>
        )}
      </section>

    </div>
  );
})()}

      </div>
    </section>

  </main>

)}
</>
)}
</div>
);

}

export default App;
