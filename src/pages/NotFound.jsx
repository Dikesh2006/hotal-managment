import { Link } from "react-router-dom";
import PageContainer from "../components/PageContainer";

const NotFound = () => (
  <PageContainer title="404 - Page Not Found" subtitle="The page you are looking for does not exist.">
    <div className="glass-surface p-8 text-center">
      <p className="text-slate-300">Return to the homepage to continue browsing HotelHub Manager.</p>
      <Link to="/" className="btn-primary mt-6 inline-block">Back to Home</Link>
    </div>
  </PageContainer>
);

export default NotFound;
