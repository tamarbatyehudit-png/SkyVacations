import "./AboutPage.css";

export default function AboutPage() {
    return (
        <div className="AboutPage">
            <div className="about-box">
                <p>
                    SkyVacations is a full-stack vacation management app where users can browse vacations,
                    like or unlike trips, and use smart travel features, while admins manage vacation data,
                    reports, and system content.
                </p>

                <p>
                    Developed by Tamar bat Yehudit, student of Full Stack Web Dev & AI Agentics at John Bryce.
                    <br/>
                    Built with React and TypeScript on the frontend, and Node.js, Express, and TypeScript on the backend.
                </p>
            </div>
        </div>
    );
}