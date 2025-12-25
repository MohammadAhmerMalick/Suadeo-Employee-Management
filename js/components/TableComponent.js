export default class TableComponent {
  constructor(container, paginationContainer, pageSize = 10) {
    this.container = container
    this.paginationContainer = paginationContainer
    this.pageSize = pageSize
    this.currentPage = 1
    this.data = []
  }

  setData(data) {
    this.data = data
    this.currentPage = 1
    this.render()
  }

  render() {
    this.renderTable()
    this.renderPagination()
  }

  renderTable() {
    const start = (this.currentPage - 1) * this.pageSize
    const paginatedData = this.data.slice(start, start + this.pageSize)

    this.container.innerHTML = `
      <table class="table table-bordered table-hover">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${paginatedData
            .map(
              (e) => `
            <tr>
              <td>${e.name}</td>
              <td>${e.email}</td>
              <td>${e.role}</td>
              <td>${e.department}</td>
              <td>
                <button class="btn btn-danger btn-sm" data-id="${e.id}">
                  Delete
                </button>
              </td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    `
  }

  renderPagination() {
    const totalPages = Math.ceil(this.data.length / this.pageSize)

    if (totalPages <= 1) {
      this.paginationContainer.innerHTML = ''
      return
    }

    this.paginationContainer.innerHTML = `
      <nav>
        <ul class="pagination">
          <li class="page-item ${this.currentPage === 1 ? 'disabled' : ''}">
            <button class="page-link" data-page="prev">Previous</button>
          </li>

          ${Array.from(
            { length: totalPages },
            (_, i) => `
            <li class="page-item ${this.currentPage === i + 1 ? 'active' : ''}">
              <button class="page-link" data-page="${i + 1}">
                ${i + 1}
              </button>
            </li>
          `
          ).join('')}

          <li class="page-item ${
            this.currentPage === totalPages ? 'disabled' : ''
          }">
            <button class="page-link" data-page="next">Next</button>
          </li>
        </ul>
      </nav>
    `

    this.paginationContainer.onclick = (e) => {
      if (!e.target.dataset.page) return

      if (e.target.dataset.page === 'prev') {
        this.currentPage--
      } else if (e.target.dataset.page === 'next') {
        this.currentPage++
      } else {
        this.currentPage = +e.target.dataset.page
      }

      this.render()
    }
  }
}
