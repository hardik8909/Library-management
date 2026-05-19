'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { RotateCcw } from 'lucide-react'
import { mockIssuedBooks } from '@/lib/mock-data'
import { IssuedBook } from '@/lib/types'
import { format } from 'date-fns'

const ITEMS_PER_PAGE = 5

export default function ReturnPage() {
  const [mounted, setMounted] = useState(false)
  const [issuedBooks, setIssuedBooks] = useState<IssuedBook[]>(mockIssuedBooks)
  const [currentPage, setCurrentPage] = useState(1)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const activeBooks = issuedBooks.filter(b => b.status === 'active' || b.status === 'overdue')
  const totalPages = Math.ceil(activeBooks.length / ITEMS_PER_PAGE)
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedBooks = activeBooks.slice(startIdx, startIdx + ITEMS_PER_PAGE)

  const handleReturnBook = (id: string) => {
    const book = issuedBooks.find(b => b.id === id)
    if (book) {
      setIssuedBooks(
        issuedBooks.map(b =>
          b.id === id ? { ...b, status: 'returned' } : b
        )
      )
      setSuccessMessage(`"${book.bookTitle}" has been returned successfully!`)
      setTimeout(() => setSuccessMessage(null), 5000)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      case 'returned':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (!mounted) {
    return (
      <div className="p-6 space-y-4">
        <div className="h-10 bg-muted animate-pulse rounded" />
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-12 bg-muted animate-pulse rounded" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Return Book</h1>
        <p className="text-muted-foreground mt-1">Track and process book returns</p>
      </div>

      {successMessage && (
        <div className="p-4 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 rounded-lg">
          ✓ {successMessage}
        </div>
      )}

      {/* Issued Books Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RotateCcw className="h-5 w-5" />
            Issued Books ({activeBooks.length})
          </CardTitle>
          <CardDescription>
            Manage book returns from students
          </CardDescription>
        </CardHeader>
        <CardContent>
          {paginatedBooks.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student Name</TableHead>
                    <TableHead className="hidden sm:table-cell">Book</TableHead>
                    <TableHead className="hidden md:table-cell">Issue Date</TableHead>
                    <TableHead className="hidden lg:table-cell">Return Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedBooks.map((book) => (
                    <TableRow key={book.id}>
                      <TableCell className="font-medium">{book.studentName}</TableCell>
                      <TableCell className="hidden sm:table-cell text-sm">{book.bookTitle}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm">
                        {format(new Date(book.issueDate), 'MMM dd, yyyy')}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-sm">
                        {format(new Date(book.returnDate), 'MMM dd, yyyy')}
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(book.status)}>
                          {book.status.charAt(0).toUpperCase() + book.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {book.status !== 'returned' && (
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleReturnBook(book.id)}
                          >
                            Return
                          </Button>
                        )}
                        {book.status === 'returned' && (
                          <span className="text-xs text-muted-foreground">Returned</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No issued books to return</p>
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-4 flex justify-center">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        if (currentPage > 1) setCurrentPage(currentPage - 1)
                      }}
                      className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                    />
                  </PaginationItem>
                  {[...Array(totalPages)].map((_, i) => (
                    <PaginationItem key={i + 1}>
                      <PaginationLink
                        href="#"
                        onClick={(e) => {
                          e.preventDefault()
                          setCurrentPage(i + 1)
                        }}
                        isActive={currentPage === i + 1}
                      >
                        {i + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        if (currentPage < totalPages) setCurrentPage(currentPage + 1)
                      }}
                      className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
