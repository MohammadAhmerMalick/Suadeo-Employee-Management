export default class SearchComponent {
  filters = {
    name: '',
    role: '',
    email: '',
    departments: [],
  }

  constructor(search, searchRole, searchEmail, searchDepartment) {
    this.search = search
    this.searchRole = searchRole
    this.searchEmail = searchEmail
    this.searchDepartment = searchDepartment
  }

  renderDepartmentOptions(departments) {
    this.searchDepartment.innerHTML = departments
      .map((dep) => `<option value="${dep}">${dep}</option>`)
      .join('')
  }

  setListeners(callback) {
    console.log('first')
    this.search.addEventListener('input', (e) => {
      this.filters.name = e.target.value
      callback(this.filters)
    })
    this.searchRole.addEventListener('input', (e) => {
      this.filters.role = e.target.value
      callback(this.filters)
    })
    this.searchEmail.addEventListener('input', (e) => {
      this.filters.email = e.target.value
      callback(this.filters)
    })

    this.searchDepartment.addEventListener('change', () => {
      this.filters.departments = [...this.searchDepartment.selectedOptions].map(
        (opt) => opt.value
      )

      callback(this.filters)
    })
  }
  // constructor(input, callback) {
  //   input.addEventListener("input", (e) => {
  //     callback(e.target.value)
  //   })
  // }
}
