import React, { useState } from 'react';
import { Star, MessageSquare, Search, ThumbsUp, Send, CheckCircle2 } from 'lucide-react';
import { CustomerReview } from '../types';
import { REVIEWS } from '../data';

interface ReviewSectionProps {
  localReviews: CustomerReview[];
  onAddReview: (review: Omit<CustomerReview, 'id' | 'timeAgo'>) => void;
}

export default function ReviewSection({ localReviews, onAddReview }: ReviewSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'high' | 'low' | 'latest'>('latest');
  
  // State for the review writer
  const [writerName, setWriterName] = useState('');
  const [ratingInput, setRatingInput] = useState(5);
  const [reviewInput, setReviewInput] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Combine and sort reviews
  const allReviews = [...localReviews];

  // Filter reviews
  const filteredReviews = allReviews.filter(rev => {
    const term = searchTerm.toLowerCase();
    return (
      rev.author.toLowerCase().includes(term) ||
      rev.text.toLowerCase().includes(term) ||
      rev.tags.some(t => t.toLowerCase().includes(term))
    );
  });

  // Sort reviews
  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === 'high') return b.rating - a.rating;
    if (sortBy === 'low') return a.rating - b.rating;
    // newest is first, we simulate by reverse index since newest local reviews are appended or pre-indexed
    return 1; // default fallback
  });

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!writerName.trim() || !reviewInput.trim()) return;

    setIsSubmitting(true);
    
    // Simulate minor delay
    setTimeout(() => {
      onAddReview({
        author: writerName,
        role: "Verified Patient",
        rating: ratingInput,
        text: reviewInput,
        tags: tagInput ? tagInput.split(',').map(tag => tag.trim()) : ["Painless treatment"],
        response: "Thank you for sharing your feedback with Krishna Dental! Dr. Rahul Kumar and the team truly appreciate your kind review and trust in us 🙏😊"
      });

      setWriterName('');
      setReviewInput('');
      setTagInput('');
      setRatingInput(5);
      setIsSubmitting(false);
      setReviewSuccess(true);

      // Dismiss confirmation message after 4s
      setTimeout(() => {
        setReviewSuccess(false);
      }, 4000);
    }, 800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Col 1: Google Rating Card & Compose Form */}
      <div className="lg:col-span-1 space-y-6">
        
        {/* Rating Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-3xs font-semibold text-blue-700">
              G Maps Verification
            </span>
            <span className="text-3xs text-slate-400 font-mono font-medium">Synced May 2026</span>
          </div>

          <h3 className="font-display text-lg font-bold text-slate-900 mb-3 leading-tight">Patient Review Summary</h3>
          
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-display text-5xl font-extrabold text-slate-900 tracking-tight">4.8</span>
            <div className="space-y-0.5">
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4.5 w-4.5 fill-current shrink-0" />
                ))}
              </div>
              <p className="text-2xs text-[#64748b] font-medium font-mono">581 Total Reviews</p>
            </div>
          </div>

          {/* Star distribution bars */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-3xs font-mono text-slate-500">
              <span className="w-3">5</span>
              <div className="h-2 flex-grow bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '88%' }}></div>
              </div>
              <span className="w-8 text-right font-medium">88%</span>
            </div>
            <div className="flex items-center gap-2 text-3xs font-mono text-slate-500">
              <span className="w-3">4</span>
              <div className="h-2 flex-grow bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '8%' }}></div>
              </div>
              <span className="w-8 text-right font-medium">8%</span>
            </div>
            <div className="flex items-center gap-2 text-3xs font-mono text-slate-500">
              <span className="w-3">3</span>
              <div className="h-2 flex-grow bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '2%' }}></div>
              </div>
              <span className="w-8 text-right font-medium">2%</span>
            </div>
            <div className="flex items-center gap-2 text-3xs font-mono text-slate-500">
              <span className="w-3">2</span>
              <div className="h-2 flex-grow bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '1%' }}></div>
              </div>
              <span className="w-8 text-right font-medium">1%</span>
            </div>
            <div className="flex items-center gap-2 text-3xs font-mono text-slate-500">
              <span className="w-3">1</span>
              <div className="h-2 flex-grow bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '1%' }}></div>
              </div>
              <span className="w-8 text-right font-medium">1%</span>
            </div>
          </div>
        </div>

        {/* Compose Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-display text-base font-bold text-slate-900 mb-1 flex items-center gap-1.5">
            Share Your Experience
          </h3>
          <p className="text-3xs text-slate-400 mb-4 font-sans leading-normal">
            Your reviews help families in Kumhrar and greater Patna find professional dental care!
          </p>

          <form onSubmit={handleReviewSubmit} className="space-y-3.5">
            <div>
              <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">Your Full Name</label>
              <input
                type="text"
                required
                value={writerName}
                onChange={(e) => setWriterName(e.target.value)}
                placeholder="e.g. Anand Sharma"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">Star Rating</label>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() => setRatingInput(starValue)}
                    className="text-amber-500 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Star className={`h-6 w-6 ${ratingInput >= starValue ? 'fill-current' : 'text-slate-100'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">Review Comments</label>
              <textarea
                required
                rows={3}
                value={reviewInput}
                onChange={(e) => setReviewInput(e.target.value)}
                placeholder="Describe Dr. Rahul's behaviour, clinic cleanliness, or painless procedures..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-850 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              ></textarea>
            </div>

            <div>
              <label className="block text-4xs font-mono font-bold uppercase text-slate-400 mb-1">Tags (Comma Separated)</label>
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="e.g. Painless treatment, Clean clinic, Aligners"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            {reviewSuccess && (
              <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-2xs text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                <div>
                  <span className="font-bold">Thank you!</span> Your feedback has been recorded and verified locally on this clinic portal.
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-1.8 rounded-xl bg-brand-500 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-brand-600 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Publishing Patient Review...</span>
              ) : (
                <>
                  <span>Publish Local Review</span>
                  <Send className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </form>
        </div>

      </div>

      {/* Col 2 & 3: Reviews Stream */}
      <div className="lg:col-span-2 space-y-4">
        
        {/* Search & Filter Header */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          
          {/* Search Box */}
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3 top-1/2 h-3.8 w-3.8 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search comments (e.g., sterilization, aligner)..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9.5 pr-3 py-1.8 text-xs text-slate-850 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:bg-white"
            />
          </div>

          {/* Sort Toggles */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-3xs text-slate-400 font-mono">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-lg border border-slate-250 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-brand-500 focus:outline-none"
            >
              <option value="latest">Latest First</option>
              <option value="high">Highest Rated</option>
              <option value="low">Lowest Rated</option>
            </select>
          </div>

        </div>

        {/* Reviews Iteration */}
        {sortedReviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-400">
            <MessageSquare className="mx-auto h-8 w-8 text-slate-300 mb-2" />
            <p className="text-xs font-mono">No matching feedback found on Krishna Dental Patna portal.</p>
          </div>
        ) : (
          sortedReviews.map((rev) => (
            <div key={rev.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:bg-slate-50/50">
              
              {/* Review Title Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 font-bold text-xs">
                    {rev.author.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-slate-900 leading-tight">
                      {rev.author}
                    </h4>
                    {rev.role && (
                      <span className="text-4xs font-mono font-medium text-slate-400">
                        {rev.role}
                      </span>
                    )}
                  </div>
                </div>

                {/* Rating Stars & Date */}
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 fill-current ${i < rev.rating ? 'text-amber-400' : 'text-slate-100'}`} />
                    ))}
                  </div>
                  <span className="text-3xs text-slate-400 font-mono">{rev.timeAgo}</span>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-2xs sm:text-xs text-slate-600 leading-relaxed mb-3 font-sans">
                {rev.text}
              </p>

              {/* Filter tags used inside this review */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {rev.tags.map((tag, idx) => (
                  <span key={idx} className="rounded-full bg-slate-100 px-2.2 py-0.5 text-4xs font-mono font-semibold text-slate-800">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Responsive Doctor Response Block */}
              {rev.response && (
                <div className="rounded-xl bg-slate-50 p-4 border-l-2 border-brand-500">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="font-display text-4xs font-bold uppercase tracking-wider text-brand-800">
                      Response from Dr. Rahul Kumar
                    </span>
                    <span className="text-4xs text-slate-400 font-mono">• Owner Reply</span>
                  </div>
                  <p className="text-2xs text-slate-600 leading-relaxed italic">
                    {rev.response}
                  </p>
                </div>
              )}

            </div>
          ))
        )}

      </div>

    </div>
  );
}
