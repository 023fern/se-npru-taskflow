import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <div className="navbar">
        <div className="logo">TaskFlow</div>

        <div className="nav-links">
          <Link to="/login">
            <button className="btn btn-outline">Login</button>
          </Link>

          <Link to="/register">
            <button className="btn btn-primary">Register</button>
          </Link>
        </div>
      </div>

      <div className="hero">
        <h1>Manage Your Tasks Easily</h1>

        <p>TaskFlow helps you organize your work and track your progress.</p>

        <div className="hero-buttons">
          <Link to="/register">
            <button className="btn btn-primary">Get Started</button>
          </Link>

          <Link to="/login">
            <button className="btn btn-outline">Login</button>
          </Link>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>Create Tasks</h3>
          <p>Add tasks quickly and stay organized.</p>
        </div>

        <div className="feature-card">
          <h3>Track Progress</h3>
          <p>Update task status easily.</p>
        </div>

        <div className="feature-card">
          <h3>Stay Productive</h3>
          <p>Focus on what matters most.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
