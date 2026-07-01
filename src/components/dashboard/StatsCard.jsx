export default function StatCard({
    title,
    value,
    icon,
    color
}) {

    return (

        <div
            className="stat-card"
            style={{borderLeft:`6px solid ${color}`}}
        >

            <div className="stat-icon">

                {icon}

            </div>

            <div>

                <h5>{title}</h5>

                <h2>{value}</h2>

            </div>

        </div>

    );

}