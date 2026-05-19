export type BookStatus = 'available' | 'issued' | 'overdue'

export interface Book {
  id: string
  title: string
  author: string
  category: string
  status: BookStatus
  isbn: string
  year: number
}

export interface IssuedBook {
  id: string
  bookId: string
  studentName: string
  studentId: string
  bookTitle: string
  issueDate: Date
  returnDate: Date
  status: 'active' | 'returned' | 'overdue'
}
