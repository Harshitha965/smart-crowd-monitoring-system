import { Video, Upload, Map, Shield, Bell, Palette } from 'lucide-react';

const features = [
  {
    icon: Video,
    title: 'Real-time Monitoring',
    description: 'Live camera feed analysis with instant crowd density estimation and risk assessment.',
  },
  {
    icon: Upload,
    title: 'Image & Video Upload',
    description: 'Analyze pre-recorded footage or static images for crowd density patterns.',
  },
  {
    icon: Map,
    title: 'Density Heatmap',
    description: 'Visual representation of crowd distribution using color-coded heat maps.',
  },
  {
    icon: Shield,
    title: 'Stampede Risk Prediction',
    description: 'AI-powered risk classification to identify potential crowd crush scenarios.',
  },
  {
    icon: Bell,
    title: 'Color-coded Alerts',
    description: 'Intuitive alert system: Green (Low), Yellow (Medium), Orange (High), Red (Critical).',
  },
  {
    icon: Palette,
    title: 'Visual Analytics',
    description: 'Comprehensive dashboards with charts, trends, and historical data analysis.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="section-title">Key Features</h2>
        <p className="section-subtitle">
          Comprehensive crowd monitoring capabilities powered by state-of-the-art deep learning
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group hover:shadow-lg hover:bg-gradient-to-br from-transparent to-transparent hover:from-primary/5 hover:to-primary/10"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
