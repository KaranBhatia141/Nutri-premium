'use client'

import { useState } from 'react'
import { useUser } from '@clerk/nextjs'
import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import { StarSelector } from './star-selector'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/axios'

interface AddReviewProps {
  productId: string
  onReviewAdded: () => void
}

export function AddReview({ productId, onReviewAdded }: AddReviewProps) {
  const { isSignedIn, user } = useUser()
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (!isSignedIn) {
    return (
      <div className="p-6 bg-card border border-border rounded-xl mb-6 text-center">
        <p className="text-foreground font-medium mb-2">Want to leave a review?</p>
        <p className="text-muted-foreground text-sm mb-4">
          Sign in to share your experience with this product
        </p>
        <Link href="/sign-in">
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
            Sign in to review
          </Button>
        </Link>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (rating === 0) return setError('Please select a rating')
    if (!comment.trim()) return setError('Please write a comment')

    setSubmitting(true)
    setError('')
    try {
      await api.post('/reviews', {
        productId,
        userId: user?.id,
         userName: user?.fullName || user?.firstName || user?.emailAddresses?.[0]?.emailAddress?.split('@')[0] || 'Anonymous',
        rating,
        comment: comment.trim(),
      })
      setRating(0)
      setComment('')
      onReviewAdded()
    } catch {
      setError('Failed to submit review. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-card border border-border rounded-xl mb-6">
      <h3 className="font-semibold text-foreground mb-4">Write a review</h3>

      <div className="mb-4">
        <label className="text-sm font-medium text-foreground block mb-2">Your rating</label>
        <StarSelector rating={rating} onChange={setRating} />
      </div>

      <div className="mb-4">
        <label className="text-sm font-medium text-foreground block mb-2">Your review</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this product..."
          rows={3}
          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none"
        />
      </div>

      {error && <p className="text-destructive text-sm mb-4">{error}</p>}

      <Button type="submit" disabled={submitting} className="gap-2">
        {submitting && <Loader2 size={16} className="animate-spin" />}
        {submitting ? 'Submitting...' : 'Submit review'}
      </Button>
    </form>
  )
}