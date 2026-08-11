'use client'

import { useState } from 'react'
import { Star, Pencil, Trash2 } from 'lucide-react'
import { StarSelector } from './star-selector'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/axios'

interface Review {
  id: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

interface ReviewCardProps {
  review: Review
  currentUserId?: string
  onRefresh: () => void
  timeAgo: (date: string) => string
}

export function ReviewCard({ review, currentUserId, onRefresh, timeAgo }: ReviewCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editRating, setEditRating] = useState(review.rating)
  const [editComment, setEditComment] = useState(review.comment ?? '')
  const isOwner = currentUserId === review.userId

  async function handleSave() {
    await api.patch(`/reviews/${review.id}/${currentUserId}`, {
      rating: editRating,
      comment: editComment,
    })
    setIsEditing(false)
    onRefresh()
  }

  async function handleDelete() {
    if (!confirm('Delete your review?')) return
    await api.delete(`/reviews/${review.id}/${currentUserId}`)
    onRefresh()
  }

  return (
    <div className="p-6 rounded-xl bg-card border border-border">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="font-semibold text-foreground">{review.userName}</p>
          <p className="text-xs text-muted-foreground">{timeAgo(review.createdAt)}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} className={i < review.rating ? 'fill-accent text-accent' : 'text-muted-foreground'} />
            ))}
          </div>
          {isOwner && !isEditing && (
            <div className="flex gap-1">
              <button onClick={() => setIsEditing(true)} className="p-1 hover:bg-muted rounded transition-colors">
                <Pencil size={14} className="text-muted-foreground" />
              </button>
              <button onClick={handleDelete} className="p-1 hover:bg-destructive/10 rounded transition-colors">
                <Trash2 size={14} className="text-destructive" />
              </button>
            </div>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="flex flex-col gap-3">
          <StarSelector rating={editRating} onChange={setEditRating} />
          <textarea
            value={editComment}
            onChange={(e) => setEditComment(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={handleSave}>Save</Button>
            <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
          </div>
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">{review.comment}</p>
      )}
    </div>
  )
}