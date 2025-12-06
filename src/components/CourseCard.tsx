import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Globe, TrendingUp } from "lucide-react";

interface CourseCardProps {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  recognition: string;
  salaryIncrease: string;
  description: string;
  index: number;
}

const CourseCard = ({
  id,
  title,
  subtitle,
  duration,
  recognition,
  salaryIncrease,
  description,
  index,
}: CourseCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <Card className="group relative overflow-hidden border-2 border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl bg-card">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
        
        <div className="p-8">
          <div className="mb-6">
            <h3 className="text-3xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-lg text-muted-foreground font-medium">{subtitle}</p>
          </div>

          <p className="text-foreground/80 mb-6 leading-relaxed">{description}</p>

          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3 text-sm text-foreground/70">
              <Clock className="h-4 w-4 text-primary" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-foreground/70">
              <Globe className="h-4 w-4 text-primary" />
              <span>{recognition}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-foreground/70">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span>{salaryIncrease}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              asChild
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground group/btn font-semibold"
            >
              <Link to={`/course/${id}`}>
                View Details
                <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="flex-1 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
            >
              <Link to="/enroll">Enroll Now</Link>
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default CourseCard;
