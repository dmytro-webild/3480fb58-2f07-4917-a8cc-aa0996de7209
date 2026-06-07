"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Activity, Cog, Crown, DollarSign, Gauge, Globe, LineChart, MessageCircle, ShieldCheck, Sparkles, Star, TrendingUp, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSmall"
        background="none"
        cardStyle="gradient-bordered"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Metrics",
          id: "#metrics",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Prime Forex"
    />
  </div>

  <div id="home" data-section="home">
      <HeroOverlay
      title="Master Your Forex Trading Journey"
      description="Unlock unparalleled opportunities in the global currency markets with Prime Forex. Access advanced tools, expert insights, and seamless execution for superior trading performance."
      tagAnimation="opacity"
      buttons={[
        {
          text: "Start Trading Now",
          href: "#contact",
        },
        {
          text: "Explore Features",
          href: "#features",
        },
      ]}
      buttonAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-cute-smiling-boy-cafe_23-2148436234.jpg",
          alt: "Sarah Johnson",
        },
        {
          src: "http://img.b2bpic.net/free-photo/thinking-business-ideas_1098-14443.jpg",
          alt: "Michael Chen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2533.jpg",
          alt: "David Kim",
        },
        {
          src: "http://img.b2bpic.net/free-photo/afro-american-woman-smiling-close-up_23-2148336947.jpg",
          alt: "Emily Rodriguez",
        },
        {
          src: "http://img.b2bpic.net/free-photo/analyst-conducts-research-into-global-economies-deliver-knowledge-company-advancements-finance-before-investing-capital-investor-prepares-simulations-studies-laws_482257-73482.jpg",
          alt: "Experienced Forex Trader Avatar",
        },
      ]}
      avatarText="Join 25,000+ satisfied traders worldwide"
      imageSrc="http://img.b2bpic.net/free-photo/stock-exchange-trading-forex-finance-graphic-concept_53876-120906.jpg"
      imageAlt="Dynamic forex trading dashboard with charts and real-time data"
      showDimOverlay={true}
      showBlur={true}
      textPosition="bottom"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Empowering Traders Worldwide with Precision and Innovation"
      metrics={[
        {
          icon: Gauge,
          label: "Years of Experience",
          value: "10+",
        },
        {
          icon: Users,
          label: "Traders Supported",
          value: "25K+",
        },
        {
          icon: Globe,
          label: "Global Markets",
          value: "150+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Zap,
          title: "Real-time Market Data",
          description: "Access lightning-fast, accurate market data to make informed decisions without delay.",
        },
        {
          icon: Cog,
          title: "Advanced AI Analytics",
          description: "Leverage AI-driven insights and predictive models to identify lucrative trading opportunities.",
        },
        {
          icon: ShieldCheck,
          title: "Secure Trading Platform",
          description: "Trade with confidence on our robust, encrypted platform protecting your assets and data.",
        },
        {
          icon: Activity,
          title: "Automated Trading Bots",
          description: "Deploy intelligent algorithms to execute trades automatically, maximizing efficiency and consistency.",
        },
        {
          icon: LineChart,
          title: "Customizable Charts & Indicators",
          description: "Personalize your trading view with a vast library of technical tools and indicators.",
        },
        {
          icon: MessageCircle,
          title: "24/7 Expert Support",
          description: "Our dedicated team of forex professionals is always ready to assist you around the clock.",
        },
      ]}
      title="Why Prime Forex is Your Ultimate Trading Partner"
      description="Discover the innovative features that provide you with a competitive edge and empower intelligent trading decisions."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "prod-1",
          name: "FX Algo Bot Pro",
          price: "$199/month",
          variant: "Automated Trading",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-financial-neon-bull_23-2151691919.jpg",
          imageAlt: "Forex algorithmic trading bot interface",
        },
        {
          id: "prod-2",
          name: "Risk Management Suite",
          price: "$99/month",
          variant: "Portfolio Protection",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg",
          imageAlt: "Dashboard with forex risk management tools",
        },
        {
          id: "prod-3",
          name: "Market Scanner Elite",
          price: "$149/month",
          variant: "Opportunity Finder",
          imageSrc: "http://img.b2bpic.net/free-photo/forex-trader-analyzing-market-growth_482257-121086.jpg",
          imageAlt: "Real-time forex market scanner interface",
        },
        {
          id: "prod-4",
          name: "Copy Trade Pro",
          price: "$129/month",
          variant: "Social Trading",
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-group-business-specialists-solve-their-daily-tasks-control-room_482257-90997.jpg",
          imageAlt: "Network of traders for copy trading platform",
        },
        {
          id: "prod-5",
          name: "Sentiment Indicator",
          price: "$79/month",
          variant: "Market Psychology",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-home-kitchen-white-hoodie-with-laptop-graph-screen_343596-7275.jpg",
          imageAlt: "Forex market sentiment indicator gauge",
        },
        {
          id: "prod-6",
          name: "Volatility Tracker",
          price: "$89/month",
          variant: "Market Dynamics",
          imageSrc: "http://img.b2bpic.net/free-photo/marketing-team-gathering-information-sharing-meeting-study-updates_482257-91030.jpg",
          imageAlt: "Forex volatility tracker with price chart",
        },
      ]}
      title="Our Leading Forex Trading Products"
      description="Explore our diverse range of advanced products, meticulously crafted to cater to every trader's strategy and goals, from automation to risk management."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: TrendingUp,
          title: "Average Win Rate",
          value: "78%",
        },
        {
          id: "m2",
          icon: Users,
          title: "Client Growth (YoY)",
          value: "35%",
        },
        {
          id: "m3",
          icon: DollarSign,
          title: "Monthly Payouts",
          value: "$5M+",
        },
      ]}
      title="Performance That Speaks Volumes"
      description="Our commitment to excellence translates into tangible results for our community. See the real-time impact of Prime Forex on our clients' trading success."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          badge: "Starter",
          badgeIcon: Sparkles,
          price: "$49",
          name: "Basic Trader",
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
          features: [
            "Real-time Market Data",
            "Basic Indicators",
            "24/5 Customer Support",
            "Standard Account Access",
          ],
        },
        {
          id: "pro",
          badge: "Recommended",
          badgeIcon: Star,
          price: "$129",
          name: "Pro Trader",
          buttons: [
            {
              text: "Choose Pro",
              href: "#contact",
            },
          ],
          features: [
            "All Basic Features",
            "Advanced AI Analytics",
            "Automated Trading Bots",
            "Dedicated Account Manager",
            "Premium Indicators Library",
          ],
        },
        {
          id: "elite",
          badge: "Ultimate",
          badgeIcon: Crown,
          price: "$299",
          name: "Elite Investor",
          buttons: [
            {
              text: "Go Elite",
              href: "#contact",
            },
          ],
          features: [
            "All Pro Features",
            "Risk Management Suite",
            "Market Scanner Elite",
            "Copy Trade Pro Access",
            "VIP Support & Workshops",
            "Personalized Strategy Sessions",
          ],
        },
      ]}
      title="Flexible Plans for Every Trader"
      description="Choose a plan that aligns with your trading style and financial goals. Transparent pricing with no hidden fees, just pure value and powerful tools."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Prime Forex has truly transformed my trading approach. The advanced tools are incredibly intuitive, and the expert support has been absolutely exceptional, leading to consistent growth in my portfolio!"
      rating={5}
      author="Aisha Khan, Independent Trader"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/successful-senior-businessman-standing-window_1262-3120.jpg",
          alt: "Aisha Khan",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-senior-engineer-solar-panels-plant-reading-documentation_482257-120499.jpg",
          alt: "Benjamin Lee",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-businessman-holding-jacket-shoulder_1262-3853.jpg",
          alt: "Sofia Rodriguez",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-smiling-middle-aged-business-leader_1262-4845.jpg",
          alt: "David Chen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/technician-inspecting-coding-desktop-pc_482257-111771.jpg",
          alt: "Maria Garcia",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Ready to Elevate Your Trading?"
      title="Join the Prime Forex Community Today"
      description="Take the decisive first step towards smarter, more profitable trading. Our dedicated team is ready to guide you through every aspect of your forex journey."
      buttons={[
        {
          text: "Get Started Now",
          href: "#",
        },
        {
          text: "Contact Sales",
          href: "#",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Blog",
              href: "#",
            },
          ],
        },
        {
          title: "Products",
          items: [
            {
              label: "Trading Platform",
              href: "#products",
            },
            {
              label: "AI Analytics",
              href: "#features",
            },
            {
              label: "Automated Bots",
              href: "#features",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Prime Forex. All rights reserved."
      bottomRightText="Made with ❤️ by Webild"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
