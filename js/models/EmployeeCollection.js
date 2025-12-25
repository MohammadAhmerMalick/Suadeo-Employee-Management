export default class EmployeeCollection {
  constructor() {
    this.employees = []
  }

  setEmployees(data) {
    this.employees = data
  }

  add(employee) {
    this.employees.push(employee)
  }

  delete(id) {
    this.employees = this.employees.filter((e) => e.id !== id)
  }

  filterByName(name) {
    return this.employees.filter((e) =>
      e.name.toLowerCase().includes(name.toLowerCase())
    )
  }

  filterByDepartments(departments) {
    return this.employees.filter((e) => departments.includes(e.department))
  }

  filter({ name = '', role = '', email = '', departments = [] }) {
    return this.employees.filter((employee) => {
      const matchesSearch = employee.name
        .toLowerCase()
        .includes(name.toLowerCase())
      employee.email.toLowerCase().includes(name.toLowerCase())

      const matchesRole = employee.role
        .toLowerCase()
        .includes(role.toLowerCase())

      const matchesEmail = employee.email
        .toLowerCase()
        .includes(email.toLowerCase())

      const matchesDepartment =
        departments.length === 0 || departments.includes(employee.department)

      return matchesSearch && matchesEmail && matchesRole && matchesDepartment
    })
  }

  getDepartments() {
    return [...new Set(this.employees.map((e) => e.department))]
  }
}
