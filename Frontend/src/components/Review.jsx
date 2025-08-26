import React, { useState, useMemo } from "react";

export default function Reviews({ reviews, onAddReview }) {
  const [newReview, setNewReview] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [sortOption, setSortOption] = useState("latest");
  const [filterOption, setFilterOption] = useState("all");

  const handleSubmit = () => {
    if (!newReview.trim()) return;

    const review = {
      user: "Anonymous", // replace with logged-in user
      rating: newRating,
      comment: newReview,
      date: new Date().toISOString(), // store timestamp
    };

    onAddReview(review);
    setNewReview("");
    setNewRating(5);
  };

  // Calculate average rating
  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  // Filter + sort reviews
  const displayedReviews = useMemo(() => {
    let filtered = [...reviews];

    if (filterOption !== "all") {
      filtered = filtered.filter(
        (r) => r.rating === Number(filterOption)
      );
    }

    if (sortOption === "highest") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortOption === "lowest") {
      filtered.sort((a, b) => a.rating - b.rating);
    } else if (sortOption === "latest") {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortOption === "oldest") {
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    return filtered;
  }, [reviews, sortOption, filterOption]);

  return (
    <div className="reviews">
      <h3>Reviews & Ratings</h3>
      <p>⭐ Average Rating: {averageRating} / 5 ({reviews.length} reviews)</p>

      {/* Sorting & Filtering */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option value="latest">Sort by Latest</option>
          <option value="oldest">Sort by Oldest</option>
          <option value="highest">Sort by Highest Rating</option>
          <option value="lowest">Sort by Lowest Rating</option>
        </select>

        <select value={filterOption} onChange={(e) => setFilterOption(e.target.value)}>
          <option value="all">All Ratings</option>
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>{r} Stars</option>
          ))}
        </select>
      </div>

      {/* Display Reviews */}
      {displayedReviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        displayedReviews.map((review, index) => (
          <div key={index} className="review" style={{ borderBottom: "1px solid #ddd", marginBottom: "10px" }}>
            <h4>{review.user}</h4>
            <p>⭐ {review.rating} / 5</p>
            <p>{review.comment}</p>
            <small>{new Date(review.date).toLocaleString()}</small>
          </div>
        ))
      )}

      {/* Add New Review */}
      <div style={{ marginTop: "20px" }}>
        <textarea
          placeholder="Write a review..."
          value={newReview}
          onChange={(e) => setNewReview(e.target.value)}
          rows="3"
          style={{ width: "100%", marginBottom: "10px" }}
        ></textarea>

        <select value={newRating} onChange={(e) => setNewRating(Number(e.target.value))}>
          {[1, 2, 3, 4, 5].map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>

        <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>Submit Review</button>
      </div>
    </div>
  );
}
