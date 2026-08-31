import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, ThumbsUp, MessageSquare, Plus, Filter, Sparkles, Coffee, Heart, User, Award, ShieldCheck, X } from 'lucide-react';
import { ReviewItem, User as CurrentUser } from '../types';
import { api } from '../lib/api';

interface ReviewsSectionProps {
  currentUser?: CurrentUser | null;
  onOpenAuth?: () => void;
  onExploreCoffee?: () => void;
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop'
];

const EXPERIENCE_OPTIONS = [
  'Ethiopia Yirgacheffe - Single Origin Washed',
  'House Blend: Ritual - Espresso Roast',
  'Guatemala Antigua - Honey Processed',
  'Kenya Nyeri - High Altitude Peaberry',
  'Morning Bakery & Artisan Brioche Toast',
  'Flagship Roastery Tasting Room Experience',
  'Coffee Roaster Discovery Subscription'
];

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  currentUser,
  onOpenAuth,
  onExploreCoffee
}) => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [filterVerifiedOnly, setFilterVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'highest' | 'helpful'>('newest');
  const [votedHelpfulIds, setVotedHelpfulIds] = useState<Set<string>>(new Set());

  // Write Review Modal State
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [newAuthorName, setNewAuthorName] = useState(currentUser?.name || '');
  const [newAuthorTitle, setNewAuthorTitle] = useState('Specialty Coffee Enthusiast');
  const [newAvatar, setNewAvatar] = useState(PRESET_AVATARS[0]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newExperience, setNewExperience] = useState(EXPERIENCE_OPTIONS[0]);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Pour Over', 'Fresh Roasted']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccessMsg, setSubmitSuccessMsg] = useState<string | null>(null);

  // Sync user name if user logs in
  useEffect(() => {
    if (currentUser?.name && !newAuthorName) {
      setNewAuthorName(currentUser.name);
    }
  }, [currentUser]);

  // Load reviews on mount
  useEffect(() => {
    api.getReviews().then((data) => {
      setReviews(data);
      setIsLoading(false);
    });
  }, []);

  // Lock background scroll and listen for escape key when write review modal is open
  useEffect(() => {
    if (!isWriteModalOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        setIsWriteModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isWriteModalOpen, isSubmitting]);

  // Handle helpful vote
  const handleHelpfulVote = async (reviewId: string) => {
    if (votedHelpfulIds.has(reviewId)) return;

    setVotedHelpfulIds((prev) => new Set(prev).add(reviewId));
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );

    await api.voteReviewHelpful(reviewId);
  };

  // Submit new review
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthorName.trim() || !newTitle.trim() || !newContent.trim()) {
      return;
    }

    setIsSubmitting(true);
    const result = await api.createReview({
      authorName: newAuthorName.trim(),
      authorAvatar: newAvatar,
      authorTitle: newAuthorTitle.trim() || 'Specialty Coffee Connoisseur',
      rating: newRating,
      title: newTitle.trim(),
      content: newContent.trim(),
      productOrExperience: newExperience,
      isVerifiedBuyer: true,
      tags: selectedTags
    });

    setIsSubmitting(false);

    if (result.success && result.review) {
      setReviews((prev) => [result.review!, ...prev.filter((r) => r.id !== result.review!.id)]);
      setSubmitSuccessMsg('Thank you! Your verified review has been published.');
      setTimeout(() => {
        setSubmitSuccessMsg(null);
        setIsWriteModalOpen(false);
        // Reset form
        setNewTitle('');
        setNewContent('');
      }, 1800);
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  // Calculate metrics
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
    : '5.0';

  const ratingCounts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    if (ratingCounts[r.rating] !== undefined) {
      ratingCounts[r.rating]++;
    }
  });

  // Filtered and Sorted list
  const filteredReviews = reviews
    .filter((r) => {
      if (filterRating !== 'all' && r.rating !== filterRating) return false;
      if (filterVerifiedOnly && !r.isVerifiedBuyer) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sortBy === 'highest') {
        return b.rating - a.rating;
      }
      if (sortBy === 'helpful') {
        return b.helpfulCount - a.helpfulCount;
      }
      return 0;
    });

  return (
    <section
      id="reviews-section"
      className="relative w-full bg-[#EDE3D2]/50 py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[rgba(74,52,40,0.12)] scroll-mt-16"
      aria-label="BREW Verified Customer and Patron Reviews"
    >
      {/* Anchor alias for backwards compatibility */}
      <span id="events-section" className="absolute -top-16 left-0 opacity-0 pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B97845]" />
              <span className="text-[11px] font-sora font-bold tracking-[0.2em] text-[#806B5D] uppercase">
                VERIFIED TASTING REVIEWS & PATRONS
              </span>
            </div>
            <h2 className="font-syne font-extrabold text-[clamp(28px,3.8vw,48px)] text-[#4A3428] tracking-[-0.02em] leading-tight">
              COMMUNITY VOICES & NOTES
            </h2>
            <p className="text-[13.5px] sm:text-[15px] text-[#806B5D] font-sora max-w-xl leading-relaxed">
              Unfiltered reflections from Q-graders, home baristas, and daily morning regulars tasting our single-origin roasts and artisanal bakery.
            </p>
          </div>

          {/* Top "Write a Review" Trigger Button */}
          <button
            id="open-write-review-btn"
            onClick={() => setIsWriteModalOpen(true)}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] text-xs font-sora font-bold tracking-[0.14em] uppercase rounded-full shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
          >
            <Plus className="w-4 h-4 text-[#B97845]" />
            <span>LEAVE A REVIEW</span>
          </button>
        </div>

        {/* Rating Breakdown & Highlights Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 bg-[#F7F2E8] p-6 sm:p-8 rounded-3xl border border-[rgba(74,52,40,0.14)] shadow-sm">
          {/* Overall Rating Block */}
          <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-start text-center lg:text-left border-b lg:border-b-0 lg:border-r border-[rgba(74,52,40,0.12)] pb-6 lg:pb-0 lg:pr-8">
            <div className="text-[11px] font-sora font-semibold tracking-wider text-[#806B5D] uppercase mb-1">
              OVERALL SATISFACTION
            </div>
            <div className="flex items-baseline gap-2 my-1">
              <span className="font-syne font-extrabold text-5xl sm:text-6xl text-[#4A3428]">
                {averageRating}
              </span>
              <span className="font-syne text-xl text-[#806B5D] font-semibold">/ 5.0</span>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 my-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-5 h-5 fill-[#B97845] text-[#B97845]"
                />
              ))}
            </div>

            <div className="text-xs font-sora text-[#806B5D] mt-1">
              Based on <span className="font-bold text-[#4A3428]">{totalReviews} verified reviews</span> across roastery and online orders.
            </div>
          </div>

          {/* Rating Distribution Bars */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-2 py-2 lg:px-4">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = ratingCounts[stars] || 0;
              const percentage = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
              return (
                <button
                  key={stars}
                  onClick={() => setFilterRating(filterRating === stars ? 'all' : stars)}
                  className="flex items-center gap-3 text-xs font-sora group cursor-pointer w-full text-left"
                >
                  <span className="w-12 font-semibold text-[#6B4632] group-hover:text-[#B97845] transition-colors">
                    {stars} Star
                  </span>
                  <div className="flex-1 h-2.5 bg-[#EDE3D2] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B97845] rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-[#806B5D] group-hover:text-[#4A3428] font-medium">
                    {percentage}%
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quality Badges */}
          <div className="lg:col-span-3 flex flex-col justify-center bg-[#EDE3D2]/50 p-4 sm:p-5 rounded-2xl border border-[rgba(74,52,40,0.08)] space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-sora font-semibold text-[#4A3428]">
              <ShieldCheck className="w-4 h-4 text-[#7A856F] shrink-0" />
              <span>100% Verified Customer Proof</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-sora font-semibold text-[#4A3428]">
              <Award className="w-4 h-4 text-[#B97845] shrink-0" />
              <span>Roast-to-Order Quality Pledge</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-sora font-semibold text-[#4A3428]">
              <Coffee className="w-4 h-4 text-[#6B4632] shrink-0" />
              <span>Direct Trade Origin Transparency</span>
            </div>
          </div>
        </div>

        {/* Filters and Sorting Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-[rgba(74,52,40,0.12)]">
          {/* Rating filter chips */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFilterRating('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-sora font-semibold transition-all cursor-pointer ${
                filterRating === 'all'
                  ? 'bg-[#4A3428] text-[#F7F2E8] shadow-sm'
                  : 'bg-[#EDE3D2] text-[#6B4632] hover:bg-[#EDE3D2]/80'
              }`}
            >
              All ({totalReviews})
            </button>

            {[5, 4].map((stars) => (
              <button
                key={stars}
                onClick={() => setFilterRating(stars)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-sora font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  filterRating === stars
                    ? 'bg-[#4A3428] text-[#F7F2E8] shadow-sm'
                    : 'bg-[#EDE3D2] text-[#6B4632] hover:bg-[#EDE3D2]/80'
                }`}
              >
                <span>{stars}</span>
                <Star className="w-3 h-3 fill-current" />
                <span>({ratingCounts[stars] || 0})</span>
              </button>
            ))}

            <button
              onClick={() => setFilterVerifiedOnly(!filterVerifiedOnly)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-sora font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                filterVerifiedOnly
                  ? 'bg-[#7A856F] text-[#F7F2E8]'
                  : 'bg-[#EDE3D2] text-[#6B4632] hover:bg-[#EDE3D2]/80'
              }`}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Verified Only</span>
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 text-xs font-sora text-[#806B5D]">
            <span>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#F7F2E8] border border-[rgba(74,52,40,0.18)] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845] cursor-pointer"
            >
              <option value="newest">Most Recent</option>
              <option value="highest">Highest Rating</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>
        </div>

        {/* Reviews Cards Feed */}
        {isLoading ? (
          <div className="py-20 text-center text-[#806B5D] font-sora text-sm animate-pulse">
            Loading community tasting notes...
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="bg-[#F7F2E8] rounded-3xl p-12 text-center border border-[rgba(74,52,40,0.12)] space-y-4">
            <Coffee className="w-8 h-8 text-[#B97845] mx-auto opacity-70" />
            <h3 className="font-syne font-bold text-lg text-[#4A3428]">
              No reviews matching your filter
            </h3>
            <p className="text-xs font-sora text-[#806B5D] max-w-md mx-auto">
              Be the first to share your brewing notes or tasting experience for this selection.
            </p>
            <button
              onClick={() => {
                setFilterRating('all');
                setFilterVerifiedOnly(false);
              }}
              className="px-4 py-2 bg-[#4A3428] text-[#F7F2E8] text-xs font-sora font-semibold rounded-full hover:bg-[#6B4632]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                id={`review-card-${review.id}`}
                className="bg-[#F7F2E8] rounded-3xl p-6 sm:p-7 border border-[rgba(74,52,40,0.14)] hover:border-[rgba(185,120,69,0.4)] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div>
                  {/* Card Top: Author Profile & Rating */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    {/* User Profile Header */}
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={review.authorAvatar || PRESET_AVATARS[0]}
                          alt={review.authorName}
                          className="w-12 h-12 rounded-full object-cover border-2 border-[#EDE3D2] shadow-sm"
                        />
                        {review.isVerifiedBuyer && (
                          <span
                            className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#7A856F] text-white flex items-center justify-center shadow-xs"
                            title="Verified Customer"
                          >
                            <CheckCircle className="w-3 h-3" />
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-syne font-bold text-base text-[#4A3428] leading-snug">
                            {review.authorName}
                          </h4>
                        </div>
                        <div className="text-[11px] font-sora text-[#806B5D]">
                          {review.authorTitle || 'Verified Customer'}
                        </div>
                      </div>
                    </div>

                    {/* Star Rating & Date */}
                    <div className="text-right">
                      <div className="flex items-center gap-0.5 justify-end">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= review.rating
                                ? 'fill-[#B97845] text-[#B97845]'
                                : 'fill-none text-[rgba(74,52,40,0.2)]'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-[10px] font-sora text-[#A39486] mt-1">
                        {review.formattedDate}
                      </div>
                    </div>
                  </div>

                  {/* Product or Experience Badge */}
                  {review.productOrExperience && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EDE3D2] rounded-lg text-[10.5px] font-sora font-semibold text-[#6B4632] mb-3">
                      <Coffee className="w-3 h-3 text-[#B97845]" />
                      <span>{review.productOrExperience}</span>
                    </div>
                  )}

                  {/* Review Title & Content */}
                  <h5 className="font-syne font-bold text-base text-[#4A3428] mb-2 leading-tight">
                    "{review.title}"
                  </h5>
                  <p className="text-[13px] font-sora text-[#6B4632] leading-relaxed">
                    {review.content}
                  </p>
                </div>

                {/* Bottom Bar: Tags & Helpful Button */}
                <div className="pt-4 border-t border-[rgba(74,52,40,0.08)] flex items-center justify-between gap-2">
                  {/* Tag Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {review.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-full text-[9.5px] font-sora font-medium bg-[#EDE3D2]/70 text-[#806B5D]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Helpful Vote Button */}
                  <button
                    onClick={() => handleHelpfulVote(review.id)}
                    disabled={votedHelpfulIds.has(review.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sora font-semibold transition-all cursor-pointer ${
                      votedHelpfulIds.has(review.id)
                        ? 'bg-[#B97845]/15 text-[#B97845] border border-[#B97845]/30'
                        : 'bg-[#EDE3D2] text-[#6B4632] hover:bg-[#EDE3D2]/80 hover:text-[#4A3428]'
                    }`}
                    title="Mark review as helpful"
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${votedHelpfulIds.has(review.id) ? 'fill-current' : ''}`} />
                    <span>Helpful ({review.helpfulCount})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* WRITE A REVIEW MODAL DIALOG */}
      {/* ========================================================= */}
      {isWriteModalOpen && (
        <div
          id="write-review-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2C1810]/70 backdrop-blur-md animate-fadeIn"
          onClick={() => !isSubmitting && setIsWriteModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#F7F2E8] rounded-3xl border border-[rgba(74,52,40,0.18)] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[rgba(74,52,40,0.12)] bg-[#EDE3D2]/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#B97845]/15 text-[#B97845] flex items-center justify-center">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h3 className="font-syne font-bold text-xl text-[#4A3428]">
                    Share Your Tasting Notes
                  </h3>
                  <p className="text-xs font-sora text-[#806B5D]">
                    Your verified review will be permanently displayed on the BREW journal.
                  </p>
                </div>
              </div>

              <button
                onClick={() => !isSubmitting && setIsWriteModalOpen(false)}
                className="p-2 rounded-full hover:bg-[rgba(74,52,40,0.08)] text-[#6B4632] hover:text-[#4A3428] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSubmitReview} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              {submitSuccessMsg ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-14 h-14 rounded-full bg-[#7A856F]/20 text-[#7A856F] flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="font-syne font-bold text-2xl text-[#4A3428]">
                    Review Published!
                  </h4>
                  <p className="text-sm font-sora text-[#806B5D] max-w-sm mx-auto">
                    {submitSuccessMsg}
                  </p>
                </div>
              ) : (
                <>
                  {/* Step 1: Star Rating Selector */}
                  <div className="space-y-2 text-center bg-[#EDE3D2]/50 p-5 rounded-2xl border border-[rgba(74,52,40,0.08)]">
                    <label className="text-xs font-sora font-semibold uppercase tracking-wider text-[#806B5D] block">
                      YOUR OVERALL RATING
                    </label>
                    <div className="flex items-center justify-center gap-2 pt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setNewRating(star)}
                          className="p-1 text-2xl focus:outline-none transition-transform hover:scale-125 cursor-pointer"
                          aria-label={`Rate ${star} stars`}
                        >
                          <Star
                            className={`w-8 h-8 ${
                              star <= (hoverRating || newRating)
                                ? 'fill-[#B97845] text-[#B97845]'
                                : 'fill-none text-[rgba(74,52,40,0.25)]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-sora font-bold text-[#6B4632] block pt-1">
                      {newRating === 5 && '★★★★★ 5.0 - Exceptional Roast & Experience'}
                      {newRating === 4 && '★★★★☆ 4.0 - Great Quality & Flavor'}
                      {newRating === 3 && '★★★☆☆ 3.0 - Satisfactory / Standard'}
                      {newRating === 2 && '★★☆☆☆ 2.0 - Below Expectations'}
                      {newRating === 1 && '★☆☆☆☆ 1.0 - Needs Improvement'}
                    </span>
                  </div>

                  {/* Step 2: Choose Profile Avatar */}
                  <div className="space-y-2">
                    <label className="text-xs font-sora font-semibold uppercase tracking-wider text-[#806B5D] block">
                      CHOOSE YOUR PROFILE AVATAR
                    </label>
                    <div className="flex items-center gap-3 overflow-x-auto pb-2">
                      {PRESET_AVATARS.map((avatarUrl, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setNewAvatar(avatarUrl)}
                          className={`relative rounded-full p-0.5 transition-all cursor-pointer shrink-0 ${
                            newAvatar === avatarUrl
                              ? 'ring-3 ring-[#B97845] scale-110 shadow-md'
                              : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={avatarUrl}
                            alt={`Avatar option ${idx + 1}`}
                            className="w-11 h-11 rounded-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 3: Author Name & Connoisseur Title */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-sora font-semibold text-[#4A3428]">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAuthorName}
                        onChange={(e) => setNewAuthorName(e.target.value)}
                        placeholder="e.g. Julian Vance"
                        className="w-full px-4 py-2.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.2)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-sora font-semibold text-[#4A3428]">
                        Coffee Profile / Title
                      </label>
                      <input
                        type="text"
                        value={newAuthorTitle}
                        onChange={(e) => setNewAuthorTitle(e.target.value)}
                        placeholder="e.g. Daily Pour Over Enthusiast"
                        className="w-full px-4 py-2.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.2)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                      />
                    </div>
                  </div>

                  {/* Step 4: Product / Experience Tagged */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-sora font-semibold text-[#4A3428]">
                      Product or Roastery Experience
                    </label>
                    <select
                      value={newExperience}
                      onChange={(e) => setNewExperience(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.2)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845] cursor-pointer"
                    >
                      {EXPERIENCE_OPTIONS.map((exp, idx) => (
                        <option key={idx} value={exp}>
                          {exp}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Step 5: Review Headline */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-sora font-semibold text-[#4A3428]">
                      Review Headline / Summary *
                    </label>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Unbelievable berry aroma and silky finish"
                      className="w-full px-4 py-2.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.2)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845]"
                    />
                  </div>

                  {/* Step 6: Detailed Review Content */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-sora font-semibold text-[#4A3428]">
                      Your Detailed Tasting Notes & Reflections *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      placeholder="Describe your brew method, grind setting, aroma profile, or cafe visit experience..."
                      className="w-full px-4 py-2.5 bg-[#F7F2E8] border border-[rgba(74,52,40,0.2)] rounded-xl text-xs font-sora text-[#4A3428] focus:outline-none focus:ring-1 focus:ring-[#B97845] resize-none"
                    />
                  </div>

                  {/* Step 7: Sensory Tags */}
                  <div className="space-y-2">
                    <label className="text-xs font-sora font-semibold uppercase tracking-wider text-[#806B5D] block">
                      ADD TASTING TAGS
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Pour Over', 'Espresso', 'Floral Notes', 'Dark Chocolate', 'Fresh Roasted', 'Bakery Pairing', 'Fast Delivery', 'Great Atmosphere'].map((tag) => {
                        const isSelected = selectedTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleTag(tag)}
                            className={`px-3 py-1 rounded-full text-xs font-sora transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#B97845] text-[#F7F2E8] font-bold shadow-xs'
                                : 'bg-[#EDE3D2] text-[#6B4632] hover:bg-[#EDE3D2]/80'
                            }`}
                          >
                            {isSelected ? '✓ ' : '+ '}
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 border-t border-[rgba(74,52,40,0.1)] flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsWriteModalOpen(false)}
                      className="px-5 py-2.5 rounded-full text-xs font-sora font-semibold text-[#806B5D] hover:text-[#4A3428] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-2.5 bg-[#4A3428] hover:bg-[#6B4632] text-[#F7F2E8] text-xs font-sora font-bold uppercase tracking-wider rounded-full shadow-lg transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? 'Publishing...' : 'POST VERIFIED REVIEW'}
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
