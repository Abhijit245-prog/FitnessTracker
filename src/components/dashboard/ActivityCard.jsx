export default function ActivityCard({

    title,

    subtitle,

    icon

}){

    return(

        <div className="activity-card">

            <h3>

                {icon}

            </h3>

            <div>

                <h5>{title}</h5>

                <p>{subtitle}</p>

            </div>

        </div>

    );

}