import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Financial Analyst at Morgan Stanley",
      course: "CFA Level 3 Cleared",
      rating: 5,
      text: "CoreInvest's CFA program was exceptional. The faculty's expertise and comprehensive study material helped me clear all three levels. Now working at Morgan Stanley with a 70% salary increase!",
      initials: "PS",
    },
    {
      name: "Rahul Mehta",
      role: "Senior Financial Planner",
      course: "CFP® Certified",
      rating: 5,
      text: "The CFP® certification program exceeded my expectations. The integrated approach and practical case studies prepared me perfectly for real-world financial planning. 100% worth it!",
      initials: "RM",
    },
    {
      name: "Anjali Desai",
      role: "Management Accountant at Deloitte",
      course: "CMA Certified",
      rating: 5,
      text: "Completing CMA with CoreInvest was the best career decision. The strategic focus and live sessions helped me secure a position at Deloitte with excellent compensation.",
      initials: "AD",
    },
    {
      name: "Vikram Singh",
      role: "Chartered Accountant at KPMG",
      course: "ACCA Qualified",
      rating: 5,
      text: "ACCA with CoreInvest opened global opportunities. The Gold Learning Partner status and experienced faculty made all the difference. Now working at KPMG London!",
      initials: "VS",
    },
    {
      name: "Sneha Patel",
      role: "Portfolio Manager",
      course: "CFA Charterholder",
      rating: 5,
      text: "The CFA program at CoreInvest provided world-class training. The mentorship sessions and placement assistance were invaluable. Highly recommend for serious finance professionals.",
      initials: "SP",
    },
    {
      name: "Arjun Kapoor",
      role: "Wealth Manager",
      course: "CFP® Professional",
      rating: 5,
      text: "CoreInvest's CFP® program transformed my career. The comprehensive curriculum and high passing rate gave me confidence. Now managing portfolios worth crores!",
      initials: "AK",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
            Success Stories from Our Alumni
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from professionals who transformed their careers with CoreInvest Academy
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="p-8 h-full border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl relative">
                <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/20" />
                
                <div className="flex items-start gap-4 mb-6">
                  <Avatar className="h-14 w-14 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground mb-1">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground mb-1">{testimonial.role}</p>
                    <p className="text-xs font-semibold text-primary">{testimonial.course}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-muted-foreground leading-relaxed italic">
                  "{testimonial.text}"
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
