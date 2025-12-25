import EmployeeAPI from '../api/EmployeeAPI.js'
import Employee from '../models/Employee.js'
import EmployeeCollection from '../models/EmployeeCollection.js'

export default class DataService {
  constructor() {
    this.api = new EmployeeAPI()
    this.collection = new EmployeeCollection()
  }

  async loadEmployees() {
    const emps = await this.api.fetchEmployees()
    // console.log(emps11)

    const employees = emps.map((e) => new Employee(e))
    this.collection.setEmployees(employees)
    // console.log(this.collection)
    return employees
  }

  addEmployee(data) {
    this.collection.add(new Employee(data))
  }

  deleteEmployee(id) {
    this.collection.delete(id)
  }
}
