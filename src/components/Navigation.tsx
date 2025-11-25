import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Scale, Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MegaMenuPracticeAreas } from "./navigation/MegaMenuPracticeAreas";
import { CONTACT_INFO } from "@/constants/contact";

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-background/95 backdrop-blur-md shadow-lg"
        : "bg-background/80 backdrop-blur-sm"
        }`}
    >
      <div className="flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <Scale className="h-8 w-8 text-accent transition-colors" />
          <span className="text-2xl font-bold text-foreground transition-colors">
            {CONTACT_INFO.brandName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {/* Practice Areas */}
          <HoverCard openDelay={50} closeDelay={100}>
            <HoverCardTrigger asChild>
              <button className="group inline-flex h-10 items-center justify-center rounded-md text-sm font-medium text-foreground hover:text-accent transition-colors">
                Practice Areas
                <ChevronDown className="ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" />
              </button>
            </HoverCardTrigger>
            <HoverCardContent side="bottom" align="start" sideOffset={6} className="p-0 w-[600px]">
              <MegaMenuPracticeAreas />
            </HoverCardContent>
          </HoverCard>

          <Link
            to="/attorneys"
            className="text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            Meet Our Attorneys
          </Link>

          <Link
            to="/success-stories"
            className="text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            Reviews
          </Link>

          <Link
            to="/faq"
            className="text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            FAQ
          </Link>

          <Link
            to="/contact"
            className="text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            Contact
          </Link>

          <Button variant="hero" asChild>
            <Link to="/contact#contact">Free Consultation</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden py-4 bg-background/95 backdrop-blur-md rounded-b-lg shadow-lg border-t">
          <div className="flex flex-col gap-2 px-4">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="practice-areas" className="border-b-0">
                <AccordionTrigger className="font-medium py-3 text-lg">
                  Practice Areas
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-3 pl-4 pb-2">
                    <Link to="/bankruptcy" className="text-base font-medium text-muted-foreground hover:text-accent">
                      Bankruptcy
                    </Link>
                    <Link to="/personal-injury" className="text-base font-medium text-muted-foreground hover:text-accent">
                      Personal Injury
                    </Link>
                    <Link to="/disability" className="text-base font-medium text-muted-foreground hover:text-accent">
                      Disability
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Link
              to="/attorneys"
              className="py-3 text-lg font-medium text-foreground hover:text-accent border-b border-border/50"
            >
              Meet Our Attorneys
            </Link>

            <Link
              to="/success-stories"
              className="py-3 text-lg font-medium text-foreground hover:text-accent border-b border-border/50"
            >
              Reviews
            </Link>

            <Link
              to="/faq"
              className="py-3 text-lg font-medium text-foreground hover:text-accent border-b border-border/50"
            >
              FAQ
            </Link>

            <Link
              to="/contact"
              className="py-3 text-lg font-medium text-foreground hover:text-accent mb-4"
            >
              Contact
            </Link>

            <Button variant="hero" className="w-full text-lg py-6" asChild>
              <Link to="/contact#contact">Free Consultation</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
