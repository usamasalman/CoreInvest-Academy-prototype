import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Award, TrendingUp, Users, Globe, BookOpen, Briefcase } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Award,
      title: "Gold Standard Certifications",
      description: "Industry-recognized qualifications from IMA, FPSB, CFA Institute, and ACCA that open doors worldwide",
    },
    {
      icon: TrendingUp,
      title: "65-70% Higher Salaries",
      description: "Our graduates earn significantly more than their peers, with starting packages from 6-10 lac",
    },
    {
      icon: Users,
      title: "500K+ Successful Alumni",
      description: "Join a thriving global community of finance professionals across 180+ countries",
    },
    {
      icon: Globe,
      title: "Global Recognition",
      description: "Certifications accepted in 180+ countries, giving you career mobility worldwide",
    },
    {
      icon: BookOpen,
      title: "Expert Faculty",
      description: "Learn from CFA, CFP, CMA, and ACCA qualified instructors with real-world experience",
    },
    {
      icon: Briefcase,
      title: "100% Placement Assistance",
      description: "Dedicated career support with opportunities at top firms like EY, Deloitte, KPMG, and Morgan Stanley",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
            Why Choose CoreInvest Academy?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're committed to transforming careers through world-class finance education and unwavering support
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="p-8 h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl group">
                <div className="mb-6 inline-block p-4 bg-primary/10 rounded-2xl group-hover:scale-110 transition-transform">
                  <reason.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
