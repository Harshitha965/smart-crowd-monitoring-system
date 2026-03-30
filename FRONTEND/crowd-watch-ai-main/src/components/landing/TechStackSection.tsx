const technologies = [
  { name: 'Python', category: 'Backend', color: 'from-yellow-500 to-yellow-600' },
  { name: 'Deep Learning', category: 'AI/ML', color: 'from-purple-500 to-pink-500' },
  { name: 'MCNN', category: 'Model', color: 'from-blue-500 to-cyan-500' },
  { name: 'Computer Vision', category: 'Processing', color: 'from-green-500 to-emerald-500' },
  { name: 'React', category: 'Frontend', color: 'from-cyan-400 to-blue-500' },
  { name: 'Supabase', category: 'Database', color: 'from-orange-500 to-red-500' },
];

export function TechStackSection() {
  return (
    <section className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="section-title">Technology Stack</h2>
        <p className="section-subtitle">
          Built with industry-standard tools and cutting-edge AI frameworks
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="glass-card p-4 text-center hover:scale-105 transition-transform duration-300"
            >
              <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center mb-3`}>
                <span className="text-white font-bold text-lg">{tech.name[0]}</span>
              </div>
              <h4 className="font-medium text-sm mb-1">{tech.name}</h4>
              <span className="text-xs text-muted-foreground">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
