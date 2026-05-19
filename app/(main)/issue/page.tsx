'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { BookMarked } from 'lucide-react'
import { mockBooks } from '@/lib/mock-data'
import { format } from 'date-fns'

export default function IssuePage() {
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    studentName: '',
    studentId: '',
    bookId: '',
    issueDate: format(new Date(), 'yyyy-MM-dd'),
    returnDate: format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
  })
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const availableBooks = mockBooks.filter(b => b.status === 'available')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.studentName || !formData.studentId || !formData.bookId) {
      alert('Please fill all required fields')
      return
    }

    setSuccess(true)
    setFormData({
      studentName: '',
      studentId: '',
      bookId: '',
      issueDate: format(new Date(), 'yyyy-MM-dd'),
      returnDate: format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
    })

    setTimeout(() => setSuccess(false), 5000)
  }

  if (!mounted) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="h-96 w-full max-w-md bg-muted animate-pulse rounded" />
      </div>
    )
  }

  return (
    <div className="p-6 flex items-center justify-center min-h-[calc(100vh-80px)]">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <BookMarked className="h-5 w-5 text-primary" />
            <CardTitle>Issue Book</CardTitle>
          </div>
          <CardDescription>Issue a book to a student</CardDescription>
        </CardHeader>
        <CardContent>
          {success && (
            <div className="mb-4 p-4 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 rounded-lg text-sm">
              ✓ Book issued successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="studentName">Student Name *</Label>
              <Input
                id="studentName"
                placeholder="Enter student name"
                value={formData.studentName}
                onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="studentId">Student ID *</Label>
              <Input
                id="studentId"
                placeholder="e.g., STU001"
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="book">Book *</Label>
              <Select value={formData.bookId} onValueChange={(value) => setFormData({ ...formData, bookId: value })}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select a book" />
                </SelectTrigger>
                <SelectContent>
                  {availableBooks.length > 0 ? (
                    availableBooks.map((book) => (
                      <SelectItem key={book.id} value={book.id}>
                        {book.title} - {book.author}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="" disabled>
                      No available books
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="issueDate">Issue Date</Label>
              <Input
                id="issueDate"
                type="date"
                value={formData.issueDate}
                onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="returnDate">Return Date</Label>
              <Input
                id="returnDate"
                type="date"
                value={formData.returnDate}
                onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                className="mt-1"
              />
            </div>

            <Button type="submit" className="w-full">
              Issue Book
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
