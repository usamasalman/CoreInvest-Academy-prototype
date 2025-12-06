import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { courses } from "@/data/courses";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Globe,
  TrendingUp,
  Award,
  BookOpen,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const CourseDetail = () => {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold mb-4">Course Not Found</h1>
          <Button asChild>
            <Link to="/courses">Back to Courses</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full">
              <span className="text-primary font-medium text-sm">{course.recognition}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-background mb-4">
              {course.title}
            </h1>
            <p className="text-2xl text-background/90 mb-8">{course.subtitle}</p>
            
            <div className="flex flex-wrap gap-6 justify-center mb-8 text-background/90">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-background" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-background" />
                <span>{course.recognition}</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-background" />
                <span>{course.salaryIncrease}</span>
              </div>
            </div>

            <Button size="lg" asChild className="bg-background text-primary hover:bg-background/90 text-lg px-8 py-6 h-auto font-semibold">
              <Link to="/enroll">
                Enroll Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 border-2">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="h-8 w-8 text-primary" />
                  <h2 className="text-3xl font-display font-bold text-foreground">Overview</h2>
                </div>
                <p className="text-lg text-foreground/80 leading-relaxed">{course.overview}</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 border-2">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="h-8 w-8 text-primary" />
                  <h2 className="text-3xl font-display font-bold text-foreground">
                    What You'll Learn
                  </h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {course.curriculum.map((module, index) => (
                    <AccordionItem key={index} value={`module-${index}`}>
                      <AccordionTrigger className="text-lg font-semibold text-foreground hover:text-primary">
                        {module.title}
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2 mt-4">
                          {module.topics.map((topic, topicIndex) => (
                            <li key={topicIndex} className="flex items-start gap-3">
                              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                              <span className="text-foreground/80">{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 border-2 h-full">
                  <h3 className="text-2xl font-display font-bold text-foreground mb-6">
                    Key Benefits
                  </h3>
                  <ul className="space-y-4">
                    {course.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-foreground/80">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 border-2 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <Briefcase className="h-6 w-6 text-primary" />
                    <h3 className="text-2xl font-display font-bold text-foreground">
                      Career Opportunities
                    </h3>
                  </div>
                  <ul className="space-y-4">
                    {course.careerOpportunities.map((opportunity, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-foreground/80">{opportunity}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 border-2">
                <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                  Eligibility Requirements
                </h3>
                <ul className="space-y-3">
                  {course.eligibility.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">{req}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 border-2">
                <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                  Exam Format
                </h3>
                <p className="text-lg text-foreground/80 leading-relaxed">{course.examFormat}</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center bg-gradient-primary rounded-2xl p-12"
            >
              <h3 className="text-3xl font-display font-bold text-background mb-4">
                Ready to Start Your Journey?
              </h3>
              <p className="text-lg text-background/90 mb-8 max-w-2xl mx-auto">
                Join thousands of successful professionals who have transformed their careers with{" "}
                {course.title}
              </p>
              <Button
                size="lg"
                asChild
                className="bg-background text-primary hover:bg-background/90 text-lg px-8 py-6 h-auto font-semibold"
              >
                <Link to="/enroll">
                  Enroll Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;
