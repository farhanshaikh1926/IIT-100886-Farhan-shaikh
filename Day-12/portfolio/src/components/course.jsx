export default function Course({ title, duration, fees }) {
    return(
        <div className="course-card">
            <h2>{title}</h2>
            <p>Duration: {duration} hours</p>
            <p>Fees: ₹{fees}</p>
        </div>
    )
}