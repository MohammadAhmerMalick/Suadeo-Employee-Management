export default class EmployeeAPI {
  async fetchEmployees() {
    // const res = await fetch('https://jsonplaceholder.typicode.com/users')

    try {
      const res = await fetch('https://dummyjson.com/users?limit=100')
      const data = await res.json()
      return data.users
    } catch (error) {
      // console.log("api file")
      console.error('Error fetching employees:', error)
      return []
    }
  }
}
