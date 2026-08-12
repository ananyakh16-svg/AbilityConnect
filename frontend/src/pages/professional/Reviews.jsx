import "../../styles/Admin.css";
import ProfessionalLayout from "../../components/professional/ProfessionalLayout";
import { Star } from "lucide-react";

function Reviews() {

    const reviews = [
        {
            id: 1,
            patient: "Ananya",
            rating: 5,
            comment: "Very helpful and caring professional.",
            date: "29 Jul 2026"
        },
        {
            id: 2,
            patient: "Rahul",
            rating: 4,
            comment: "Good consultation and guidance.",
            date: "27 Jul 2026"
        },
        {
            id: 3,
            patient: "Megha",
            rating: 5,
            comment: "Excellent therapy sessions.",
            date: "25 Jul 2026"
        }
    ];

    return (

        <ProfessionalLayout>

            <h1 className="admin-title">
                Reviews & Ratings
            </h1>

            {/* Rating Summary */}

            <div className="admin-card-grid">

                <div className="admin-card">

                    <h3>Average Rating</h3>

                    <h1>4.8 ⭐</h1>

                </div>

                <div className="admin-card">

                    <h3>Total Reviews</h3>

                    <h1>28</h1>

                </div>

            </div>

            {/* Reviews */}

            <div className="analytics-box">

                {reviews.map((review) => (

                    <div
                        key={review.id}
                        className="review-card"
                    >

                        <h3>{review.patient}</h3>

                        <p className="review-stars">

                            {"⭐".repeat(review.rating)}

                        </p>

                        <p>{review.comment}</p>

                        <small>{review.date}</small>

                    </div>

                ))}

            </div>

        </ProfessionalLayout>

    );

}

export default Reviews;