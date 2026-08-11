// import { Star } from 'lucide-react'

// interface Review {
//   name: string
//   rating: number
//   date: string
//   title: string
//   text: string
// }

// const staticReviews: Review[] = [
//   { name: 'John Smith', rating: 5, date: '2 weeks ago', title: 'Excellent Quality!', text: "These almonds are the freshest I've ever had. Great taste and perfect texture." },
//   { name: 'Maria Garcia', rating: 5, date: '1 month ago', title: 'Love the Organic Source', text: 'I appreciate that these are organic and sustainably sourced. The quality really shows.' },
//   { name: 'David Lee', rating: 4, date: '1 month ago', title: 'Very Good', text: 'Good product overall. Packaging could be better but the nuts are fresh and tasty.' },
// ]

// export function ReviewList() {
//   return (
//     <div className="mb-16 pb-16 border-b border-border">
//       <h2 className="font-serif text-2xl font-bold text-foreground mb-8">Customer Reviews</h2>
//       <div className="space-y-6">
//         {staticReviews.map((review, i) => (
//           <div key={i} className="p-6 rounded-xl bg-card border border-border">
//             <div className="flex justify-between items-start mb-3">
//               <div>
//                 <h3 className="font-semibold text-foreground">{review.name}</h3>
//                 <p className="text-xs text-muted-foreground">{review.date}</p>
//               </div>
//               <div className="flex">
//                 {Array.from({ length: 5 }).map((_, j) => (
//                   <Star key={j} size={14} className={j < review.rating ? 'fill-accent text-accent' : 'text-muted-foreground'} />
//                 ))}
//               </div>
//             </div>
//             <h4 className="font-medium text-foreground mb-2">{review.title}</h4>
//             <p className="text-muted-foreground text-sm">{review.text}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

'use client'

import { useState, useEffect, useCallback } from 'react'
import { useUser } from '@clerk/nextjs'
import { api } from '@/lib/axios'
import { RatingSummary } from './rating-summary'
import { AddReview } from './add-review'
import { ReviewCard } from './review-card'

interface Review {
  id: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

interface ReviewListProps {
  productId: string
}

function timeAgo(date: string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)} days ago`
  if (seconds < 31536000) return `${Math.floor(seconds / 2592000)} months ago`
  return `${Math.floor(seconds / 31536000)} years ago`
}

export function ReviewList({ productId }: ReviewListProps) {
  const { user } = useUser()
  const [reviews, setReviews] = useState<Review[]>([])
  const [summary, setSummary] = useState({ avgRating: 0, reviewCount: 0 })
  const [loading, setLoading] = useState(true)

  const fetchReviews = useCallback(async () => {
    try {
      const [{ data: reviewsData }, { data: summaryData }] = await Promise.all([
        api.get(`/reviews/product/${productId}`),
        api.get(`/reviews/product/${productId}/summary`),
      ])
      setReviews(reviewsData)
      setSummary(summaryData)
    } catch {
      console.error('Failed to load reviews')
    } finally {
      setLoading(false)
    }
  }, [productId])

  useEffect(() => { fetchReviews() }, [fetchReviews])

  return (
    <div className="mb-16 pb-16 border-b border-border">
      <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Customer Reviews</h2>

      {summary.reviewCount > 0 && (
        <RatingSummary avgRating={summary.avgRating} reviewCount={summary.reviewCount} />
      )}

      <AddReview productId={productId} onReviewAdded={fetchReviews} />

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-8 border border-border rounded-xl">
          <p className="text-foreground font-medium mb-1">No reviews yet</p>
          <p className="text-muted-foreground text-sm">Be the first to review this product</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              currentUserId={user?.id}
              onRefresh={fetchReviews}
              timeAgo={timeAgo}
            />
          ))}
        </div>
      )}
    </div>
  )
}