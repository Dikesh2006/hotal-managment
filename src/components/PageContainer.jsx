const PageContainer = ({ title, subtitle, children }) => (
  <section className="section-container page-enter">
    {(title || subtitle) && (
      <div className="mb-8 glass-surface p-6">
        {title && <h1 className="text-3xl font-bold text-gold-400">{title}</h1>}
        {subtitle && <p className="mt-2 text-slate-300">{subtitle}</p>}
      </div>
    )}
    {children}
  </section>
);

export default PageContainer;
