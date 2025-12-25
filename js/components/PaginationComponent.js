export default class PaginationComponent {
  constructor(nextBtn, prevBtn, table) {
    nextBtn.onclick = () => (table.start += 20)
    prevBtn.onclick = () => (table.start = Math.max(0, table.start - 20))
  }
}
