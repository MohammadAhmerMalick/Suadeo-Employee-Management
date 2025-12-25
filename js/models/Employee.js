export default class Employee {
  constructor({ id, firstName, lastName, role, email, company, department }) {
    this.id = id
    this.name = `${firstName} ${lastName}`
    this.email = email
    this.role = role
    this.department = department || company?.department || 'SMC'
  }
}
