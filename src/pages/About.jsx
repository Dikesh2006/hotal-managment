import PageContainer from "../components/PageContainer";

const About = () => (
  <PageContainer title="About HotelHub Manager" subtitle="Operational platform for premium hospitality businesses.">
    <p className="mt-5 max-w-3xl leading-8 text-slate-300">
      HotelHub Manager is designed for premium hospitality operations. It combines hotel room
      bookings, restaurant ordering, and admin management in one elegant platform.
    </p>
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      <article className="card-surface">
        <h3 className="text-lg font-semibold">Vision</h3>
        <p className="mt-3 text-sm text-slate-300">Create seamless luxury guest experiences.</p>
      </article>
      <article className="card-surface">
        <h3 className="text-lg font-semibold">Service</h3>
        <p className="mt-3 text-sm text-slate-300">Personalized hospitality and fine dining.</p>
      </article>
      <article className="card-surface">
        <h3 className="text-lg font-semibold">Excellence</h3>
        <p className="mt-3 text-sm text-slate-300">Data-driven operations with a modern UI.</p>
      </article>
    </div>
  </PageContainer>
);

export default About;
