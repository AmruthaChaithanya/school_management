export const getAuth = () => {
  return {
    admin: JSON.parse(localStorage.getItem("admin")),
    teacher: JSON.parse(localStorage.getItem("teacher")),
    student: JSON.parse(localStorage.getItem("student")),
  };
};

export const logout = () => {
  localStorage.clear();
  window.location.href = "/";
};
