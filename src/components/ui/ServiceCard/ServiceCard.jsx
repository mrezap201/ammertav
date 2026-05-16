import "./ServiceCard.css"
import { GlassCard } from "react-glass-ui";

export default function ServiceCard({ title, image, desc }) {
    return (
        <GlassCard
            className="service-card"
        >
            <div className="service-image">
                <img src={image} alt={title} />
            </div>

            <div className="service-content">
                <h4>{title}</h4>
                <p>{desc}</p>
            </div>
        </GlassCard>
    )
}