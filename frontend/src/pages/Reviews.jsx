import {useState,useEffect } from "react";
import API from "../services/api";
function Reviews({propertyId,propertyHostId,currentUserId}) {
    const [reviews, setReviews]=useState([]);
    const [averageRating,setAverageRating]=useState(0);
    const [totalReviews,setTotalReviews]=useState(0);
    const [rating,setRating]=useState(5);
    const [comment,setComment]=useState("");
    const [loading,setLoading]=useState(true);
    const [submitting,setSubmitting]=useState(false);
    const [error,setError]=useState("");
    const isLoggedIn=Boolean(localStorage.getItem("token"));
    const isHost=propertyId && currentUserId && propertyHostId.toString()===currentUserId.toString();
    const fetchReviews=async()=>{
        try{
            const response=await API.get(`/reviews/${propertyId}`);
            setReviews(response.data.reviews||[]);
            setAverageRating(response.data.averageRating||0);
            setTotalReviews(response.data.totalReviews||0);
        } catch(err){
            console.error("Review fetching error:",err);
            setError("Unable to load reviews.");
        } finally{
            setLoading(false);
        }
    };
    useEffect(()=>{
        fetchReviews();
    }, [propertyId]);
    const handleSubmit=async(e)=>{
        e.preventDefault();
        if (!isLoggedIn){
            alert("Please login to submit a review.");
            return;
        }
        if(isHost){
            setError("You can't review your own property");
        }
        setSubmitting(true);
        setError("");
        try{
            await API.post(`/reviews/${propertyId}`, {
                rating:Number(rating),
                comment
            });
            alert("Review submitted successfully!");
            setComment("");
            setRating(5);
            await fetchReviews();
        } catch (err){
            const message=err.response?.data?.message||"Unable to submit review.";
            setError(message);
        } finally{
            setSubmitting(false);
        }
    };
    if(loading) return<p>Loading reviews...</p>;
    return(
        <section className="reviews-section">
            <h2>Guest Reviews</h2>
            <div className="rating-summary">
                <h3>⭐ {averageRating} / 5</h3>
                <p>{totalReviews} guest reviews</p>
            </div>
            {error && <p className="review-error">{error}</p>}
            {isLoggedIn && isHost &&(<p>You are the host of this property.You can't review your own property.</p>)}
            {isLoggedIn && currentUserId && !isHost &&(
                <form onSubmit={handleSubmit} className="review-form">
                    <h3>Write a Review</h3>
                    <label>Your Rating</label>
                    <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                    >
                        <option value="5">⭐⭐⭐⭐⭐ - Excellent</option>
                        <option value="4">⭐⭐⭐⭐ - Very Good</option>
                        <option value="3">⭐⭐⭐ - Good</option>
                        <option value="2">⭐⭐ - Fair</option>
                        <option value="1">⭐ - Poor</option>
                    </select>
                    <label>Your Comment</label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience..."
                        minLength="3"
                        maxLength="1000"
                        required
                    />
                    <button type="submit" disabled={submitting}>
                        {submitting ? "Submitting..." : "Submit Review"}
                    </button>
                </form>
            )}
            <div className="reviews-list">
                {reviews.length===0 ? (
                    <p>No reviews yet. Be the first to review!</p>
                ):(
                    reviews.map((review)=>(
                        <div className="review-card" key={review._id}>
                            <h3>
                                {review.user?.name || "Guest"}
                            </h3>
                            <p className="review-stars">
                                {"⭐".repeat(review.rating)}
                            </p>
                            <p>{review.comment}</p>
                            <small>
                                {new Date(review.createdAt).toLocaleDateString()}
                            </small>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}
export default Reviews;