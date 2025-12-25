import DataService from './services/DataService.js'
import TableComponent from './components/TableComponent.js'
import SearchComponent from './components/SearchComponent.js'
import { exportCSV, exportJSON } from './utils/helpers.js'

const tableElement = document.getElementById('table')

const service = new DataService()
const search = new SearchComponent(
  document.getElementById('search'),
  document.getElementById('searchRole'),
  document.getElementById('searchEmail'),
  document.getElementById('departmentFilter')
)
const table = new TableComponent(
  tableElement,
  document.getElementById('pagination')
  // 10
  // 99
)

// let filters = {
//   name: "",
//   role: "",
//   email: "",
//   departments: [],
// }
//

// const departmentSelect = document.getElementById("departmentFilter")

// function renderDepartmentOptions() {
//   departmentSelect.innerHTML = service.collection
//     .getDepartments()
//     .map((dep) => `<option value="${dep}">${dep}</option>`)
//     .join("")
// }
//

// renderDepartmentOptions(departments)

let employees = []
let departments = []

;(async function init() {
  employees = await service.loadEmployees()
  departments = service.collection.getDepartments()
  search.renderDepartmentOptions(departments)
  search.setListeners(applyFilters)
  table.setData(employees)
})()

function applyFilters() {
  // console.log("x")
  const filtered = service.collection.filter(search.filters)
  table.setData(filtered)
}

// new SearchComponent(document.getElementById("search"), (name) => {
//   filters.name = name
//   applyFilters()
// })

// new SearchComponent(document.getElementById("searchRole"), (role) => {
//   filters.role = role
//   applyFilters()
// })
// new SearchComponent(document.getElementById("searchEmail"), (email) => {
//   filters.email = email
//   applyFilters()
// })
// departmentSelect.addEventListener("change", () => {
//   filters.departments = [...departmentSelect.selectedOptions].map(
//     (opt) => opt.value
//   )

//   applyFilters()
// })

document.getElementById('exportCSV').onclick = () =>
  exportCSV(
    // employees
    service.collection.filter(search.filters)
  )
document.getElementById('exportJSON').onclick = () =>
  exportJSON(
    // employees
    service.collection.filter(search.filters)
  )

tableElement.onclick = (e) => {
  if (e.target.dataset.id) {
    if (confirm('Delete employee?')) {
      // console.log(e.target.dataset.id,)
      service.deleteEmployee(Number(e.target.dataset.id))
      search.renderDepartmentOptions(departments)
      applyFilters()
      table.setData(service.collection.employees)
    }
  }
}

//

document.getElementById('employeeForm').addEventListener('submit', (e) => {
  e.preventDefault()

  const formData = new FormData(e.target)

  const newEmployee = {
    id: Date.now(),
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    role: formData.get('role'),
    department: formData.get('department'),
  }

  service.addEmployee(newEmployee)
  search.renderDepartmentOptions(departments)
  applyFilters()
  table.setData(service.collection.employees)

  // table.render(service.collection.employees)

  e.target.reset()

  bootstrap.Modal.getInstance(document.getElementById('employeeModal')).hide()
})
