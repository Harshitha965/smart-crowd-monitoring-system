import { Camera, Cpu, Map, Users, AlertTriangle, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Camera,
    title: 'Input',
    description: 'Camera / Image / Video',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Cpu,
    title: 'AI Model',
    description: 'Preprocessing',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Map,
    title: 'Density Map',
    description: 'Heatmap Generation',
    color: 'from-orange-500 to-yellow-500',
  },
  {
    icon: Users,
    title: 'Count',
    description: 'Crowd Estimation',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: AlertTriangle,
    title: 'Risk',
    description: 'Classification Output',
    color: 'from-red-500 to-orange-500',
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">
          Our AI pipeline processes visual input through multiple stages to deliver accurate crowd analysis
        </p>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-2">
          {steps.map((step, index) => (
            <div key={step.title} className="flex items-center gap-2 lg:gap-4">
              <div className="glass-card p-6 text-center min-w-[160px] hover:scale-105 transition-transform duration-300">
                <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4`}>
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <ArrowRight className="w-6 h-6 text-muted-foreground hidden lg:block flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
