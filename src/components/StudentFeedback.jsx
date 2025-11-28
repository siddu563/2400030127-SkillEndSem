import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFeedback } from "../features/feedbackSlice";

const StudentFeedback = () => {
  const dispatch = useDispatch();
  const feedbacks = useSelector((state) => state.feedback.feedbacks);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating) {
      setError("Please select a rating before submitting.");
      return;
    }
    dispatch(addFeedback({ rating, comment }));
    setRating("");
    setComment("");
    setError("");
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="text-2xl font-semibold mb-4 text-center text-blue-600">
        Student Feedback
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-2">Rate the session:</label>
          <select
            className="w-full border p-2 rounded"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="">Select Rating</option>
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Comments (optional):</label>
          <textarea
            className="w-full border p-2 rounded"
            rows="3"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your feedback..."
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit Feedback
        </button>
      </form>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-3 text-gray-700">
          Submitted Feedback
        </h2>
        {feedbacks.length === 0 ? (
          <p className="text-gray-500">No feedback submitted yet.</p>
        ) : (
          <ul className="space-y-3">
            {feedbacks.map((fb, index) => (
              <li key={index} className="border rounded-lg p-3 bg-gray-50 shadow-sm">
                <p>
                  <span className="font-semibold text-blue-600">Rating:</span> {fb.rating}
                </p>
                {fb.comment && (
                  <p className="text-gray-700 mt-1">
                    <span className="font-semibold">Comment:</span> {fb.comment}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default StudentFeedback;
