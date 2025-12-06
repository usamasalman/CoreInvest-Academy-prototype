import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Globe, TrendingUp } from "lucide-react";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmQ3MDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItMnptMC0ydi0yIDJ6bS0yIDB2Mmgtdi0yem0wLTJoMnYtMmgtMnYyem0yIDB2Mmgydi0yaC0yem0wIDJ2Mmgydi0yaC0yem0yLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0tMiAwdjJoMnYtMmgtMnptMC0ydjJoMnYtMmgtMnptLTItMHYyaDJ2LTJoLTJ6bTAtMnYyaDJ2LTJoLTJ6bS0yIDB2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yem0yIDB2Mmgydi0yaC0yem0wIDJ2Mmgydi0yaC0yem0yIDB2Mmgydi0yaC0yem0wIDJ2Mmgydi0yaC0yem0yLTJ2Mmgydi0yaC0yem0wLTJ2Mmgydi0yaC0yeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
      
      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }}>
            
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-background mb-6 leading-tight">
              Master Professional
              <span className="block text-accent drop-shadow-lg">Finance & Investment</span>
            </h1>
            
            <p className="text-xl text-background/90 mb-12 max-w-2xl mx-auto leading-relaxed">
              Industry-recognized certifications in CFA, CFP, CMA, and ACCA. 
              Transform your career with globally accepted credentials.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button size="lg" asChild className="bg-background text-primary hover:bg-background/90 text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all font-semibold">
                <Link to="/courses">
                  Browse Courses <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-2 border-background/30 text-background hover:bg-background/10 text-lg px-8 py-6 h-auto font-semibold">
                <Link to="/enroll">Enroll Now</Link>
              </Button>
            </div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4,
            duration: 0.8
          }} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {[{
              icon: Globe,
              label: "180+ Countries",
              desc: "Global Recognition"
            }, {
              icon: Award,
              label: "500K+ Students",
              desc: "Successfully Trained"
            }, {
              icon: TrendingUp,
              label: "70% Higher",
              desc: "Average Salary"
            }].map((stat, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.6 + index * 0.1
            }} className="bg-background/10 backdrop-blur-sm border border-background/20 rounded-2xl p-6 hover:bg-background/20 transition-all">
                  <stat.icon className="h-8 w-8 text-background mx-auto mb-3" />
                  <div className="text-2xl font-display font-bold text-background mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-background/80">{stat.desc}</div>
                </motion.div>)}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default Hero;